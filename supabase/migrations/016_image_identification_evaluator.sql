begin;

-- Versioned server-side evaluators. Learner responses are normalized only where
-- the format contract explicitly permits it; answer keys and scoring rules stay private.
create or replace function public.submit_question_attempt(
  p_content_version_id uuid,
  p_response jsonb,
  p_client_submission_id uuid,
  p_session_id uuid default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_id uuid := (select auth.uid());
  item_id uuid;
  v_quest_id uuid;
  question_format text;
  learner_content jsonb;
  expected_answer jsonb;
  actual_answer jsonb;
  scoring_rules jsonb;
  evaluator text;
  attempt_id uuid;
  next_attempt integer;
  is_answer_correct boolean := false;
  awarded_xp integer;
  learner_timezone text;
  learner_date date;
  existing_result jsonb;
  expected_normalized text;
  actual_normalized text;
  expected_count integer;
  actual_count integer;
  v_tolerance numeric := 0;
  expected_value numeric;
  actual_value numeric;
begin
  if learner_id is null then raise exception 'Authentication required'; end if;
  if p_client_submission_id is null then raise exception 'A submission identifier is required'; end if;
  if p_response is null or jsonb_typeof(p_response) <> 'object'
     or not (p_response ? 'answer') then
    raise exception 'Response must contain an answer';
  end if;

  select jsonb_build_object(
    'attempt_id', a.id, 'is_correct', a.is_correct, 'score', a.score,
    'xp_awarded', coalesce((
      select sum(rl.amount) from public.reward_ledger rl
      where rl.user_id=learner_id and rl.source_type='question_attempt'
        and rl.source_id=a.id::text and rl.currency='xp'
    ),0)
  ) into existing_result
  from public.question_attempts a
  where a.user_id=learner_id and a.client_submission_id=p_client_submission_id;
  if existing_result is not null then return existing_result; end if;

  select ci.id, ci.quest_id, cv.content_json->>'question_format', cv.content_json,
         qak.answer_key->'answer', qak.scoring_rules, qak.evaluator_version
    into item_id, v_quest_id, question_format, learner_content, expected_answer, scoring_rules, evaluator
  from public.content_versions cv
  join public.content_items ci on ci.id=cv.content_item_id
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  join public.regions r on r.id=l.region_id
  join public.worlds w on w.id=r.world_id
  join public.question_answer_keys qak on qak.content_version_id=cv.id
  where cv.id=p_content_version_id and ci.item_type='question'
    and cv.status='published' and q.publication_status='published'
    and l.publication_status='published' and r.publication_status='published'
    and w.publication_status='published'
  for share of cv,ci,q,l,r,w,qak;

  if item_id is null then raise exception 'Published question not found'; end if;
  if expected_answer is null then raise exception 'Question answer key is incomplete'; end if;

  if p_session_id is not null and not exists (
    select 1 from public.learning_sessions s
    where s.id=p_session_id and s.user_id=learner_id
      and s.quest_id=v_quest_id and s.status='in_progress'
  ) then raise exception 'Learning session is invalid'; end if;

  actual_answer := p_response->'answer';

  case question_format
    when 'mcq' then
      is_answer_correct := jsonb_typeof(actual_answer)='string'
        and actual_answer=expected_answer;
    when 'true_false' then
      is_answer_correct := jsonb_typeof(actual_answer)='string'
        and actual_answer in ('"true"'::jsonb,'"false"'::jsonb)
        and actual_answer=expected_answer;
    when 'multiple_select' then
      if jsonb_typeof(actual_answer)<>'array' or jsonb_typeof(expected_answer)<>'array' then
        raise exception 'Multiple-select answers must be arrays';
      end if;
      select count(*),count(distinct value) into actual_count,expected_count
      from jsonb_array_elements_text(actual_answer) as x(value);
      if actual_count<>expected_count then raise exception 'Multiple-select response contains duplicate options'; end if;
      select string_agg(value, E'\x1f' order by value) into actual_normalized
      from jsonb_array_elements_text(actual_answer) as x(value);
      select string_agg(value, E'\x1f' order by value) into expected_normalized
      from jsonb_array_elements_text(expected_answer) as x(value);
      is_answer_correct := actual_normalized is not distinct from expected_normalized;
    when 'matching' then
      if jsonb_typeof(actual_answer)<>'object' or jsonb_typeof(expected_answer)<>'object' then
        raise exception 'Matching answers must be objects keyed by left-item ID';
      end if;
      is_answer_correct := actual_answer=expected_answer;
    when 'ordering' then
      if jsonb_typeof(actual_answer)<>'array' or jsonb_typeof(expected_answer)<>'array' then
        raise exception 'Ordering answers must be arrays';
      end if;
      is_answer_correct := actual_answer=expected_answer;
    when 'calculation' then
      if jsonb_typeof(actual_answer)<>'object' or jsonb_typeof(expected_answer)<>'object'
         or jsonb_typeof(actual_answer->'value')<>'number'
         or jsonb_typeof(expected_answer->'value')<>'number'
         or jsonb_typeof(actual_answer->'unit')<>'string'
         or jsonb_typeof(expected_answer->'unit')<>'string' then
        raise exception 'Calculation answers require numeric value and explicit unit';
      end if;
      if actual_answer->>'unit' <> expected_answer->>'unit' then
        is_answer_correct := false;
      else
        if coalesce(scoring_rules->>'absolute_tolerance','0') !~ '^([0-9]+([.][0-9]+)?|[.][0-9]+)$' then
          raise exception 'Calculation tolerance is invalid';
        end if;
        v_tolerance := coalesce((scoring_rules->>'absolute_tolerance')::numeric,0);
        if v_tolerance<0 or v_tolerance>1000000 then raise exception 'Calculation tolerance is out of bounds'; end if;
        actual_value := (actual_answer->>'value')::numeric;
        expected_value := (expected_answer->>'value')::numeric;
        is_answer_correct := abs(actual_value-expected_value)<=v_tolerance;
      end if;
    when 'clinical_case' then
      raise exception 'Clinical-case evaluator is not enabled';
    when 'image_identification' then
      if jsonb_typeof(actual_answer)<>'string' or jsonb_typeof(expected_answer)<>'string' then
        raise exception 'Image-identification answers must be one option ID';
      end if;
      if jsonb_typeof(learner_content->'image')<>'object'
         or coalesce(learner_content->'image'->>'url','') !~ '^https://'
         or coalesce(learner_content->'image'->>'alt_text','')=''
         or coalesce(learner_content->'image'->>'source','')=''
         or coalesce(learner_content->'image'->>'license','')='' then
        raise exception 'Image-identification item is missing safe image attribution metadata';
      end if;
      if jsonb_typeof(learner_content->'options')<>'array'
         or not exists (
           select 1 from jsonb_array_elements(learner_content->'options') AS opts(option)
           where option->>'id'=actual_answer#>>'{}'
         ) then
        raise exception 'Image-identification response is not a valid option ID';
      end if;
      is_answer_correct := actual_answer=expected_answer;
    else
      raise exception 'Unsupported question format';
  end case;

  select coalesce(max(a.attempt_number),0)+1 into next_attempt
  from public.question_attempts a
  where a.user_id=learner_id and a.content_version_id=p_content_version_id;

  insert into public.question_attempts(
    user_id,session_id,content_version_id,attempt_number,question_format,
    submitted_at,is_correct,score,evaluator_version,client_submission_id
  ) values (
    learner_id,p_session_id,p_content_version_id,next_attempt,question_format,
    now(),is_answer_correct,case when is_answer_correct then 100 else 0 end,
    evaluator, p_client_submission_id
  ) returning id into attempt_id;

  insert into public.attempt_responses(attempt_id,response_json,feedback_json)
  values(attempt_id,p_response,jsonb_build_object(
    'is_correct',is_answer_correct,'score',case when is_answer_correct then 100 else 0 end
  ));

  awarded_xp := case when is_answer_correct then 10 else 2 end;
  insert into public.reward_ledger(
    user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
  ) values (
    learner_id,'xp',awarded_xp,'question_submitted','question_attempt',
    attempt_id::text,'question-xp:'||attempt_id::text,
    jsonb_build_object('correct',is_answer_correct,'format',question_format)
  );

  select coalesce(p.timezone,'Africa/Lagos') into learner_timezone
  from public.profiles p where p.id=learner_id;
  begin
    learner_date := (now() at time zone learner_timezone)::date;
  exception when invalid_parameter_value then
    learner_timezone := 'Africa/Lagos';
    learner_date := (now() at time zone learner_timezone)::date;
  end;

  insert into public.user_streaks(user_id,current_streak,best_streak,last_activity_date,timezone)
  values(learner_id,1,1,learner_date,learner_timezone)
  on conflict(user_id) do update set
    current_streak=case
      when public.user_streaks.last_activity_date=excluded.last_activity_date then public.user_streaks.current_streak
      when public.user_streaks.last_activity_date=excluded.last_activity_date-1 then public.user_streaks.current_streak+1
      else 1 end,
    best_streak=greatest(public.user_streaks.best_streak,case
      when public.user_streaks.last_activity_date=excluded.last_activity_date then public.user_streaks.current_streak
      when public.user_streaks.last_activity_date=excluded.last_activity_date-1 then public.user_streaks.current_streak+1
      else 1 end),
    last_activity_date=greatest(public.user_streaks.last_activity_date,excluded.last_activity_date),
    timezone=excluded.timezone,updated_at=now();

  update public.user_daily_missions udm
  set progress=jsonb_build_object('count',(
        select count(distinct ci.id)
        from public.question_attempts a
        join public.content_versions cv on cv.id=a.content_version_id
        join public.content_items ci on ci.id=cv.content_item_id
        where a.user_id=learner_id and (a.submitted_at at time zone learner_timezone)::date=learner_date
      )),
      completed_at=case when (
        select count(distinct ci.id)
        from public.question_attempts a
        join public.content_versions cv on cv.id=a.content_version_id
        join public.content_items ci on ci.id=cv.content_item_id
        where a.user_id=learner_id and (a.submitted_at at time zone learner_timezone)::date=learner_date
      )>=3 then coalesce(udm.completed_at,now()) else udm.completed_at end
  from public.daily_missions dm
  where udm.user_id=learner_id and udm.assigned_date=learner_date
    and dm.id=udm.mission_id and dm.slug='daily-recall-three';

  return jsonb_build_object('attempt_id',attempt_id,'is_correct',is_answer_correct,
    'score',case when is_answer_correct then 100 else 0 end,'xp_awarded',awarded_xp);
end;
$$;

revoke all on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) from public,anon;
grant execute on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) to authenticated;

commit;
