begin;

alter table public.learning_sessions
  add column session_type text not null default 'quest'
    check(session_type in ('quest','review')),
  add column review_item_id uuid references public.spaced_repetition_items(id) on delete restrict,
  add constraint learning_sessions_review_shape_check
    check (
      (session_type='quest' and review_item_id is null)
      or (session_type='review' and review_item_id is not null)
    );

drop index if exists public.learning_sessions_one_active_quest_idx;
create unique index learning_sessions_one_active_quest_idx
  on public.learning_sessions(user_id,quest_id)
  where status='in_progress' and session_type='quest';
create unique index learning_sessions_one_active_review_idx
  on public.learning_sessions(user_id,review_item_id)
  where status='in_progress' and session_type='review';

update public.daily_missions set is_active=true where slug='daily-review-one';
update public.daily_missions
set mission_definition=mission_definition || '{"rewards":{"coins":5}}'::jsonb
where slug='daily-review-one';


create or replace function public.require_due_review_mission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if exists(
    select 1 from public.daily_missions dm
    where dm.id=new.mission_id and dm.slug='daily-review-one'
  ) and not exists(
    select 1 from public.spaced_repetition_items sri
    where sri.user_id=new.user_id and sri.due_at<=now()
  ) then
    return null;
  end if;
  return new;
end;
$$;

drop trigger if exists user_daily_missions_require_due_review_trigger on public.user_daily_missions;
create trigger user_daily_missions_require_due_review_trigger
before insert on public.user_daily_missions
for each row execute function public.require_due_review_mission();

revoke all on function public.require_due_review_mission() from public,anon,authenticated;

create or replace function public.start_quest_session(p_quest_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_id uuid := (select auth.uid());
  v_level_id uuid;
  v_region_id uuid;
  v_previous_level_id uuid;
  v_session_id uuid;
  v_session_status text;
begin
  if learner_id is null then raise exception 'Authentication required'; end if;
  if p_quest_id is null then raise exception 'Quest is required'; end if;

  select q.level_id, l.region_id
    into v_level_id, v_region_id
  from public.quests q
  join public.levels l on l.id=q.level_id
  join public.regions r on r.id=l.region_id
  join public.worlds w on w.id=r.world_id
  where q.id=p_quest_id
    and q.publication_status='published'
    and l.publication_status='published'
    and r.publication_status='published'
    and w.publication_status='published';

  if v_level_id is null then raise exception 'Published quest not found'; end if;

  select l.id into v_previous_level_id
  from public.levels l
  where l.region_id=v_region_id
    and l.publication_status='published'
    and l.sort_order < (select current_level.sort_order from public.levels current_level where current_level.id=v_level_id)
  order by l.sort_order desc
  limit 1;

  if v_previous_level_id is not null and not exists (
    select 1 from public.user_level_progress p
    where p.user_id=learner_id and p.level_id=v_previous_level_id and p.status='completed'
  ) then
    raise exception 'This level is still locked';
  end if;

  insert into public.user_level_progress(user_id,level_id,status,unlocked_at)
  values (learner_id,v_level_id,'available',now())
  on conflict(user_id,level_id) do nothing;

  if not exists (
    select 1 from public.user_level_progress p
    where p.user_id=learner_id and p.level_id=v_level_id
      and p.status in ('available','in_progress','completed')
  ) then
    raise exception 'This level is still locked';
  end if;

  if exists (
    select 1 from public.user_quest_progress p
    where p.user_id=learner_id and p.quest_id=p_quest_id and p.status='completed'
  ) then
    raise exception 'Quest already completed';
  end if;

  insert into public.user_quest_progress(user_id,quest_id,status,started_at)
  values (learner_id,p_quest_id,'in_progress',now())
  on conflict(user_id,quest_id) do update
    set status=case when public.user_quest_progress.status='completed'
                    then 'completed' else 'in_progress' end,
        started_at=coalesce(public.user_quest_progress.started_at,excluded.started_at),
        updated_at=now();

  insert into public.learning_sessions(user_id,quest_id)
  values (learner_id,p_quest_id)
  on conflict (user_id,quest_id) where status='in_progress' and session_type='quest'
  do update set quest_id=excluded.quest_id
  returning id,status into v_session_id,v_session_status;

  return jsonb_build_object(
    'session_id',v_session_id,
    'quest_id',p_quest_id,
    'status',v_session_status
  );
end;
$$;

create or replace function public.complete_quest_session(p_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_id uuid := (select auth.uid());
  v_quest_id uuid;
  v_level_id uuid;
  v_region_id uuid;
  v_session_status text;
  v_required_count integer;
  v_answered_count integer;
  v_level_quest_count integer;
  v_completed_quest_count integer;
  v_next_level_id uuid;
  v_level_completed boolean := false;
  v_xp_awarded integer := 0;
  v_session_type text;
begin
  if learner_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null then raise exception 'Learning session is required'; end if;

  select s.quest_id,s.status,q.level_id,l.region_id,s.session_type
    into v_quest_id,v_session_status,v_level_id,v_region_id,v_session_type
  from public.learning_sessions s
  join public.quests q on q.id=s.quest_id
  join public.levels l on l.id=q.level_id
  join public.regions r on r.id=l.region_id
  join public.worlds w on w.id=r.world_id
  where s.id=p_session_id and s.user_id=learner_id
    and q.publication_status='published'
    and l.publication_status='published'
    and r.publication_status='published'
    and w.publication_status='published'
  for update of s;

  if v_quest_id is null then raise exception 'Learning session not found'; end if;
  if v_session_type<>'quest' then raise exception 'This is not a quest learning session'; end if;

  if v_session_status='completed' then
    return jsonb_build_object(
      'completed',true,'quest_id',v_quest_id,'level_completed',
      exists(select 1 from public.user_level_progress p where p.user_id=learner_id and p.level_id=v_level_id and p.status='completed'),
      'xp_awarded',0
    );
  end if;
  if v_session_status<>'in_progress' then raise exception 'Learning session is not active'; end if;

  -- Completion requires one submitted attempt for every required question's
  -- latest published version. Correctness is feedback, not a completion gate.
  with latest_required as (
    select distinct on (ci.id) ci.id as item_id,cv.id as version_id
    from public.content_items ci
    join public.content_versions cv on cv.content_item_id=ci.id
    where ci.quest_id=v_quest_id and ci.item_type='question' and ci.is_required
      and cv.status='published'
    order by ci.id,cv.version_number desc
  )
  select count(*),count(*) filter (where exists (
    select 1 from public.question_attempts a
    where a.user_id=learner_id and a.session_id=p_session_id
      and a.content_version_id=latest_required.version_id
      and a.submitted_at is not null
  ))
  into v_required_count,v_answered_count
  from latest_required;

  if v_required_count=0 then
    raise exception 'This quest has no required published questions';
  end if;
  if v_answered_count<>v_required_count then
    raise exception 'Complete every required question before finishing this quest';
  end if;

  update public.learning_sessions
  set status='completed',completed_at=now()
  where id=p_session_id and user_id=learner_id and status='in_progress';

  insert into public.user_quest_progress(user_id,quest_id,status,started_at,completed_at)
  values (learner_id,v_quest_id,'completed',now(),now())
  on conflict(user_id,quest_id) do update
    set status='completed',completed_at=coalesce(public.user_quest_progress.completed_at,now()),updated_at=now();

  -- A fixed server-side completion bonus; the unique ledger key makes it idempotent.
  insert into public.reward_ledger(
    user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
  ) values (
    learner_id,'xp',10,'quest_completed','quest',v_quest_id::text,
    'quest-completion-xp:'||v_quest_id::text,
    jsonb_build_object('session_id',p_session_id)
  ) on conflict(user_id,idempotency_key) do nothing;

  get diagnostics v_xp_awarded = row_count;
  if v_xp_awarded=1 then v_xp_awarded:=10; else v_xp_awarded:=0; end if;

  select count(*) into v_level_quest_count
  from public.quests q
  where q.level_id=v_level_id and q.publication_status='published';

  select count(*) into v_completed_quest_count
  from public.user_quest_progress p
  join public.quests q on q.id=p.quest_id
  where p.user_id=learner_id and q.level_id=v_level_id
    and q.publication_status='published' and p.status='completed';

  if v_level_quest_count>0 and v_completed_quest_count=v_level_quest_count then
    insert into public.user_level_progress(user_id,level_id,status,unlocked_at,completed_at)
    values (learner_id,v_level_id,'completed',now(),now())
    on conflict(user_id,level_id) do update
      set status='completed',completed_at=coalesce(public.user_level_progress.completed_at,now()),updated_at=now();
    v_level_completed:=true;

    select id into v_next_level_id
    from public.levels
    where region_id=v_region_id and publication_status='published'
      and sort_order>(select sort_order from public.levels where id=v_level_id)
    order by sort_order
    limit 1;

    if v_next_level_id is not null then
      insert into public.user_level_progress(user_id,level_id,status,unlocked_at)
      values (learner_id,v_next_level_id,'available',now())
      on conflict(user_id,level_id) do nothing;
      insert into public.unlock_events(user_id,entity_type,entity_id,reason)
      values (learner_id,'level',v_next_level_id,'previous_level_completed')
      on conflict(user_id,entity_type,entity_id) do nothing;
    end if;
  else
    update public.user_level_progress
    set status='in_progress',updated_at=now()
    where user_id=learner_id and level_id=v_level_id and status='available';
  end if;

  return jsonb_build_object(
    'completed',true,
    'quest_id',v_quest_id,
    'level_completed',v_level_completed,
    'next_level_unlocked',v_next_level_id is not null,
    'xp_awarded',v_xp_awarded
  );
end;
$$;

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

  select ci.id, ci.quest_id, cv.content_json->>'question_format',
         qak.answer_key->'answer', qak.scoring_rules, qak.evaluator_version
    into item_id, v_quest_id, question_format, expected_answer, scoring_rules, evaluator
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
      raise exception 'Image-identification evaluator is not enabled';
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


create or replace function public.start_spaced_repetition_session(p_review_item_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_id uuid := (select auth.uid());
  v_quest_id uuid;
  v_content_item_id uuid;
  v_due_at timestamptz;
  v_session_id uuid;
  v_status text;
begin
  if learner_id is null then raise exception 'Authentication required'; end if;
  if p_review_item_id is null then raise exception 'Review item is required'; end if;

  select sri.content_item_id,sri.due_at,ci.quest_id
    into v_content_item_id,v_due_at,v_quest_id
  from public.spaced_repetition_items sri
  join public.content_items ci on ci.id=sri.content_item_id
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  join public.regions r on r.id=l.region_id
  join public.worlds w on w.id=r.world_id
  where sri.id=p_review_item_id and sri.user_id=learner_id
    and ci.item_type='question'
    and q.publication_status='published' and l.publication_status='published'
    and r.publication_status='published' and w.publication_status='published'
    and exists(select 1 from public.content_versions cv
      where cv.content_item_id=ci.id and cv.status='published')
  for share of sri,ci,q,l,r,w;

  if v_content_item_id is null then raise exception 'Due review item not found'; end if;
  if v_due_at>now() then raise exception 'This review is not due yet'; end if;

  insert into public.learning_sessions(user_id,quest_id,session_type,review_item_id)
  values(learner_id,v_quest_id,'review',p_review_item_id)
  on conflict(user_id,review_item_id)
    where status='in_progress' and session_type='review'
  do update set review_item_id=excluded.review_item_id
  returning id,status into v_session_id,v_status;

  return jsonb_build_object('session_id',v_session_id,'review_item_id',p_review_item_id,'status',v_status);
end;
$$;

create or replace function public.complete_spaced_repetition_review(p_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_id uuid := (select auth.uid());
  v_review_item_id uuid;
  v_content_item_id uuid;
  v_quest_id uuid;
  v_session_status text;
  v_correct boolean;
  v_next_interval numeric;
  v_next_due_at timestamptz;
  v_timezone text;
  v_local_date date;
  v_mission_id uuid;
  v_mission_completed boolean := false;
begin
  if learner_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null then raise exception 'Review session is required'; end if;

  select s.review_item_id,s.status,s.quest_id
    into v_review_item_id,v_session_status,v_quest_id
  from public.learning_sessions s
  where s.id=p_session_id and s.user_id=learner_id and s.session_type='review'
  for update;

  if v_review_item_id is null then raise exception 'Review session not found'; end if;
  if v_session_status='completed' then
    select due_at,interval_days into v_next_due_at,v_next_interval
    from public.spaced_repetition_items
    where id=v_review_item_id and user_id=learner_id;
    return jsonb_build_object('completed',true,'xp_awarded',0,
      'next_due_at',v_next_due_at,'interval_days',v_next_interval);
  end if;
  if v_session_status<>'in_progress' then raise exception 'Review session is not active'; end if;

  select sri.content_item_id into v_content_item_id
  from public.spaced_repetition_items sri
  where sri.id=v_review_item_id and sri.user_id=learner_id;

  if v_content_item_id is null then raise exception 'Review item not found'; end if;

  select a.is_correct into v_correct
  from public.question_attempts a
  join public.content_versions cv on cv.id=a.content_version_id
  where a.user_id=learner_id and a.session_id=p_session_id
    and cv.content_item_id=v_content_item_id and a.submitted_at is not null
  order by a.submitted_at desc,a.id desc limit 1;

  if v_correct is null then raise exception 'Submit the review question before completing this review'; end if;


  select coalesce(timezone,'Africa/Lagos') into v_timezone
  from public.profiles where id=learner_id;
  v_timezone:=coalesce(v_timezone,'Africa/Lagos');
  begin
    v_local_date:=(now() at time zone v_timezone)::date;
  exception when invalid_parameter_value then
    v_timezone:='Africa/Lagos';
    v_local_date:=(now() at time zone v_timezone)::date;
  end;

  -- Assign the review mission while the item is still due.
  insert into public.user_daily_missions(user_id,mission_id,assigned_date)
  select learner_id,dm.id,v_local_date
  from public.daily_missions dm
  where dm.slug='daily-review-one' and dm.is_active
    and (dm.active_from is null or dm.active_from<=v_local_date)
    and (dm.active_until is null or dm.active_until>=v_local_date)
  on conflict(user_id,mission_id,assigned_date) do nothing;

  if v_correct then
    update public.spaced_repetition_items
    set interval_days=least(greatest(interval_days,3)*2,60),
        due_at=now()+(least(greatest(interval_days,3)*2,60) * interval '1 day'),
        difficulty=greatest(0,difficulty-0.25),
        updated_at=now()
    where id=v_review_item_id and user_id=learner_id
    returning interval_days,due_at into v_next_interval,v_next_due_at;
  else
    update public.spaced_repetition_items
    set interval_days=1,due_at=now()+interval '1 day',
        difficulty=least(10,difficulty+0.5),lapse_count=lapse_count+1,
        updated_at=now()
    where id=v_review_item_id and user_id=learner_id
    returning interval_days,due_at into v_next_interval,v_next_due_at;
  end if;

  update public.learning_sessions
  set status='completed',completed_at=now()
  where id=p_session_id and user_id=learner_id and status='in_progress';

  insert into public.reward_ledger(
    user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
  ) values(
    learner_id,'xp',5,'spaced_review_completed','spaced_review',v_review_item_id::text,
    'spaced-review-xp:'||p_session_id::text,
    jsonb_build_object('session_id',p_session_id,'correct',v_correct,'interval_days',v_next_interval)
  ) on conflict(user_id,idempotency_key) do nothing;

  select dm.id into v_mission_id
  from public.daily_missions dm
  where dm.slug='daily-review-one' and dm.is_active;

  if v_mission_id is not null then
    update public.user_daily_missions udm
    set progress=jsonb_build_object('count',(
          select count(*) from public.learning_sessions ls
          where ls.user_id=learner_id and ls.session_type='review'
            and ls.status='completed'
            and (ls.completed_at at time zone v_timezone)::date=v_local_date
        ),'target',1),
        completed_at=now()
    where udm.user_id=learner_id and udm.mission_id=v_mission_id
      and udm.assigned_date=v_local_date and udm.completed_at is null
    returning true into v_mission_completed;

    if v_mission_completed then
      insert into public.reward_ledger(
        user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
      ) values(
        learner_id,'coins',5,'daily_mission_completed','daily_mission',
        v_mission_id::text,
        'daily-mission-coins:'||v_mission_id::text||':'||v_local_date::text,
        jsonb_build_object('mission_slug','daily-review-one','assigned_date',v_local_date)
      ) on conflict(user_id,idempotency_key) do nothing;
    end if;
  end if;

  return jsonb_build_object('completed',true,'correct',v_correct,
    'xp_awarded',5,'interval_days',v_next_interval,'next_due_at',v_next_due_at);
end;
$$;


revoke all on function public.start_quest_session(uuid) from public,anon;
revoke all on function public.complete_quest_session(uuid) from public,anon;
revoke all on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) from public,anon;
revoke all on function public.start_spaced_repetition_session(uuid) from public,anon;
revoke all on function public.complete_spaced_repetition_review(uuid) from public,anon;
grant execute on function public.start_quest_session(uuid) to authenticated;
grant execute on function public.complete_quest_session(uuid) to authenticated;
grant execute on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) to authenticated;
grant execute on function public.start_spaced_repetition_session(uuid) to authenticated;
grant execute on function public.complete_spaced_repetition_review(uuid) to authenticated;

commit;
