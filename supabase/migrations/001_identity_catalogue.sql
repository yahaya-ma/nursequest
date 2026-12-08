begin;

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  pathway text check (pathway in ('nursing_student','intern_nurse','newly_qualified_nurse','experienced_nurse')),
  avatar_key text,
  onboarding_completed_at timestamptz,
  timezone text not null default 'Africa/Lagos',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('content_editor','clinical_reviewer','publisher','assessor','administrator')),
  granted_by uuid references auth.users(id) on delete set null,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  check (revoked_at is null or revoked_at >= granted_at)
);
create index user_roles_user_active_idx on public.user_roles(user_id, role) where revoked_at is null;

create or replace function public.has_role(required_role text)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles r
    where r.user_id = (select auth.uid())
      and r.role = required_role
      and r.revoked_at is null
  );
$$;
revoke all on function public.has_role(text) from public;
grant execute on function public.has_role(text) to authenticated;

create table public.pathways (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug in ('nursing_student','intern_nurse','newly_qualified_nurse','experienced_nurse')),
  title text not null,
  description text not null default '',
  sort_order integer not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.worlds (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  sort_order integer not null unique,
  publication_status text not null default 'draft' check (publication_status in ('draft','published','retired')),
  created_at timestamptz not null default now()
);
create table public.regions (
  id uuid primary key default gen_random_uuid(),
  world_id uuid not null references public.worlds(id) on delete restrict,
  slug text not null,
  title text not null,
  description text not null default '',
  sort_order integer not null,
  publication_status text not null default 'draft' check (publication_status in ('draft','published','retired')),
  unique(world_id, slug),
  unique(world_id, sort_order)
);
create table public.levels (
  id uuid primary key default gen_random_uuid(),
  region_id uuid not null references public.regions(id) on delete restrict,
  slug text not null,
  title text not null,
  description text not null default '',
  sort_order integer not null,
  difficulty smallint not null default 1 check (difficulty between 1 and 5),
  unlock_requirements jsonb not null default '{}'::jsonb,
  publication_status text not null default 'draft' check (publication_status in ('draft','published','retired')),
  unique(region_id, slug),
  unique(region_id, sort_order)
);
create table public.quests (
  id uuid primary key default gen_random_uuid(),
  level_id uuid not null references public.levels(id) on delete restrict,
  slug text not null,
  title text not null,
  description text not null default '',
  quest_type text not null default 'lesson' check (quest_type in ('lesson','practice','case','boss_battle','review')),
  sort_order integer not null,
  completion_requirements jsonb not null default '{}'::jsonb,
  publication_status text not null default 'draft' check (publication_status in ('draft','published','retired')),
  unique(level_id, slug),
  unique(level_id, sort_order)
);
create table public.learning_topics (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  parent_topic_id uuid references public.learning_topics(id) on delete restrict,
  created_at timestamptz not null default now()
);
create table public.quest_topics (
  quest_id uuid not null references public.quests(id) on delete cascade,
  topic_id uuid not null references public.learning_topics(id) on delete restrict,
  primary key (quest_id, topic_id)
);

insert into public.pathways(slug,title,description,sort_order) values
('nursing_student','Nursing Students','Build and strengthen foundational nursing knowledge.',1),
('intern_nurse','Intern Nurses','Connect foundational knowledge with supervised clinical practice.',2),
('newly_qualified_nurse','Newly Qualified Nurses','Strengthen safe transition into professional practice.',3),
('experienced_nurse','Experienced Nurses','Refresh knowledge and deepen clinical reasoning.',4);

insert into public.worlds(slug,title,sort_order) values
('foundations-realm','The Foundations Realm',1),
('clinical-skills-realm','The Clinical Skills Realm',2),
('pharmacology-kingdom','The Pharmacology Kingdom',3),
('medical-surgical-territory','The Medical-Surgical Territory',4),
('maternal-child-realm','The Maternal & Child Realm',5),
('emergency-arena','The Emergency Arena',6),
('professional-practice-world','The Professional Practice World',7),
('mastery-realm','The Mastery Realm',8);

insert into public.regions(world_id,slug,title,sort_order)
select id, v.slug, v.title, v.sort_order
from public.worlds w
cross join (values
 ('vital-signs-patient-assessment','Vital Signs and Patient Assessment',1),
 ('infection-prevention-control','Infection Prevention and Control',2),
 ('basic-nursing-procedures','Basic Nursing Procedures',3),
 ('medication-safety-fundamentals','Medication Safety Fundamentals',4)
) as v(slug,title,sort_order)
where w.slug='foundations-realm';

create trigger profiles_set_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.pathways enable row level security;
alter table public.worlds enable row level security;
alter table public.regions enable row level security;
alter table public.levels enable row level security;
alter table public.quests enable row level security;
alter table public.learning_topics enable row level security;
alter table public.quest_topics enable row level security;

create policy "profiles_select_own" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "profiles_update_own" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "pathways_read_active" on public.pathways for select to authenticated using (is_active);
create policy "worlds_read_published" on public.worlds for select to authenticated using (publication_status = 'published');
create policy "regions_read_published" on public.regions for select to authenticated using (
  publication_status = 'published' and exists (
    select 1 from public.worlds w where w.id = world_id and w.publication_status = 'published'
  )
);
create policy "levels_read_published" on public.levels for select to authenticated using (
  publication_status = 'published' and exists (
    select 1 from public.regions r join public.worlds w on w.id = r.world_id
    where r.id = region_id and r.publication_status = 'published' and w.publication_status = 'published'
  )
);
create policy "quests_read_published" on public.quests for select to authenticated using (
  publication_status = 'published' and exists (
    select 1 from public.levels l join public.regions r on r.id=l.region_id join public.worlds w on w.id=r.world_id
    where l.id = level_id and l.publication_status='published' and r.publication_status='published' and w.publication_status='published'
  )
);
create policy "topics_read_authenticated" on public.learning_topics for select to authenticated using (true);
create policy "quest_topics_read_authenticated" on public.quest_topics for select to authenticated using (
  exists (select 1 from public.quests q where q.id=quest_id and q.publication_status='published')
);

grant select on public.pathways, public.worlds, public.regions, public.levels, public.quests, public.learning_topics, public.quest_topics to authenticated;
grant select, insert, update on public.profiles to authenticated;
revoke all on public.user_roles from anon, authenticated;
commit;
