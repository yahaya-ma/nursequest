begin;

-- The spaced-repetition review mission is not offered until the review engine
-- can schedule and validate due reviews.
update public.daily_missions
set is_active=false
where slug='daily-review-one';

update public.daily_missions
set mission_definition = mission_definition || '{"rewards":{"coins":5}}'::jsonb
where slug='daily-learn-one';

update public.daily_missions
set mission_definition = mission_definition || '{"rewards":{"coins":3}}'::jsonb
where slug='daily-recall-three';

-- Achievement coin rewards are metadata, never client supplied.
update public.achievement_definitions
set criteria = criteria || '{"rewards":{"coins":25}}'::jsonb
where slug in ('first-quest','curious-learner','steady-progress','foundations-explorer','safe-practice');

create or replace function public.apply_gamification_rewards()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  learner_timezone text;
  learner_date date;
  v_question_item_id uuid;
  v_mission_id uuid;
  v_mission_slug text;
  v_target integer;
  v_progress_count integer;
  v_reward_coins integer;
  v_achievement record;
  v_eligible boolean;
  v_awarded_achievement_id uuid;
  v_completed_region_id uuid;
  v_region_quest_count integer;
  v_region_completed_count integer;
begin
  -- XP ledger events are the trusted event stream. Coin ledger writes created
  -- by this trigger do not recursively create further rewards.
  if new.currency <> 'xp' or new.event_type not in ('question_submitted','quest_completed') then
    return new;
  end if;

  select coalesce(p.timezone,'Africa/Lagos')
  into learner_timezone
  from public.profiles p
  where p.id=new.user_id;

  learner_timezone := coalesce(learner_timezone,'Africa/Lagos');
  begin
    learner_date := (now() at time zone learner_timezone)::date;
  exception when invalid_parameter_value then
    learner_timezone := 'Africa/Lagos';
    learner_date := (now() at time zone learner_timezone)::date;
  end;

  -- Assignment is idempotent and happens even if the learner has not opened
  -- the Progress page before earning a qualifying event.
  insert into public.user_daily_missions(user_id,mission_id,assigned_date)
  select new.user_id,m.id,learner_date
  from public.daily_missions m
  where m.is_active
    and (m.active_from is null or m.active_from<=learner_date)
    and (m.active_until is null or m.active_until>=learner_date)
  on conflict(user_id,mission_id,assigned_date) do nothing;

  if new.event_type='question_submitted' then
    select ci.id into v_question_item_id
    from public.question_attempts a
    join public.content_versions cv on cv.id=a.content_version_id
    join public.content_items ci on ci.id=cv.content_item_id
    where a.id=new.source_id::uuid and a.user_id=new.user_id;

    if v_question_item_id is not null then
      select count(distinct ci.id)::integer into v_progress_count
      from public.question_attempts a
      join public.content_versions cv on cv.id=a.content_version_id
      join public.content_items ci on ci.id=cv.content_item_id
      where a.user_id=new.user_id
        and a.submitted_at is not null
        and (a.submitted_at at time zone learner_timezone)::date=learner_date;

      select dm.id,dm.slug,
        coalesce((dm.mission_definition->>'target')::integer,3),
        coalesce((dm.mission_definition #>> '{rewards,coins}')::integer,0)
      into v_mission_id,v_mission_slug,v_target,v_reward_coins
      from public.daily_missions dm
      where dm.slug='daily-recall-three' and dm.is_active;

      if v_mission_id is not null then
        update public.user_daily_missions udm
        set progress=jsonb_build_object('count',v_progress_count,'target',v_target),
            completed_at=case when v_progress_count>=v_target then coalesce(udm.completed_at,now()) else udm.completed_at end
        where udm.user_id=new.user_id and udm.mission_id=v_mission_id
          and udm.assigned_date=learner_date
          and udm.completed_at is null
        returning udm.mission_id into v_awarded_achievement_id;

        if v_awarded_achievement_id is not null and v_progress_count>=v_target and v_reward_coins>0 then
          insert into public.reward_ledger(
            user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
          ) values (
            new.user_id,'coins',v_reward_coins,'daily_mission_completed','daily_mission',
            v_mission_id::text,
            'daily-mission-coins:'||v_mission_id::text||':'||learner_date::text,
            jsonb_build_object('mission_slug',v_mission_slug,'assigned_date',learner_date)
          ) on conflict(user_id,idempotency_key) do nothing;
        end if;
      end if;
    end if;
  else
    -- Quest completion grants a modest coin reward once per quest.
    insert into public.reward_ledger(
      user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
    ) values (
      new.user_id,'coins',5,'quest_completed','quest',new.source_id,
      'quest-completion-coins:'||new.source_id,
      jsonb_build_object('rule_version','gamification-v1')
    ) on conflict(user_id,idempotency_key) do nothing;

    select dm.id,dm.slug,
      coalesce((dm.mission_definition->>'target')::integer,1),
      coalesce((dm.mission_definition #>> '{rewards,coins}')::integer,0)
    into v_mission_id,v_mission_slug,v_target,v_reward_coins
    from public.daily_missions dm
    where dm.slug='daily-learn-one' and dm.is_active;

    if v_mission_id is not null then
      select count(*)::integer into v_progress_count
      from public.user_quest_progress p
      join public.quests q on q.id=p.quest_id
      where p.user_id=new.user_id and p.status='completed'
        and (p.completed_at at time zone learner_timezone)::date=learner_date;

      update public.user_daily_missions udm
      set progress=jsonb_build_object('count',v_progress_count,'target',v_target),
          completed_at=case when v_progress_count>=v_target then coalesce(udm.completed_at,now()) else udm.completed_at end
      where udm.user_id=new.user_id and udm.mission_id=v_mission_id
        and udm.assigned_date=learner_date and udm.completed_at is null
      returning udm.mission_id into v_awarded_achievement_id;

      if v_awarded_achievement_id is not null and v_progress_count>=v_target and v_reward_coins>0 then
        insert into public.reward_ledger(
          user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
        ) values (
          new.user_id,'coins',v_reward_coins,'daily_mission_completed','daily_mission',
          v_mission_id::text,
          'daily-mission-coins:'||v_mission_id::text||':'||learner_date::text,
          jsonb_build_object('mission_slug',v_mission_slug,'assigned_date',learner_date)
        ) on conflict(user_id,idempotency_key) do nothing;
      end if;
    end if;
  end if;

  -- Evaluate achievements from persisted server-side progress, never from
  -- client claims or the visible mission/achievement catalogue.
  for v_achievement in
    select ad.id,ad.slug
    from public.achievement_definitions ad
    where ad.is_active
  loop
    v_eligible := false;

    if v_achievement.slug='first-quest' then
      select count(*)>=1 into v_eligible
      from public.user_quest_progress p
      join public.quests q on q.id=p.quest_id
      where p.user_id=new.user_id and p.status='completed'
        and q.publication_status='published';
    elsif v_achievement.slug='curious-learner' then
      select count(distinct p.quest_id)>=5 into v_eligible
      from public.user_quest_progress p
      join public.quests q on q.id=p.quest_id
      where p.user_id=new.user_id and p.status='completed'
        and q.publication_status='published';
    elsif v_achievement.slug='steady-progress' then
      select count(distinct (a.submitted_at at time zone learner_timezone)::date)>=3
        into v_eligible
      from public.question_attempts a
      where a.user_id=new.user_id and a.submitted_at is not null;
    elsif v_achievement.slug='foundations-explorer' then
      select count(distinct r.id)>=4 into v_eligible
      from public.user_quest_progress p
      join public.quests q on q.id=p.quest_id
      join public.levels l on l.id=q.level_id
      join public.regions r on r.id=l.region_id
      join public.worlds w on w.id=r.world_id
      where p.user_id=new.user_id and p.status='completed'
        and q.publication_status='published' and w.slug='foundations-realm';
    elsif v_achievement.slug='safe-practice' then
      select r.id into v_completed_region_id
      from public.regions r
      where r.slug='medication-safety-fundamentals'
        and r.publication_status='published';
      if v_completed_region_id is not null then
        select count(*) into v_region_quest_count
        from public.quests q join public.levels l on l.id=q.level_id
        where l.region_id=v_completed_region_id and q.publication_status='published';
        select count(*) into v_region_completed_count
        from public.user_quest_progress p join public.quests q on q.id=p.quest_id
        join public.levels l on l.id=q.level_id
        where p.user_id=new.user_id and p.status='completed'
          and l.region_id=v_completed_region_id and q.publication_status='published';
        v_eligible := v_region_quest_count>0 and v_region_completed_count=v_region_quest_count;
      end if;
    end if;

    if v_eligible then
      insert into public.user_achievements(user_id,achievement_id,source_event_id)
      values (new.user_id,v_achievement.id,case when new.source_id ~* '^[0-9a-f-]{36}$' then new.source_id::uuid else null end)
      on conflict(user_id,achievement_id) do nothing
      returning achievement_id into v_awarded_achievement_id;

      if v_awarded_achievement_id is not null then
        insert into public.reward_ledger(
          user_id,currency,amount,event_type,source_type,source_id,idempotency_key,metadata
        ) values (
          new.user_id,'coins',25,'achievement_unlocked','achievement',
          v_achievement.id::text,
          'achievement-coins:'||v_achievement.id::text,
          jsonb_build_object('achievement_slug',v_achievement.slug,'rule_version','gamification-v1')
        ) on conflict(user_id,idempotency_key) do nothing;
      end if;
    end if;
  end loop;

  return new;
end;
$$;

drop trigger if exists reward_ledger_gamification_trigger on public.reward_ledger;
create trigger reward_ledger_gamification_trigger
after insert on public.reward_ledger
for each row execute function public.apply_gamification_rewards();

revoke all on function public.apply_gamification_rewards() from public,anon,authenticated;

commit;
