begin;

-- Private receipts are inaccessible to client roles. The only read/write path
-- is through the SECURITY DEFINER package import RPCs below.
create table if not exists public.foundation_import_receipts (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null references auth.users(id) on delete restrict,
  import_kind text not null check (import_kind in ('lesson','clinical_case')),
  payload_hash text not null check (payload_hash ~ '^[0-9a-f]{32}$'),
  payload jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now(),
  unique(actor_id,import_kind,payload_hash)
);
alter table public.foundation_import_receipts enable row level security;
revoke all on public.foundation_import_receipts from public,anon,authenticated;
comment on table public.foundation_import_receipts is
  'Private idempotency receipts for exact-payload Foundations lesson and clinical-case imports. Client roles have no direct access.';

create or replace function public.import_foundations_lesson_package(
  p_region_slug text,p_level_slug text,p_references jsonb,p_lesson jsonb
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor_id uuid:=(select auth.uid());
  payload jsonb;
  payload_hash text;
  receipt public.foundation_import_receipts%rowtype;
  mapping jsonb; target record; mapped_refs jsonb; lesson_record jsonb;
  result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  payload:=jsonb_build_object(
    'region_slug',p_region_slug,'level_slug',p_level_slug,
    'references',p_references,'lesson',p_lesson
  );
  payload_hash:=md5(payload::text);
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(actor_id::text||':lesson:'||payload_hash,0)
  );
  select * into receipt from public.foundation_import_receipts
  where actor_id=import_foundations_lesson_package.actor_id
    and import_kind='lesson' and foundation_import_receipts.payload_hash=import_foundations_lesson_package.payload_hash;
  if found then
    if receipt.payload is distinct from payload then
      raise exception 'Import receipt hash collision; manual reconciliation required';
    end if;
    return receipt.result||jsonb_build_object('replayed',true,'receipt_id',receipt.id);
  end if;

  mapping:=public.ensure_foundations_quest_map();
  select (entry->>'quest_id')::uuid quest_id into target
  from jsonb_array_elements(mapping->'quests') entry
  where entry->>'region_slug'=p_region_slug and entry->>'package_level_slug'=p_level_slug;
  if target.quest_id is null then
    raise exception 'Package does not resolve to exactly one mapped draft quest';
  end if;
  mapped_refs:=public.upsert_foundations_clinical_references(p_references);
  lesson_record:=p_lesson||jsonb_build_object(
    'reference_ids',public.resolve_foundations_reference_ids(p_lesson->'reference_keys',mapped_refs->'references')
  );
  result:=public.create_content_lesson_bundle(target.quest_id,jsonb_build_array(lesson_record));
  result:=result||jsonb_build_object(
    'quest_id',target.quest_id,
    'references_resolved',jsonb_array_length(mapped_refs->'references'),
    'replayed',false
  );
  insert into public.foundation_import_receipts(actor_id,import_kind,payload_hash,payload,result)
  values(actor_id,'lesson',payload_hash,payload,result)
  returning id into receipt.id;
  return result||jsonb_build_object('receipt_id',receipt.id);
end;
$$;

create or replace function public.import_foundations_clinical_case_package(
  p_region_slug text,p_level_slug text,p_references jsonb,p_case_slug text,
  p_case_sort_order integer,p_case_content_json jsonb,p_case_reference_keys jsonb,
  p_decision_points jsonb,p_evaluator_version text default 'format-evaluators-v1'
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor_id uuid:=(select auth.uid());
  payload jsonb;
  payload_hash text;
  receipt public.foundation_import_receipts%rowtype;
  mapping jsonb; target record; mapped_refs jsonb; case_refs jsonb; decisions jsonb:='[]'::jsonb;
  d jsonb; result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  payload:=jsonb_build_object(
    'region_slug',p_region_slug,'level_slug',p_level_slug,'references',p_references,
    'case_slug',p_case_slug,'case_sort_order',p_case_sort_order,
    'case_content_json',p_case_content_json,'case_reference_keys',p_case_reference_keys,
    'decision_points',p_decision_points,'evaluator_version',p_evaluator_version
  );
  payload_hash:=md5(payload::text);
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(actor_id::text||':clinical_case:'||payload_hash,0)
  );
  select * into receipt from public.foundation_import_receipts
  where actor_id=import_foundations_clinical_case_package.actor_id
    and import_kind='clinical_case'
    and foundation_import_receipts.payload_hash=import_foundations_clinical_case_package.payload_hash;
  if found then
    if receipt.payload is distinct from payload then
      raise exception 'Import receipt hash collision; manual reconciliation required';
    end if;
    return receipt.result||jsonb_build_object('replayed',true,'receipt_id',receipt.id);
  end if;

  mapping:=public.ensure_foundations_quest_map();
  select (entry->>'quest_id')::uuid quest_id into target
  from jsonb_array_elements(mapping->'quests') entry
  where entry->>'region_slug'=p_region_slug and entry->>'level_slug'=p_level_slug;
  if target.quest_id is null then
    raise exception 'Clinical case does not resolve to exactly one mapped draft quest';
  end if;
  mapped_refs:=public.upsert_foundations_clinical_references(p_references);
  case_refs:=public.resolve_foundations_reference_ids(p_case_reference_keys,mapped_refs->'references');
  for d in select value from jsonb_array_elements(p_decision_points) loop
    decisions:=decisions||jsonb_build_array(d||jsonb_build_object(
      'reference_ids',public.resolve_foundations_reference_ids(d->'reference_keys',mapped_refs->'references')
    ));
  end loop;
  result:=public.create_clinical_case_bundle(
    target.quest_id,p_case_slug,p_case_sort_order,p_case_content_json,
    array(select jsonb_array_elements_text(case_refs)::uuid),decisions,p_evaluator_version
  );
  result:=result||jsonb_build_object(
    'quest_id',target.quest_id,
    'references_resolved',jsonb_array_length(mapped_refs->'references'),
    'replayed',false
  );
  insert into public.foundation_import_receipts(actor_id,import_kind,payload_hash,payload,result)
  values(actor_id,'clinical_case',payload_hash,payload,result)
  returning id into receipt.id;
  return result||jsonb_build_object('receipt_id',receipt.id);
end;
$$;

revoke all on function public.import_foundations_lesson_package(text,text,jsonb,jsonb) from public,anon;
revoke all on function public.import_foundations_clinical_case_package(text,text,jsonb,text,integer,jsonb,jsonb,jsonb,text) from public,anon;
grant execute on function public.import_foundations_lesson_package(text,text,jsonb,jsonb) to authenticated;
grant execute on function public.import_foundations_clinical_case_package(text,text,jsonb,text,integer,jsonb,jsonb,jsonb,text) to authenticated;

commit;
