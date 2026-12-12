begin;

-- Resolve package-local reference keys to database IDs without exposing a
-- multi-RPC client workflow. Called only inside the atomic import RPCs below.
create or replace function public.resolve_foundations_reference_ids(p_keys jsonb,p_mapped jsonb)
returns jsonb
language plpgsql
immutable
set search_path = ''
as $$
declare
  result jsonb;
  expected_count integer;
begin
  if jsonb_typeof(p_keys) is distinct from 'array' or jsonb_array_length(p_keys)<1
     or jsonb_typeof(p_mapped) is distinct from 'array' then
    raise exception 'Reference keys and resolved reference map must be non-empty arrays';
  end if;
  if exists (
    select 1 from jsonb_array_elements_text(p_keys) keys(value)
    group by keys.value having count(*)>1
  ) then
    raise exception 'Duplicate reference keys are not allowed';
  end if;
  select count(*) into expected_count from jsonb_array_elements(p_keys);
  select jsonb_agg(to_jsonb((mapped.value->>'clinical_reference_id')::uuid) order by keys.ordinality)
    into result
  from jsonb_array_elements_text(p_keys) with ordinality keys(value,ordinality)
  left join jsonb_array_elements(p_mapped) mapped(value)
    on mapped.value->>'key'=keys.value;
  if jsonb_array_length(coalesce(result,'[]'::jsonb))<>expected_count
     or exists (
       select 1 from jsonb_array_elements_text(p_keys) keys(value)
       where not exists (
         select 1 from jsonb_array_elements(p_mapped) mapped(value)
         where mapped.value->>'key'=keys.value
           and nullif(mapped.value->>'clinical_reference_id','') is not null
       )
     ) then
    raise exception 'One or more package reference keys could not be resolved';
  end if;
  return result;
end;
$$;
revoke all on function public.resolve_foundations_reference_ids(jsonb,jsonb) from public,anon,authenticated;

create or replace function public.import_foundations_lesson_package(
  p_region_slug text,p_level_slug text,p_references jsonb,p_lesson jsonb
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor_id uuid:=(select auth.uid());
  mapping jsonb; target record; mapped_refs jsonb; lesson_record jsonb;
  result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then raise exception 'Content editor role required'; end if;
  mapping:=public.ensure_foundations_quest_map();
  select (entry->>'quest_id')::uuid quest_id
    into target
  from jsonb_array_elements(mapping->'quests') entry
  where entry->>'region_slug'=p_region_slug and entry->>'package_level_slug'=p_level_slug;
  if target.quest_id is null then raise exception 'Package does not resolve to exactly one mapped draft quest'; end if;
  mapped_refs:=public.upsert_foundations_clinical_references(p_references);
  lesson_record:=p_lesson||jsonb_build_object(
    'reference_ids',public.resolve_foundations_reference_ids(p_lesson->'reference_keys',mapped_refs->'references')
  );
  result:=public.create_content_lesson_bundle(target.quest_id,jsonb_build_array(lesson_record));
  return result||jsonb_build_object('quest_id',target.quest_id,'references_resolved',jsonb_array_length(mapped_refs->'references'));
end;
$$;

create or replace function public.import_foundations_assessment_package(
  p_region_slug text,p_level_slug text,p_references jsonb,p_lesson jsonb,p_questions jsonb
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor_id uuid:=(select auth.uid());
  mapping jsonb; target record; mapped_refs jsonb; lesson_record jsonb; question_records jsonb; q jsonb;
  result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then raise exception 'Content editor role required'; end if;
  mapping:=public.ensure_foundations_quest_map();
  select (entry->>'quest_id')::uuid quest_id
    into target
  from jsonb_array_elements(mapping->'quests') entry
  where entry->>'region_slug'=p_region_slug and entry->>'package_level_slug'=p_level_slug;
  if target.quest_id is null then raise exception 'Package does not resolve to exactly one mapped draft quest'; end if;
  mapped_refs:=public.upsert_foundations_clinical_references(p_references);
  lesson_record:=p_lesson||jsonb_build_object(
    'reference_ids',public.resolve_foundations_reference_ids(p_lesson->'reference_keys',mapped_refs->'references')
  );
  question_records:='[]'::jsonb;
  for q in select value from jsonb_array_elements(p_questions) loop
    question_records:=question_records||jsonb_build_array(q||jsonb_build_object(
      'reference_ids',public.resolve_foundations_reference_ids(q->'reference_keys',mapped_refs->'references')
    ));
  end loop;
  result:=public.create_foundations_assessment_bundle(target.quest_id,lesson_record,question_records);
  return result||jsonb_build_object('quest_id',target.quest_id,'references_resolved',jsonb_array_length(mapped_refs->'references'));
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
  mapping jsonb; target record; mapped_refs jsonb; case_refs jsonb; decisions jsonb:='[]'::jsonb;
  d jsonb; result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then raise exception 'Content editor role required'; end if;
  mapping:=public.ensure_foundations_quest_map();
  select (entry->>'quest_id')::uuid quest_id
    into target
  from jsonb_array_elements(mapping->'quests') entry
  where entry->>'region_slug'=p_region_slug and entry->>'level_slug'=p_level_slug;
  if target.quest_id is null then raise exception 'Clinical case does not resolve to exactly one mapped draft quest'; end if;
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
  return result||jsonb_build_object('quest_id',target.quest_id,'references_resolved',jsonb_array_length(mapped_refs->'references'));
end;
$$;

create or replace function public.import_foundations_boss_battle_package(
  p_region_slug text,p_level_slug text,p_references jsonb,p_boss jsonb,p_lesson jsonb,p_questions jsonb
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor_id uuid:=(select auth.uid());
  mapping jsonb; target record; mapped_refs jsonb; lesson_record jsonb; questions jsonb:='[]'::jsonb;
  q jsonb; result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then raise exception 'Content editor role required'; end if;
  mapping:=public.ensure_foundations_quest_map();
  select (entry->>'level_id')::uuid level_id
    into target
  from jsonb_array_elements(mapping->'quests') entry
  where entry->>'region_slug'=p_region_slug and entry->>'level_slug'=p_level_slug;
  if target.level_id is null then raise exception 'Boss battle does not resolve to exactly one mapped draft level'; end if;
  mapped_refs:=public.upsert_foundations_clinical_references(p_references);
  lesson_record:=p_lesson||jsonb_build_object(
    'reference_ids',public.resolve_foundations_reference_ids(p_lesson->'reference_keys',mapped_refs->'references')
  );
  for q in select value from jsonb_array_elements(p_questions) loop
    questions:=questions||jsonb_build_array(q||jsonb_build_object(
      'reference_ids',public.resolve_foundations_reference_ids(q->'reference_keys',mapped_refs->'references')
    ));
  end loop;
  result:=public.create_foundations_boss_battle_bundle(target.level_id,p_boss,lesson_record,questions);
  return result||jsonb_build_object('references_resolved',jsonb_array_length(mapped_refs->'references'));
end;
$$;

revoke all on function public.import_foundations_lesson_package(text,text,jsonb,jsonb) from public,anon;
revoke all on function public.import_foundations_assessment_package(text,text,jsonb,jsonb,jsonb) from public,anon;
revoke all on function public.import_foundations_clinical_case_package(text,text,jsonb,text,integer,jsonb,jsonb,jsonb,text) from public,anon;
revoke all on function public.import_foundations_boss_battle_package(text,text,jsonb,jsonb,jsonb,jsonb) from public,anon;
grant execute on function public.import_foundations_lesson_package(text,text,jsonb,jsonb) to authenticated;
grant execute on function public.import_foundations_assessment_package(text,text,jsonb,jsonb,jsonb) to authenticated;
grant execute on function public.import_foundations_clinical_case_package(text,text,jsonb,text,integer,jsonb,jsonb,jsonb,text) to authenticated;
grant execute on function public.import_foundations_boss_battle_package(text,text,jsonb,jsonb,jsonb,jsonb) to authenticated;

commit;
