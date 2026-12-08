begin;

-- Client-generated submission IDs make retries safe without allowing clients
-- to choose scores, correctness, XP, coins, or evaluator versions.
alter table public.question_attempts
  add column client_submission_id uuid;
create unique index question_attempts_submission_id_idx
  on public.question_attempts(user_id, client_submission_id)
  where client_submission_id is not null;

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
  evaluator text;
  attempt_id uuid;
  next_attempt integer;
  is_answer_correct boolean;
  awarded_xp integer;
  learner_timezone text;
  learner_date date;
  existing_result jsonb;
begin
  if learner_id is null then
    raise exception 'Authentication required';
  end if;
  if p_client_submission_id is null then
    raise exception 'A submission identifier is required';
  end if;
  if p_response is null or jsonb_typeof(p_response) <> 'object'
     or not (p_response ? 'answer') then
    raise exception 'Response must contain an answer';
  end if;

  -- Return the original result for a retried request.
  select jsonb_build_object(
    'attempt_id', a.id,
    'is_correct', a.is_correct,
    'score', a.score,
    'xp_awarded', coalesce((
      select sum(rl.amount) from public.reward_ledger rl
      where rl.user_id = learner_id
        and rl.source_type = 'question_attempt'
        and rl.source_id = a.id::text
        and rl.currency = 'xp'
    ),0)
  ) into existing_result
  from public.question_attempts a
  where a.user_id = learner_id
    and a.client_submission_id = p_client_submission_id;

  if existing_result is not null then
    return existing_result;
  end if;

  select ci.id, ci.quest_id, cv.content_json->>'question_format',
         qak.answer_key->'answer', qak.evaluator_version
    into item_id, v_quest_id, question_format, expected_answer, evaluator
  from public.content_versions cv
  join public.content_items ci on ci.id = cv.content_item_id
  join public.quests q on q.id = ci.quest_id
  join public.levels l on l.id = q.level_id
  join public.regions r on r.id = l.region_id
  join public.worlds w on w.id = r.world_id
  join public.question_answer_keys qak on qak.content_version_id = cv.id
  where cv.id = p_content_version_id
    and ci.item_type = 'question'
    and cv.status = 'published'
    and q.publication_status = 'published'
    and l.publication_status = 'published'
    and r.publication_status = 'published'
    and w.publication_status = 'published'
  for share of cv, ci, q, l, r, w, qak;

  if item_id is null then
    raise exception 'Published question not found';
  end if;
  if question_format not in ('mcq','multiple_select','true_false','matching','ordering','calculation','clinical_case','image_identification') then
    raise exception 'Unsupported question format';
  end if;
  if expected_answer is null then
    raise exception 'Question answer key is incomplete';
  end if;

  if p_session_id is not null and not exists (
    select 1 from public.learning_sessions s
    where s.id = p_session_id
      and s.user_id = learner_id
      and s.quest_id = v_quest_id
      and s.status = 'in_progress'
  ) then
    raise exception 'Learning session is invalid';
  end if;

  actual_answer := p_response->'answer';
  is_answer_correct := actual_answer = expected_answer;

  select coalesce(max(a.attempt_number),0) + 1
    into next_attempt
  from public.question_attempts a
  where a.user_id = learner_id
    and a.content_version_id = p_content_version_id;

  insert into public.question_attempts(
    user_id, session_id, content_version_id, attempt_number,
    question_format, submitted_at, is_correct, score,
    evaluator_version, client_submission_id
  ) values (
    learner_id, p_session_id, p_content_version_id, next_attempt,
    question_format, now(), is_answer_correct,
    case when is_answer_correct then 100 else 0 end,
    evaluator, p_client_submission_id
  )
  returning id into attempt_id;

  insert into public.attempt_responses(attempt_id,response_json,feedback_json)
  values (
    attempt_id,
    p_response,
    jsonb_build_object('is_correct',is_answer_correct,'score',case when is_answer_correct then 100 else 0 end)
  );

  -- Rewards are derived exclusively from this server-evaluated, unique attempt.
  awarded_xp := case when is_answer_correct then 10 else 2 end;
  insert into public.reward_ledger(
    user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
  ) values (
    learner_id,'xp',awarded_xp,'question_submitted','question_attempt',
    attempt_id::text,'question-xp:' || attempt_id::text,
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
  values (learner_id,1,1,learner_date,learner_timezone)
  on conflict(user_id) do update set
    current_streak = case
      when public.user_streaks.last_activity_date = excluded.last_activity_date
        then public.user_streaks.current_streak
      when public.user_streaks.last_activity_date = excluded.last_activity_date - 1
        then public.user_streaks.current_streak + 1
      else 1
    end,
    best_streak = greatest(
      public.user_streaks.best_streak,
      case
        when public.user_streaks.last_activity_date = excluded.last_activity_date
          then public.user_streaks.current_streak
        when public.user_streaks.last_activity_date = excluded.last_activity_date - 1
          then public.user_streaks.current_streak + 1
        else 1
      end
    ),
    last_activity_date = greatest(public.user_streaks.last_activity_date,excluded.last_activity_date),
    timezone = excluded.timezone,
    updated_at = now();

  -- Update only the supported distinct-question active-recall mission.
  update public.user_daily_missions udm
  set progress = jsonb_build_object(
        'count', (
          select count(distinct ci.id)
          from public.question_attempts a
          join public.content_versions cv on cv.id=a.content_version_id
          join public.content_items ci on ci.id=cv.content_item_id
          where a.user_id=learner_id
            and (a.submitted_at at time zone learner_timezone)::date=learner_date
        )
      ),
      completed_at = case when (
        select count(distinct ci.id)
        from public.question_attempts a
        join public.content_versions cv on cv.id=a.content_version_id
        join public.content_items ci on ci.id=cv.content_item_id
        where a.user_id=learner_id
          and (a.submitted_at at time zone learner_timezone)::date=learner_date
      ) >= 3 then coalesce(udm.completed_at,now()) else udm.completed_at end
  from public.daily_missions dm
  where udm.user_id=learner_id
    and udm.assigned_date=learner_date
    and dm.id=udm.mission_id
    and dm.slug='daily-recall-three';

  return jsonb_build_object(
    'attempt_id',attempt_id,
    'is_correct',is_answer_correct,
    'score',case when is_answer_correct then 100 else 0 end,
    'xp_awarded',awarded_xp
  );
end;
$$;

revoke all on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) from public, anon;
grant execute on function public.submit_question_attempt(uuid,jsonb,uuid,uuid) to authenticated;

commit;
