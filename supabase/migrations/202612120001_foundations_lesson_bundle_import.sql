begin;

-- Atomic bulk lesson import. Every lesson and its references are validated before
-- any row is created. This RPC never submits, reviews, or publishes content.
create or replace function public.create_content_lesson_bundle(
  p_quest_id uuid,
  p_lessons jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  lesson_record jsonb;
  reference_ids uuid[];
  reference_count integer;
  lesson_slug text;
  lesson_sort integer;
  item_id uuid;
  version_id uuid;
  results jsonb := '[]'::jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;

  if p_quest_id is null or jsonb_typeof(p_lessons) is distinct from 'array'
     or jsonb_array_length(p_lessons) < 1 or jsonb_array_length(p_lessons) > 30 then
    raise exception 'Provide between 1 and 30 lesson records';
  end if;

  if not exists (
    select 1 from public.quests q
    join public.levels l on l.id=q.level_id
    where q.id=p_quest_id and q.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Lessons can only be added to a draft quest in a draft level';
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_lessons) records(value)
    group by records.value->>'slug' having count(*) > 1
  ) or exists (
    select 1 from jsonb_array_elements(p_lessons) records(value)
    group by records.value->>'sort_order' having count(*) > 1
  ) then
    raise exception 'Lesson bundle contains duplicate slugs or sort orders';
  end if;

  -- Validate the entire bundle before writing any item/version.
  for lesson_record in select value from jsonb_array_elements(p_lessons) loop
    lesson_slug := lesson_record->>'slug';
    lesson_sort := (lesson_record->>'sort_order')::integer;

    if coalesce(lesson_record->>'item_type','lesson') <> 'lesson'
       or lesson_slug is null
       or lesson_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or lesson_sort is null or lesson_sort < 1
       or jsonb_typeof(lesson_record->'content_json') is distinct from 'object'
       or length(coalesce(lesson_record->>'rationale','')) < 10
       or jsonb_typeof(lesson_record->'reference_ids') is distinct from 'array'
       or jsonb_array_length(lesson_record->'reference_ids') < 1 then
      raise exception 'A lesson record has invalid fields or missing references';
    end if;

    if not (
      (jsonb_typeof(lesson_record->'content_json'->'title')='string'
       and length(lesson_record->'content_json'->>'title') > 2)
      or (jsonb_typeof(lesson_record->'content_json'->'heading')='string'
       and length(lesson_record->'content_json'->>'heading') > 2)
    ) then
      raise exception 'Lesson content requires a title or heading';
    end if;

    if not (
      (jsonb_typeof(lesson_record->'content_json'->'body')='string'
       and length(lesson_record->'content_json'->>'body') > 0)
      or (jsonb_typeof(lesson_record->'content_json'->'sections')='array'
       and jsonb_array_length(lesson_record->'content_json'->'sections') > 0)
    ) then
      raise exception 'Lesson content requires body text or structured sections';
    end if;

    if octet_length((lesson_record->'content_json')::text) > 50000 then
      raise exception 'Lesson content exceeds the 50 KB limit';
    end if;

    select array_agg(value::uuid)
      into reference_ids
      from jsonb_array_elements_text(lesson_record->'reference_ids') refs(value);

    select count(distinct cr.id) into reference_count
      from public.clinical_references cr where cr.id=any(reference_ids);

    if reference_count <> cardinality(reference_ids) then
      raise exception 'Lesson % contains unknown or duplicate clinical references', lesson_slug;
    end if;

    if exists (
      select 1 from public.content_items ci
      where ci.quest_id=p_quest_id
        and (ci.slug=lesson_slug or ci.sort_order=lesson_sort)
    ) then
      raise exception 'Lesson slug or sort order already exists: %', lesson_slug;
    end if;
  end loop;

  for lesson_record in select value from jsonb_array_elements(p_lessons) loop
    select array_agg(value::uuid)
      into reference_ids
      from jsonb_array_elements_text(lesson_record->'reference_ids') refs(value);

    item_id := public.create_content_item(
      p_quest_id, lesson_record->>'slug', 'lesson',
      (lesson_record->>'sort_order')::integer,
      coalesce((lesson_record->>'is_required')::boolean,true)
    );

    version_id := public.create_content_version(
      item_id, lesson_record->'content_json',
      lesson_record->>'rationale', null, '{}'::jsonb, null, reference_ids
    );

    results := results || jsonb_build_array(jsonb_build_object(
      'slug',lesson_record->>'slug',
      'content_item_id',item_id,
      'content_version_id',version_id,
      'sort_order',(lesson_record->>'sort_order')::integer,
      'status','draft'
    ));
  end loop;

  return jsonb_build_object(
    'created_count',jsonb_array_length(results),
    'items',results,
    'status','draft'
  );
end;
$$;

revoke all on function public.create_content_lesson_bundle(uuid,jsonb) from public,anon;
grant execute on function public.create_content_lesson_bundle(uuid,jsonb) to authenticated;

commit;
