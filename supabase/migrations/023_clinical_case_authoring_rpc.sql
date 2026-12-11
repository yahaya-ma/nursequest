begin;

-- Create a complete clinical-case bundle without weakening the ordinary
-- lesson/question authoring contract. The case brief is context; each
-- decision point remains a separately scored question with a private key.
create or replace function public.create_clinical_case_bundle(
  p_quest_id uuid,
  p_case_slug text,
  p_case_sort_order integer,
  p_case_content_json jsonb,
  p_case_reference_ids uuid[],
  p_decision_points jsonb,
  p_evaluator_version text default 'format-evaluators-v1'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  case_item_id uuid;
  case_version_id uuid;
  decision jsonb;
  decision_item_id uuid;
  decision_version_id uuid;
  reference_ids uuid[];
  reference_count integer;
  case_title text;
  case_summary text;
  created_items jsonb := '[]'::jsonb;
  decision_count integer;
  decision_slug text;
  decision_sort integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;

  if p_quest_id is null
     or p_case_slug is null or p_case_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
     or p_case_sort_order is null or p_case_sort_order < 1
     or jsonb_typeof(p_case_content_json) is distinct from 'object'
     or jsonb_typeof(p_decision_points) is distinct from 'array'
     or jsonb_array_length(p_decision_points) < 1
     or jsonb_array_length(p_decision_points) > 10
     or coalesce(cardinality(p_case_reference_ids),0) < 1 then
    raise exception 'Clinical case bundle details are invalid';
  end if;

  if not exists (
    select 1
    from public.quests q
    join public.levels l on l.id=q.level_id
    where q.id=p_quest_id
      and q.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Clinical cases can only be added to a draft quest in a draft level';
  end if;

  case_title := p_case_content_json->>'title';
  case_summary := p_case_content_json->>'case_summary';
  if length(coalesce(case_title,'')) < 3
     or length(coalesce(case_summary,'')) < 20
     or length(coalesce(p_case_content_json->>'patient_context','')) < 5
     or length(coalesce(p_case_content_json->>'presenting_concern','')) < 5
     or jsonb_typeof(p_case_content_json->'assessment_findings') is distinct from 'array'
     or jsonb_array_length(p_case_content_json->'assessment_findings') < 1
     or length(coalesce(p_case_content_json->>'case_safety_note','')) < 10
     or octet_length(p_case_content_json::text) > 50000 then
    raise exception 'Clinical case brief is missing required structured fields';
  end if;

  select count(distinct cr.id) into reference_count
  from public.clinical_references cr
  where cr.id=any(p_case_reference_ids);
  if reference_count <> cardinality(p_case_reference_ids) then
    raise exception 'Clinical case references must exist and cannot be duplicated';
  end if;

  if exists (
    select 1 from public.content_items ci
    where ci.quest_id=p_quest_id
      and (ci.slug=p_case_slug or ci.sort_order=p_case_sort_order)
  ) then
    raise exception 'Clinical case slug or sort order already exists';
  end if;

  if exists (
    select records.value->>'slug'
    from jsonb_array_elements(p_decision_points) as records(value)
    group by records.value->>'slug'
    having count(*)>1
  ) or exists (
    select records.value->>'sort_order'
    from jsonb_array_elements(p_decision_points) as records(value)
    group by records.value->>'sort_order'
    having count(*)>1
  ) then
    raise exception 'Clinical case decision slugs and sort orders must be unique';
  end if;

  -- Validate every decision point before creating any rows.
  for decision in select value from jsonb_array_elements(p_decision_points) loop
    decision_slug := decision->>'slug';
    decision_sort := (decision->>'sort_order')::integer;

    if coalesce(decision->>'item_type','question') <> 'question'
       or decision_slug is null
       or decision_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or decision_slug = p_case_slug
       or decision_sort is null or decision_sort < 1
       or decision_sort = p_case_sort_order
       or jsonb_typeof(decision->'content_json') is distinct from 'object'
       or jsonb_typeof(decision->'answer_key') is distinct from 'object'
       or length(coalesce(decision->>'rationale','')) < 10
       or jsonb_typeof(decision->'reference_ids') is distinct from 'array'
       or jsonb_array_length(decision->'reference_ids') < 1 then
      raise exception 'A clinical case decision point has invalid fields or missing references';
    end if;

    if exists (
      select 1 from public.content_items ci
      where ci.quest_id=p_quest_id
        and (ci.slug=decision_slug or ci.sort_order=decision_sort)
    ) then
      raise exception 'Clinical case decision slug or sort order already exists';
    end if;

    select array_agg(value::uuid)
      into reference_ids
    from jsonb_array_elements_text(decision->'reference_ids') as refs(value);

    select count(distinct cr.id) into reference_count
    from public.clinical_references cr
    where cr.id=any(reference_ids);
    if reference_count <> cardinality(reference_ids) then
      raise exception 'Decision point % contains unknown or duplicate references',decision_slug;
    end if;
  end loop;

  insert into public.content_items(
    quest_id,item_type,slug,sort_order,is_required,created_by
  ) values (
    p_quest_id,'clinical_case',p_case_slug,p_case_sort_order,true,actor_id
  ) returning id into case_item_id;

  insert into public.content_versions(
    content_item_id,version_number,status,content_json,rationale,created_by
  ) values (
    case_item_id,1,'draft',p_case_content_json,
    'Clinical case brief; decision points are stored as separate question items.',actor_id
  ) returning id into case_version_id;

  insert into public.content_version_references(content_version_id,clinical_reference_id)
  select case_version_id,unnest(p_case_reference_ids);

  for decision in select value from jsonb_array_elements(p_decision_points) loop
    select array_agg(value::uuid)
      into reference_ids
    from jsonb_array_elements_text(decision->'reference_ids') as refs(value);

    decision_item_id := public.create_content_item(
      p_quest_id,
      decision->>'slug',
      'question',
      (decision->>'sort_order')::integer,
      coalesce((decision->>'is_required')::boolean,true)
    );

    decision_version_id := public.create_content_version(
      decision_item_id,
      decision->'content_json',
      decision->>'rationale',
      decision->'answer_key',
      coalesce(decision->'scoring_rules','{}'::jsonb),
      coalesce(nullif(p_evaluator_version,''),'format-evaluators-v1'),
      reference_ids
    );

    created_items := created_items || jsonb_build_array(jsonb_build_object(
      'slug',decision->>'slug',
      'content_item_id',decision_item_id,
      'content_version_id',decision_version_id,
      'sort_order',(decision->>'sort_order')::integer,
      'status','draft'
    ));
  end loop;

  decision_count := jsonb_array_length(created_items);
  return jsonb_build_object(
    'case_slug',p_case_slug,
    'case_content_item_id',case_item_id,
    'case_content_version_id',case_version_id,
    'case_status','draft',
    'decision_point_count',decision_count,
    'decision_points',created_items
  );
end;
$$;

revoke all on function public.create_clinical_case_bundle(uuid,text,integer,jsonb,uuid[],jsonb,text)
  from public,anon;
grant execute on function public.create_clinical_case_bundle(uuid,text,integer,jsonb,uuid[],jsonb,text)
  to authenticated;

commit;

       or decision_slug = p_case_slug
       or decision_sort is null or decision_sort < 1
       or decision_sort = p_case_sort_order
       or jsonb_typeof(decision->'content_json') is distinct from 'object'
       or jsonb_typeof(decision->'answer_key') is distinct from 'object'
       or length(coalesce(decision->>'rationale','')) < 10
       or jsonb_typeof(decision->'reference_ids') is distinct from 'array'
       or jsonb_array_length(decision->'reference_ids') < 1 then
      raise exception 'A clinical case decision point has invalid fields or missing references';
    end if;

    if exists (
      select 1 from public.content_items ci
      where ci.quest_id=p_quest_id
        and (ci.slug=decision_slug or ci.sort_order=decision_sort)
    ) then
      raise exception 'Clinical case decision slug or sort order already exists';
    end if;

    select array_agg(value::uuid)
      into reference_ids
    from jsonb_array_elements_text(decision->'reference_ids') as refs(value);

    select count(distinct cr.id) into reference_count
    from public.clinical_references cr
    where cr.id=any(reference_ids);
    if reference_count <> cardinality(reference_ids) then
      raise exception 'Decision point % contains unknown or duplicate references',decision_slug;
    end if;
  end loop;

  insert into public.content_items(
    quest_id,item_type,slug,sort_order,is_required,created_by
  ) values (
    p_quest_id,'clinical_case',p_case_slug,p_case_sort_order,true,actor_id
  ) returning id into case_item_id;

  insert into public.content_versions(
    content_item_id,version_number,status,content_json,rationale,created_by
  ) values (
    case_item_id,1,'draft',p_case_content_json,
    'Clinical case brief; decision points are stored as separate question items.',actor_id
  ) returning id into case_version_id;

  insert into public.content_version_references(content_version_id,clinical_reference_id)
  select case_version_id,unnest(p_case_reference_ids);

  for decision in select value from jsonb_array_elements(p_decision_points) loop
    select array_agg(value::uuid)
      into reference_ids
    from jsonb_array_elements_text(decision->'reference_ids') as refs(value);

    decision_item_id := public.create_content_item(
      p_quest_id,
      decision->>'slug',
      'question',
      (decision->>'sort_order')::integer,
      coalesce((decision->>'is_required')::boolean,true)
    );

    decision_version_id := public.create_content_version(
      decision_item_id,
      decision->'content_json',
      decision->>'rationale',
      decision->'answer_key',
      coalesce(decision->'scoring_rules','{}'::jsonb),
      coalesce(nullif(p_evaluator_version,''),'format-evaluators-v1'),
      reference_ids
    );

    created_items := created_items || jsonb_build_array(jsonb_build_object(
      'slug',decision->>'slug',
      'content_item_id',decision_item_id,
      'content_version_id',decision_version_id,
      'sort_order',(decision->>'sort_order')::integer,
      'status','draft'
    ));
  end loop;

  decision_count := jsonb_array_length(created_items);
  return jsonb_build_object(
    'case_slug',p_case_slug,
    'case_content_item_id',case_item_id,
    'case_content_version_id',case_version_id,
    'case_status','draft',
    'decision_point_count',decision_count,
    'decision_points',created_items
  );
end;
$$;

revoke all on function public.create_clinical_case_bundle(uuid,text,integer,jsonb,uuid[],jsonb,text)
  from public,anon;
grant execute on function public.create_clinical_case_bundle(uuid,text,integer,jsonb,uuid[],jsonb,text)
  to authenticated;

commit;
