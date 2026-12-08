begin;

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  quest_id uuid not null references public.quests(id) on delete restrict,
  item_type text not null check (item_type in ('lesson','question','clinical_case')),
  slug text not null,
  sort_order integer not null,
  is_required boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique(quest_id, slug),
  unique(quest_id, sort_order)
);

create table public.content_versions (
  id uuid primary key default gen_random_uuid(),
  content_item_id uuid not null references public.content_items(id) on delete restrict,
  version_number integer not null check (version_number > 0),
  status text not null default 'draft' check (status in ('draft','in_review','reviewed','published','retired')),
  content_json jsonb not null,
  rationale text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  published_at timestamptz,
  supersedes_version_id uuid references public.content_versions(id) on delete restrict,
  unique(content_item_id, version_number),
  check (status <> 'published' or published_at is not null)
);
create index content_versions_item_status_idx on public.content_versions(content_item_id,status);

create table public.content_review_decisions (
  id uuid primary key default gen_random_uuid(),
  content_version_id uuid not null references public.content_versions(id) on delete restrict,
  reviewer_id uuid not null references auth.users(id) on delete restrict,
  decision text not null check (decision in ('approved','changes_requested','rejected')),
  review_notes text not null default '',
  reviewed_at timestamptz not null default now(),
  unique(content_version_id, reviewer_id, reviewed_at)
);
create index content_review_version_idx on public.content_review_decisions(content_version_id, reviewed_at desc);

create table public.clinical_references (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuing_organization text not null,
  jurisdiction text not null,
  source_url text not null,
  publication_date date,
  updated_date date,
  accessed_at date not null default current_date,
  notes text not null default '',
  created_at timestamptz not null default now()
);
create table public.content_version_references (
  content_version_id uuid not null references public.content_versions(id) on delete restrict,
  clinical_reference_id uuid not null references public.clinical_references(id) on delete restrict,
  primary key(content_version_id, clinical_reference_id)
);

create table public.question_answer_keys (
  content_version_id uuid primary key references public.content_versions(id) on delete restrict,
  answer_key jsonb not null,
  scoring_rules jsonb not null default '{}'::jsonb,
  evaluator_version text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.prevent_published_content_mutation()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if tg_op = 'DELETE' and old.status in ('published','retired') then
    raise exception 'Published clinical content cannot be deleted';
  end if;
  if tg_op = 'UPDATE' and old.status in ('published','retired') then
    if new.id is distinct from old.id
       or new.content_item_id is distinct from old.content_item_id
       or new.version_number is distinct from old.version_number
       or new.content_json is distinct from old.content_json
       or new.rationale is distinct from old.rationale
       or new.created_by is distinct from old.created_by
       or new.created_at is distinct from old.created_at
       or new.published_at is distinct from old.published_at
       or new.supersedes_version_id is distinct from old.supersedes_version_id
       or new.status not in ('retired') then
      raise exception 'Published clinical content is immutable; create a new version';
    end if;
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;
create trigger content_versions_immutable before update or delete on public.content_versions
for each row execute function public.prevent_published_content_mutation();

create or replace function public.prevent_review_decision_mutation()
returns trigger language plpgsql set search_path = ''
as $$
begin
  raise exception 'Clinical review decisions are append-only';
end;
$$;
create trigger review_decisions_append_only before update or delete on public.content_review_decisions
for each row execute function public.prevent_review_decision_mutation();

create or replace function public.is_published_learning_item(item_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.content_items ci
    join public.content_versions cv on cv.content_item_id = ci.id
    join public.quests q on q.id = ci.quest_id
    join public.levels l on l.id = q.level_id
    join public.regions r on r.id = l.region_id
    join public.worlds w on w.id = r.world_id
    where ci.id = item_id
      and cv.status = 'published'
      and q.publication_status = 'published'
      and l.publication_status = 'published'
      and r.publication_status = 'published'
      and w.publication_status = 'published'
  );
$$;
revoke all on function public.is_published_learning_item(uuid) from public;
grant execute on function public.is_published_learning_item(uuid) to authenticated;

alter table public.content_items enable row level security;
alter table public.content_versions enable row level security;
alter table public.content_review_decisions enable row level security;
alter table public.clinical_references enable row level security;
alter table public.content_version_references enable row level security;
alter table public.question_answer_keys enable row level security;

create policy "content_items_read_published" on public.content_items
for select to authenticated using (public.is_published_learning_item(id));
create policy "content_items_staff_read" on public.content_items
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
create policy "content_versions_read_published" on public.content_versions
for select to authenticated using (
  status = 'published' and public.is_published_learning_item(content_item_id)
);
create policy "content_versions_staff_read" on public.content_versions
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
create policy "review_decisions_reviewer_read" on public.content_review_decisions
for select to authenticated using (
  public.has_role('clinical_reviewer') or public.has_role('publisher') or public.has_role('administrator')
);
create policy "clinical_references_read_published" on public.clinical_references
for select to authenticated using (
  exists (
    select 1 from public.content_version_references cvr
    join public.content_versions cv on cv.id=cvr.content_version_id
    where cvr.clinical_reference_id=id and cv.status='published'
  )
);
create policy "clinical_references_staff_read" on public.clinical_references
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
create policy "content_version_references_read_published" on public.content_version_references
for select to authenticated using (
  exists (select 1 from public.content_versions cv where cv.id=content_version_id and cv.status='published')
);
-- Deliberately revoke all direct client access to protected authorization and answer-key data.
revoke all on public.user_roles from anon, authenticated;
revoke all on public.question_answer_keys from anon, authenticated;

grant select on public.content_items, public.content_versions, public.content_review_decisions,
  public.clinical_references, public.content_version_references to authenticated;
-- Do not grant any table privileges on question_answer_keys to authenticated users.

commit;
