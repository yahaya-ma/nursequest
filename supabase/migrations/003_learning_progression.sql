begin;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id, display_name)
  values (new.id, nullif(new.raw_user_meta_data ->> 'display_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

insert into public.profiles(id, display_name)
select id, nullif(raw_user_meta_data ->> 'display_name','')
from auth.users
on conflict (id) do nothing;

create table public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_id uuid not null references public.quests(id) on delete restrict,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  status text not null default 'in_progress' check (status in ('in_progress','completed','abandoned')),
  created_at timestamptz not null default now(),
  check (completed_at is null or completed_at >= started_at)
);
create index learning_sessions_user_recent_idx on public.learning_sessions(user_id,started_at desc);

create table public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid references public.learning_sessions(id) on delete set null,
  content_version_id uuid not null references public.content_versions(id) on delete restrict,
  attempt_number integer not null check (attempt_number > 0),
  question_format text not null check (question_format in ('mcq','multiple_select','true_false','matching','ordering','calculation','clinical_case','image_identification')),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  is_correct boolean,
  score numeric(6,3) check (score is null or score between 0 and 100),
  evaluator_version text,
  unique(user_id, content_version_id, attempt_number),
  check ((submitted_at is null) or (is_correct is not null and score is not null))
);
create index question_attempts_user_submitted_idx on public.question_attempts(user_id,submitted_at desc);

create table public.attempt_responses (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.question_attempts(id) on delete cascade,
  response_json jsonb not null,
  feedback_json jsonb,
  created_at timestamptz not null default now(),
  unique(attempt_id)
);

create table public.user_quest_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  quest_id uuid not null references public.quests(id) on delete restrict,
  status text not null default 'locked' check (status in ('locked','available','in_progress','completed')),
  started_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key(user_id,quest_id)
);
create table public.user_level_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  level_id uuid not null references public.levels(id) on delete restrict,
  status text not null default 'locked' check (status in ('locked','available','in_progress','completed')),
  unlocked_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key(user_id,level_id)
);
create table public.topic_mastery (
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id uuid not null references public.learning_topics(id) on delete restrict,
  mastery_score numeric(5,2) not null default 0 check (mastery_score between 0 and 100),
  evidence_count integer not null default 0 check (evidence_count >= 0),
  distinct_item_count integer not null default 0 check (distinct_item_count >= 0),
  formats_represented integer not null default 0 check (formats_represented >= 0),
  algorithm_version text not null,
  last_assessed_at timestamptz,
  next_review_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key(user_id,topic_id)
);
create table public.spaced_repetition_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content_item_id uuid not null references public.content_items(id) on delete cascade,
  due_at timestamptz not null,
  interval_days numeric(7,2) not null default 0 check (interval_days >= 0),
  difficulty numeric(5,2) not null default 0 check (difficulty between 0 and 10),
  lapse_count integer not null default 0 check (lapse_count >= 0),
  updated_at timestamptz not null default now(),
  unique(user_id,content_item_id)
);
create index spaced_repetition_due_idx on public.spaced_repetition_items(user_id,due_at);

create table public.user_streaks (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_streak integer not null default 0 check (current_streak >= 0),
  best_streak integer not null default 0 check (best_streak >= current_streak),
  last_activity_date date,
  timezone text not null default 'Africa/Lagos',
  updated_at timestamptz not null default now()
);
create table public.daily_missions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  mission_definition jsonb not null,
  active_from date,
  active_until date,
  is_active boolean not null default true,
  check (active_until is null or active_from is null or active_until >= active_from)
);
create table public.user_daily_missions (
  user_id uuid not null references auth.users(id) on delete cascade,
  mission_id uuid not null references public.daily_missions(id) on delete restrict,
  assigned_date date not null,
  progress jsonb not null default '{}'::jsonb,
  completed_at timestamptz,
  primary key(user_id,mission_id,assigned_date)
);
create table public.achievement_definitions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  criteria jsonb not null,
  is_active boolean not null default true
);
create table public.user_achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id uuid not null references public.achievement_definitions(id) on delete restrict,
  awarded_at timestamptz not null default now(),
  source_event_id uuid,
  primary key(user_id,achievement_id)
);
create table public.unlock_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null check (entity_type in ('world','region','level','quest')),
  entity_id uuid not null,
  reason text not null,
  created_at timestamptz not null default now(),
  unique(user_id,entity_type,entity_id)
);

create table public.reward_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  currency text not null check (currency in ('xp','coins')),
  amount integer not null check (amount <> 0),
  event_type text not null,
  source_type text not null,
  source_id text not null,
  idempotency_key text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique(user_id,idempotency_key)
);
create index reward_ledger_user_created_idx on public.reward_ledger(user_id,created_at desc);

create table public.procedural_assessments (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references auth.users(id) on delete restrict,
  assessor_id uuid not null references auth.users(id) on delete restrict,
  topic_id uuid references public.learning_topics(id) on delete set null,
  procedure_title text not null,
  assessment_date date not null default current_date,
  outcome text not null check (outcome in ('not_yet_competent','requires_supervision','competent')),
  rubric_version text not null,
  notes text not null default '',
  created_at timestamptz not null default now(),
  check (learner_id <> assessor_id)
);
create index procedural_assessments_learner_idx on public.procedural_assessments(learner_id,assessment_date desc);

create table public.clinical_error_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  content_version_id uuid references public.content_versions(id) on delete set null,
  category text not null check (category in ('clinical_accuracy','outdated_reference','unclear_explanation','answer_or_rationale','technical_issue','other')),
  description text not null check (char_length(description) between 10 and 4000),
  status text not null default 'submitted' check (status in ('submitted','under_review','resolved','dismissed')),
  resolution_notes text,
  resolved_by uuid references auth.users(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);
create index clinical_error_reports_status_idx on public.clinical_error_reports(status,created_at);

-- RLS: learner-facing access is read-own only for server-evaluated learning and reward records.
alter table public.learning_sessions enable row level security;
alter table public.question_attempts enable row level security;
alter table public.attempt_responses enable row level security;
alter table public.user_quest_progress enable row level security;
alter table public.user_level_progress enable row level security;
alter table public.topic_mastery enable row level security;
alter table public.spaced_repetition_items enable row level security;
alter table public.user_streaks enable row level security;
alter table public.daily_missions enable row level security;
alter table public.user_daily_missions enable row level security;
alter table public.achievement_definitions enable row level security;
alter table public.user_achievements enable row level security;
alter table public.unlock_events enable row level security;
alter table public.reward_ledger enable row level security;
alter table public.procedural_assessments enable row level security;
alter table public.clinical_error_reports enable row level security;

create policy "learning_sessions_read_own" on public.learning_sessions for select to authenticated using (user_id=(select auth.uid()));
create policy "question_attempts_read_own" on public.question_attempts for select to authenticated using (user_id=(select auth.uid()));
create policy "attempt_responses_read_own" on public.attempt_responses for select to authenticated using (
  exists(select 1 from public.question_attempts a where a.id=attempt_id and a.user_id=(select auth.uid()))
);
create policy "quest_progress_read_own" on public.user_quest_progress for select to authenticated using (user_id=(select auth.uid()));
create policy "level_progress_read_own" on public.user_level_progress for select to authenticated using (user_id=(select auth.uid()));
create policy "topic_mastery_read_own" on public.topic_mastery for select to authenticated using (user_id=(select auth.uid()));
create policy "spaced_repetition_read_own" on public.spaced_repetition_items for select to authenticated using (user_id=(select auth.uid()));
create policy "streaks_read_own" on public.user_streaks for select to authenticated using (user_id=(select auth.uid()));
create policy "missions_read_active" on public.daily_missions for select to authenticated using (
  is_active
  and (active_from is null or active_from <= current_date)
  and (active_until is null or active_until >= current_date)
);
create policy "user_missions_read_own" on public.user_daily_missions for select to authenticated using (user_id=(select auth.uid()));
create policy "achievements_read_active" on public.achievement_definitions for select to authenticated using (is_active);
create policy "user_achievements_read_own" on public.user_achievements for select to authenticated using (user_id=(select auth.uid()));
create policy "unlock_events_read_own" on public.unlock_events for select to authenticated using (user_id=(select auth.uid()));
create policy "reward_ledger_read_own" on public.reward_ledger for select to authenticated using (user_id=(select auth.uid()));
create policy "procedural_assessments_read_own" on public.procedural_assessments for select to authenticated using (learner_id=(select auth.uid()));
create policy "procedural_assessments_assessor_read" on public.procedural_assessments for select to authenticated using (
  assessor_id=(select auth.uid()) and public.has_role('assessor')
);
create policy "procedural_assessments_assessor_insert" on public.procedural_assessments for insert to authenticated with check (
  assessor_id=(select auth.uid()) and public.has_role('assessor')
);
create policy "clinical_error_reports_insert_own" on public.clinical_error_reports for insert to authenticated with check (
  reporter_id=(select auth.uid()) and status='submitted' and resolved_by is null and resolved_at is null and resolution_notes is null
);
create policy "clinical_error_reports_read_own" on public.clinical_error_reports for select to authenticated using (reporter_id=(select auth.uid()));
create policy "clinical_error_reports_staff_read" on public.clinical_error_reports for select to authenticated using (
  public.has_role('clinical_reviewer') or public.has_role('administrator')
);

grant select on public.learning_sessions,public.question_attempts,public.attempt_responses,
  public.user_quest_progress,public.user_level_progress,public.topic_mastery,
  public.spaced_repetition_items,public.user_streaks,public.daily_missions,
  public.user_daily_missions,public.achievement_definitions,public.user_achievements,
  public.unlock_events,public.reward_ledger,public.procedural_assessments,
  public.clinical_error_reports to authenticated;
grant insert on public.clinical_error_reports to authenticated;
grant insert on public.procedural_assessments to authenticated;

commit;
