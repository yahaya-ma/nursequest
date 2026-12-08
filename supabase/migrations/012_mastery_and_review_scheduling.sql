begin;

-- Versioned mastery uses only the first submitted attempt for each distinct
-- content item. Repeating one question cannot add evidence or increase mastery.
create or replace function public.refresh_topic_mastery(p_user_id uuid,p_topic_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_evidence_count integer;
  v_distinct_item_count integer;
  v_formats_represented integer;
  v_raw_score numeric;
  v_mastery_score numeric;
  v_last_assessed_at timestamptz;
begin
  if p_user_id is null or p_topic_id is null then
    raise exception 'Learner and topic are required';
  end if;

  with first_attempts as (
    select distinct on (ci.id)
      ci.id as content_item_id,
      a.is_correct,
      a.question_format,
      a.submitted_at
    from public.question_attempts a
    join public.content_versions cv on cv.id=a.content_version_id
    join public.content_items ci on ci.id=cv.content_item_id
    join public.quest_topics qt on qt.quest_id=ci.quest_id
    where a.user_id=p_user_id and qt.topic_id=p_topic_id
      and a.submitted_at is not null and a.is_correct is not null
    order by ci.id,a.submitted_at,a.started_at,a.id
  )
  select count(*)::integer,
    count(distinct content_item_id)::integer,
    count(distinct question_format)::integer,
    coalesce(avg(case when is_correct then 100.0 else 0.0 end),0),
    max(submitted_at)
  into v_evidence_count,v_distinct_item_count,v_formats_represented,
    v_raw_score,v_last_assessed_at
  from first_attempts;

  if v_evidence_count=0 then return; end if;

  -- Evidence gates: five distinct questions and two distinct formats are
  -- required to reach the full score. Repeated attempts never add weight.
  v_mastery_score := round(
    v_raw_score
      * least(1.0,v_distinct_item_count/5.0)
      * least(1.0,v_formats_represented/2.0),
    2
  );

  insert into public.topic_mastery(
    user_id,topic_id,mastery_score,evidence_count,distinct_item_count,
    formats_represented,algorithm_version,last_assessed_at,next_review_at
  ) values (
    p_user_id,p_topic_id,v_mastery_score,v_evidence_count,v_distinct_item_count,
    v_formats_represented,'first-attempt-diversity-v1',v_last_assessed_at,
    now()+case
      when v_mastery_score>=80 then interval '7 days'
      when v_mastery_score>=60 then interval '3 days'
      else interval '1 day'
    end
  )
  on conflict(user_id,topic_id) do update set
    mastery_score=excluded.mastery_score,
    evidence_count=excluded.evidence_count,
    distinct_item_count=excluded.distinct_item_count,
    formats_represented=excluded.formats_represented,
    algorithm_version=excluded.algorithm_version,
    last_assessed_at=excluded.last_assessed_at,
    next_review_at=excluded.next_review_at,
    updated_at=now();
end;
$$;

create or replace function public.schedule_first_question_review()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_content_item_id uuid;
  v_first_attempt boolean;
begin
  if new.event_type<>'question_submitted' or new.currency<>'xp' then
    return new;
  end if;

  select ci.id into v_content_item_id
  from public.question_attempts a
  join public.content_versions cv on cv.id=a.content_version_id
  join public.content_items ci on ci.id=cv.content_item_id
  where a.id=new.source_id::uuid and a.user_id=new.user_id
    and a.submitted_at is not null;

  if v_content_item_id is null then return new; end if;

  select not exists(
    select 1
    from public.question_attempts a
    join public.content_versions cv on cv.id=a.content_version_id
    where a.user_id=new.user_id and cv.content_item_id=v_content_item_id
      and a.submitted_at is not null and a.id<>new.source_id::uuid
      and (a.submitted_at,a.started_at,a.id) < (
        select current_attempt.submitted_at,current_attempt.started_at,current_attempt.id
        from public.question_attempts current_attempt
        where current_attempt.id=new.source_id::uuid
      )
  ) into v_first_attempt;

  if v_first_attempt then
    insert into public.spaced_repetition_items(
      user_id,content_item_id,due_at,interval_days,difficulty,lapse_count
    )
    select new.user_id,v_content_item_id,
      a.submitted_at+case when a.is_correct then interval '3 days' else interval '1 day' end,
      case when a.is_correct then 3 else 1 end,
      5,0
    from public.question_attempts a
    where a.id=new.source_id::uuid
    on conflict(user_id,content_item_id) do nothing;
  end if;

  return new;
end;
$$;

create or replace function public.refresh_mastery_from_question_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_quest_id uuid;
  v_topic_id uuid;
begin
  if new.event_type<>'question_submitted' or new.currency<>'xp' then
    return new;
  end if;

  select ci.quest_id into v_quest_id
  from public.question_attempts a
  join public.content_versions cv on cv.id=a.content_version_id
  join public.content_items ci on ci.id=cv.content_item_id
  where a.id=new.source_id::uuid and a.user_id=new.user_id;

  if v_quest_id is null then return new; end if;

  for v_topic_id in
    select qt.topic_id from public.quest_topics qt where qt.quest_id=v_quest_id
  loop
    perform public.refresh_topic_mastery(new.user_id,v_topic_id);
  end loop;

  return new;
end;
$$;

drop trigger if exists reward_ledger_schedule_review_trigger on public.reward_ledger;
create trigger reward_ledger_schedule_review_trigger
after insert on public.reward_ledger
for each row execute function public.schedule_first_question_review();

drop trigger if exists reward_ledger_refresh_mastery_trigger on public.reward_ledger;
create trigger reward_ledger_refresh_mastery_trigger
after insert on public.reward_ledger
for each row execute function public.refresh_mastery_from_question_event();

revoke all on function public.refresh_topic_mastery(uuid,uuid) from public,anon,authenticated;
revoke all on function public.schedule_first_question_review() from public,anon,authenticated;
revoke all on function public.refresh_mastery_from_question_event() from public,anon,authenticated;

commit;
