begin;

-- Every submitted question must belong to an authenticated learning session.
alter table public.question_attempts alter column session_id set not null;

-- One resumable in-progress session per learner and quest.
create unique index learning_sessions_one_active_quest_idx
  on public.learning_sessions(user_id, quest_id)
  where status = 'in_progress';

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
  on conflict (user_id,quest_id) where status='in_progress'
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
begin
  if learner_id is null then raise exception 'Authentication required'; end if;
  if p_session_id is null then raise exception 'Learning session is required'; end if;

  select s.quest_id,s.status,q.level_id,l.region_id
    into v_quest_id,v_session_status,v_level_id,v_region_id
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

revoke all on function public.start_quest_session(uuid) from public,anon;
revoke all on function public.complete_quest_session(uuid) from public,anon;
grant execute on function public.start_quest_session(uuid) to authenticated;
grant execute on function public.complete_quest_session(uuid) to authenticated;

commit;
