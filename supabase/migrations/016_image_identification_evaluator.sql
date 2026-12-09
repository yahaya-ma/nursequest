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
  v_session_type text;
  v_review_item_id uuid;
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

  if p_session_id is null then raise exception 'Learning session is required'; end if;
  select s.session_type,s.review_item_id
    into v_session_type,v_review_item_id
  from public.learning_sessions s
  where s.id=p_session_id and s.user_id=learner_id
    and s.quest_id=v_quest_id and s.status='in_progress'
  for share;
  if v_session_type is null then raise exception 'Learning session is invalid'; end if;
  if v_session_type='review' and not exists (
    select 1 from public.spaced_repetition_items sri
    where sri.id=v_review_item_id and sri.user_id=learner_id
      and sri.content_item_id=item_id
  ) then raise exception 'Question does not belong to this review session'; end if;
  if v_session_type='review' and not exists (
    select 1 from public.content_versions latest
    where latest.id=p_content_version_id and latest.content_item_id=item_id
      and latest.status='published'
      and latest.version_number=(
        select max(cv.version_number) from public.content_versions cv
        where cv.content_item_id=item_id and cv.status='published'
      )
  ) then raise exception 'Review must use the latest published question version'; end if;
  if v_session_type='quest' and v_review_item_id is not null then
    raise exception 'Quest session has an invalid review item';
  end if;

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
         or coalesce(learner_content->'image'->>'url','') !~ '^https://[^/@]+'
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

  awarded_xp := case
    when v_session_type='review' then 0
    when is_answer_correct then 10
    else 2
  end;
  if awarded_xp>0 then
    insert into public.reward_ledger(
      user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
    ) values (
      learner_id,'xp',awarded_xp,'question_submitted','question_attempt',
      attempt_id::text,'question-xp:'||attempt_id::text,
      jsonb_build_object('correct',is_answer_correct,'format',question_format)
    );
  end if;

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

  if v_session_type='quest' then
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
  end if;

  return jsonb_build_object('attempt_id',attempt_id,'is_correct',is_answer_correct,
    'score',case when is_answer_correct then 100 else 0 end,'xp_awarded',awarded_xp);
end;
$$;
revoke all on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) from public,anon;
grant execute on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) to authenticated;

create or replace function public.create_content_version(
  p_content_item_id uuid,
  p_content_json jsonb,
  p_rationale text,
  p_answer_key jsonb default null,
  p_scoring_rules jsonb default '{}'::jsonb,
  p_evaluator_version text default null,
  p_reference_ids uuid[] default '{}'::uuid[]
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_type text;
  v_version_number integer;
  v_version_id uuid;
  v_format text;
  v_answer jsonb;
  v_reference_count integer;
  v_option_count integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if p_content_item_id is null or p_content_json is null
     or jsonb_typeof(p_content_json)<>'object'
     or length(coalesce(p_rationale,''))<10 or length(coalesce(p_rationale,''))>5000
     or octet_length(p_content_json::text)>50000 then
    raise exception 'Content version details are invalid';
  end if;
  select ci.item_type into v_item_type
  from public.content_items ci
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  where ci.id=p_content_item_id and q.publication_status='draft'
    and l.publication_status='draft';
  if v_item_type is null then raise exception 'Content item not found in a draft quest'; end if;

  if coalesce(cardinality(p_reference_ids),0)=0 then
    raise exception 'At least one clinical reference is required';
  end if;
  select count(distinct cr.id) into v_reference_count
  from public.clinical_references cr where cr.id=any(p_reference_ids);
  if v_reference_count<>cardinality(p_reference_ids) then
    raise exception 'Clinical references must exist and cannot be duplicated';
  end if;

  if v_item_type='lesson' then
    if not (
      (jsonb_typeof(p_content_json->'title')='string' and length(p_content_json->>'title')>2)
      or (jsonb_typeof(p_content_json->'heading')='string' and length(p_content_json->>'heading')>2)
    ) then
      raise exception 'Lesson content requires a title or heading';
    end if;
    if coalesce(jsonb_typeof(p_content_json->'body')='string' and length(p_content_json->>'body')>0,false)=false
       and coalesce(jsonb_typeof(p_content_json->'sections')='array' and jsonb_array_length(p_content_json->'sections')>0,false)=false then
      raise exception 'Lesson content requires body text or structured sections';
    end if;
  elsif v_item_type='question' then
    v_format:=p_content_json->>'question_format';
    v_answer:=p_answer_key->'answer';
    if length(coalesce(p_content_json->>'prompt',''))<5
       or v_format is null or v_format not in ('mcq','true_false','multiple_select','matching','ordering','calculation','image_identification')
       or jsonb_typeof(p_answer_key)<>'object' or v_answer is null
       or coalesce(p_evaluator_version,'') not in ('format-evaluators-v1','strict-jsonb-v1','image-identification-v1') then
      raise exception 'Question format, prompt, answer key or evaluator version is invalid';
    end if;

    if v_format in ('mcq','multiple_select') then
      if jsonb_typeof(p_content_json->'options')<>'array'
         or jsonb_array_length(p_content_json->'options')<2 then
        raise exception 'Choice questions require at least two options';
      end if;
    elsif v_format='image_identification' then
      if jsonb_typeof(p_content_json->'image')<>'object'
         or coalesce(p_content_json->'image'->>'url','') !~ '^https://[^/@]+'
         or length(coalesce(p_content_json->'image'->>'alt_text',''))<8
         or length(coalesce(p_content_json->'image'->>'source',''))<3
         or length(coalesce(p_content_json->'image'->>'license',''))<2
         or jsonb_typeof(v_answer)<>'string'
         or not exists (
           select 1 from jsonb_array_elements(p_content_json->'options') as opts(option)
           where option->>'id'=v_answer#>>'{}'
         ) then
        raise exception 'Image-identification questions require an attributed HTTPS image and a valid option answer';
      end if;
    elsif v_format='matching' then
      if jsonb_typeof(p_content_json->'left_items')<>'array'
         or jsonb_typeof(p_content_json->'right_options')<>'array'
         or jsonb_array_length(p_content_json->'left_items')<2
         or jsonb_array_length(p_content_json->'right_options')<2 then
        raise exception 'Matching questions require at least two items on each side';
      end if;
    elsif v_format='ordering' then
      if jsonb_typeof(p_content_json->'items')<>'array'
         or jsonb_array_length(p_content_json->'items')<2 then
        raise exception 'Ordering questions require at least two items';
      end if;
    elsif v_format='calculation' then
      if jsonb_typeof(p_content_json->'unit')<>'string'
         or length(p_content_json->>'unit')=0
         or jsonb_typeof(v_answer)<>'object'
         or jsonb_typeof(v_answer->'value')<>'number'
         or jsonb_typeof(v_answer->'unit')<>'string'
         or v_answer->>'unit'<>p_content_json->>'unit' then
        raise exception 'Calculation questions require a matching numeric answer and explicit unit';
      end if;
    end if;

    if v_format='mcq' and (
      jsonb_typeof(v_answer)<>'string'
      or not exists(select 1 from jsonb_array_elements(p_content_json->'options') as opts(option)
        where option->>'id'=v_answer#>>'{}')
    ) then
      raise exception 'MCQ answer key must reference a valid option ID';
    elsif v_format='true_false' and (jsonb_typeof(v_answer)<>'string' or v_answer not in ('"true"'::jsonb,'"false"'::jsonb)) then
      raise exception 'True/false answer key must be true or false';
    elsif v_format='multiple_select' and (
      jsonb_typeof(v_answer)<>'array'
      or jsonb_array_length(v_answer)=0
      or (select count(*) from jsonb_array_elements_text(v_answer))<>
         (select count(distinct value) from jsonb_array_elements_text(v_answer) as x(value))
      or exists(select 1 from jsonb_array_elements_text(v_answer) as a(value)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'options') as opts(option) where option->>'id'=a.value))
    ) then
      raise exception 'Multiple-select answer key must contain unique valid option IDs';
    elsif v_format='matching' and (
      jsonb_typeof(v_answer)<>'object'
      or (select count(*) from jsonb_object_keys(v_answer))<>jsonb_array_length(p_content_json->'left_items')
      or exists(select 1 from jsonb_object_keys(v_answer) as answer_keys(key)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'left_items') as left_items(item) where item->>'id'=key))
      or exists(select 1 from jsonb_each_text(v_answer) m
        where not exists(select 1 from jsonb_array_elements(p_content_json->'right_options') as right_options(option) where option->>'id'=m.value))
    ) then
      raise exception 'Matching answer key must map every left item to a valid right option';
    elsif v_format='ordering' and (
      jsonb_typeof(v_answer)<>'array'
      or jsonb_array_length(v_answer)<>jsonb_array_length(p_content_json->'items')
      or (select count(*) from jsonb_array_elements_text(v_answer))<>
         (select count(distinct value) from jsonb_array_elements_text(v_answer) as x(value))
      or exists(select 1 from jsonb_array_elements_text(v_answer) as a(value)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'items') as items(item) where item->>'id'=a.value))
    ) then
      raise exception 'Ordering answer key must contain every item ID exactly once';
    end if;
  end if;

  select coalesce(max(cv.version_number),0)+1 into v_version_number
  from public.content_versions cv where cv.content_item_id=p_content_item_id;
  insert into public.content_versions(
    content_item_id,version_number,status,content_json,rationale,created_by
  ) values(
    p_content_item_id,v_version_number,'draft',p_content_json,p_rationale,actor_id
  ) returning id into v_version_id;

  if v_item_type='question' then
    insert into public.question_answer_keys(content_version_id,answer_key,scoring_rules,evaluator_version)
    values(v_version_id,p_answer_key,coalesce(p_scoring_rules,'{}'::jsonb),p_evaluator_version);
  end if;

  insert into public.content_version_references(content_version_id,clinical_reference_id)
  select v_version_id,unnest(p_reference_ids);

  return v_version_id;
end;
$$;

commit;
