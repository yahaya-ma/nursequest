begin;

-- Bulk question imports must preserve the references that support each individual question.
-- Keep the original 019 RPC for compatibility; new workbench imports use this v2 contract.
create or replace function public.create_content_question_bundle_v2(
  p_quest_id uuid,
  p_questions jsonb,
  p_evaluator_version text default 'format-evaluators-v1'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  question_record jsonb;
  item_id uuid;
  version_id uuid;
  results jsonb := '[]'::jsonb;
  reference_ids uuid[];
  reference_count integer;
  slug_value text;
  sort_value integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;

  if p_quest_id is null or jsonb_typeof(p_questions)<>'array'
     or jsonb_array_length(p_questions)<1 or jsonb_array_length(p_questions)>30 then
    raise exception 'Provide between 1 and 30 question records';
  end if;

  if not exists(
    select 1 from public.quests quest
    join public.levels l on l.id=quest.level_id
    where quest.id=p_quest_id and quest.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Questions can only be added to a draft quest in a draft level';
  end if;

  if exists(
    select 1
    from jsonb_array_elements(p_questions) as records(value)
    group by records.value->>'slug'
    having count(*)>1
  ) or exists(
    select 1
    from jsonb_array_elements(p_questions) as records(value)
    group by records.value->>'sort_order'
    having count(*)>1
  ) then
    raise exception 'Question bundle contains duplicate slugs or sort orders';
  end if;

  -- Validate every record and its own reference set before creating anything.
  for question_record in select value from jsonb_array_elements(p_questions) loop
    slug_value:=question_record->>'slug';
    sort_value:=(question_record->>'sort_order')::integer;

    if coalesce(question_record->>'item_type','question')<>'question'
       or slug_value is null or slug_value !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or sort_value is null or sort_value<1
       or jsonb_typeof(question_record->'content_json')<>'object'
       or jsonb_typeof(question_record->'answer_key')<>'object'
       or length(coalesce(question_record->>'rationale',''))<10
       or jsonb_typeof(question_record->'reference_ids') is distinct from 'array'
       or coalesce(jsonb_array_length(question_record->'reference_ids'),0)<1 then
      raise exception 'A question record has invalid fields or no question-specific references';
    end if;

    select array_agg(value::uuid)
      into reference_ids
    from jsonb_array_elements_text(question_record->'reference_ids') as refs(value);

    select count(distinct id) into reference_count
    from public.clinical_references
    where id=any(reference_ids);

    if reference_count<>cardinality(reference_ids) then
      raise exception 'Question % contains unknown or duplicate clinical reference IDs',slug_value;
    end if;

    if exists(
      select 1 from public.content_items ci
      where ci.quest_id=p_quest_id
        and (ci.slug=slug_value or ci.sort_order=sort_value)
    ) then
      raise exception 'Duplicate question slug or sort order: % (sort order %)',slug_value,sort_value;
    end if;
  end loop;

  -- The transaction rolls back the whole bundle if any version creation fails.
  for question_record in select value from jsonb_array_elements(p_questions) loop
    select array_agg(value::uuid)
      into reference_ids
    from jsonb_array_elements_text(question_record->'reference_ids') as refs(value);

    item_id:=public.create_content_item(
      p_quest_id,
      question_record->>'slug',
      'question',
      (question_record->>'sort_order')::integer,
      coalesce((question_record->>'is_required')::boolean,true)
    );

    version_id:=public.create_content_version(
      item_id,
      question_record->'content_json',
      question_record->>'rationale',
      question_record->'answer_key',
      coalesce(question_record->'scoring_rules','{}'::jsonb),
      coalesce(nullif(p_evaluator_version,''),'format-evaluators-v1'),
      reference_ids
    );

    results:=results||jsonb_build_array(jsonb_build_object(
      'slug',question_record->>'slug',
      'content_item_id',item_id,
      'content_version_id',version_id,
      'sort_order',(question_record->>'sort_order')::integer,
      'status','draft'
    ));
  end loop;

  return jsonb_build_object('created_count',jsonb_array_length(results),'items',results);
end;
$$;

revoke all on function public.create_content_question_bundle_v2(uuid,jsonb,text) from public,anon;
grant execute on function public.create_content_question_bundle_v2(uuid,jsonb,text) to authenticated;

commit;
