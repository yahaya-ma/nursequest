begin;

-- Import one complete level package atomically while safely reusing pre-existing
-- lesson/question items (notably the Level 1 lesson and its unversioned MCQ).
-- Re-imports are idempotent only when existing content, keys, scoring and
-- required references exactly match the package/overlay.
create or replace function public.create_foundations_assessment_bundle(
  p_quest_id uuid,
  p_lesson jsonb,
  p_questions jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  lesson_slug text;
  lesson_sort integer;
  lesson_item_id uuid;
  lesson_version_id uuid;
  lesson_version_content jsonb;
  lesson_match_count integer;
  lesson_created_count integer := 0;
  lesson_reused_count integer := 0;
  question jsonb;
  question_slug text;
  question_sort integer;
  item_match_count integer;
  existing_item_id uuid;
  existing_item_type text;
  existing_item_slug text;
  existing_item_sort integer;
  existing_version_id uuid;
  existing_content_json jsonb;
  existing_answer_key jsonb;
  existing_scoring_rules jsonb;
  existing_evaluator_version text;
  reference_ids uuid[];
  reference_count integer;
  new_questions jsonb := '[]'::jsonb;
  pending_existing_versions jsonb := '[]'::jsonb;
  question_result jsonb := '{}'::jsonb;
  lesson_result jsonb := '{}'::jsonb;
  question_created_count integer := 0;
  question_reused_count integer := 0;
  question_already_complete_count integer := 0;
  question_version_created_count integer := 0;
  pending_record jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;

  if p_quest_id is null
     or jsonb_typeof(p_lesson) is distinct from 'object'
     or jsonb_typeof(p_questions) is distinct from 'array'
     or jsonb_array_length(p_questions) < 1
     or jsonb_array_length(p_questions) > 30 then
    raise exception 'Provide one lesson and between 1 and 30 scored questions';
  end if;

  if not exists (
    select 1 from public.quests q
    join public.levels l on l.id=q.level_id
    where q.id=p_quest_id
      and q.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Assessment bundles can only be added to a draft quest in a draft level';
  end if;

  lesson_slug := p_lesson->>'slug';
  if coalesce(p_lesson->>'item_type','lesson') <> 'lesson'
     or lesson_slug is null
     or lesson_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
     or coalesce(p_lesson->>'sort_order','') !~ '^[0-9]+$'
     or (p_lesson->>'sort_order')::integer < 1
     or jsonb_typeof(p_lesson->'content_json') is distinct from 'object'
     or length(coalesce(p_lesson->>'rationale','')) < 10
     or jsonb_typeof(p_lesson->'reference_ids') is distinct from 'array'
     or jsonb_array_length(p_lesson->'reference_ids') < 1
     or octet_length((p_lesson->'content_json')::text) > 50000 then
    raise exception 'Lesson record has invalid fields or missing references';
  end if;
  lesson_sort := (p_lesson->>'sort_order')::integer;

  if not (
    (jsonb_typeof(p_lesson->'content_json'->'title')='string'
      and length(p_lesson->'content_json'->>'title') > 2)
    or (jsonb_typeof(p_lesson->'content_json'->'heading')='string'
      and length(p_lesson->'content_json'->>'heading') > 2)
  ) then
    raise exception 'Lesson content requires a title or heading';
  end if;
  if not (
    (jsonb_typeof(p_lesson->'content_json'->'body')='string'
      and length(p_lesson->'content_json'->>'body') > 0)
    or (jsonb_typeof(p_lesson->'content_json'->'sections')='array'
      and jsonb_array_length(p_lesson->'content_json'->'sections') > 0)
  ) then
    raise exception 'Lesson content requires body text or structured sections';
  end if;

  select array_agg(value::uuid)
    into reference_ids
    from jsonb_array_elements_text(p_lesson->'reference_ids') refs(value);
  select count(distinct cr.id) into reference_count
    from public.clinical_references cr where cr.id=any(reference_ids);
  if reference_count <> cardinality(reference_ids) then
    raise exception 'Lesson references must exist and cannot be duplicated';
  end if;

  select count(*) into lesson_match_count
  from public.content_items ci
  where ci.quest_id=p_quest_id
    and (ci.slug=lesson_slug or ci.sort_order=lesson_sort);

  if lesson_match_count > 1 then
    raise exception 'Lesson slug and sort order resolve to different existing items; manual reconciliation required';
  elsif lesson_match_count = 1 then
    select ci.id,ci.item_type,ci.slug,ci.sort_order
      into lesson_item_id,existing_item_type,existing_item_slug,existing_item_sort
    from public.content_items ci
    where ci.quest_id=p_quest_id
      and (ci.slug=lesson_slug or ci.sort_order=lesson_sort);

    if existing_item_type <> 'lesson'
       or existing_item_slug <> lesson_slug
       or existing_item_sort <> lesson_sort then
      raise exception 'An existing lesson conflicts with the package slug or sort order; manual reconciliation required';
    end if;

    select cv.id,cv.content_json
      into lesson_version_id,lesson_version_content
    from public.content_versions cv
    where cv.content_item_id=lesson_item_id
    order by cv.version_number desc
    limit 1;

    if lesson_version_id is null
       or lesson_version_content is distinct from p_lesson->'content_json' then
      raise exception 'An existing lesson has different or missing content; manual reconciliation required';
    end if;

    if exists (
      select 1
      from unnest(reference_ids) expected(reference_id)
      where not exists (
        select 1 from public.content_version_references cvr
        where cvr.content_version_id=lesson_version_id
          and cvr.clinical_reference_id=expected.reference_id
      )
    ) then
      raise exception 'Existing lesson does not contain every package reference; manual reconciliation required';
    end if;
    lesson_reused_count := 1;
  else
    lesson_result := public.create_content_lesson_bundle(
      p_quest_id,jsonb_build_array(p_lesson)
    );
    lesson_created_count := 1;
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_questions) records(value)
    group by records.value->>'slug'
    having count(*) > 1
  ) or exists (
    select 1 from jsonb_array_elements(p_questions) records(value)
    group by records.value->>'sort_order'
    having count(*) > 1
  ) then
    raise exception 'Question bundle contains duplicate slugs or sort orders';
  end if;

  -- Validate all question records and classify them before making writes.
  for question in select value from jsonb_array_elements(p_questions) loop
    question_slug := question->>'slug';
    if coalesce(question->>'item_type','question') <> 'question'
       or question_slug is null
       or question_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or coalesce(question->>'sort_order','') !~ '^[0-9]+$'
       or (question->>'sort_order')::integer < 1
       or (question->>'sort_order')::integer = lesson_sort
       or jsonb_typeof(question->'content_json') is distinct from 'object'
       or jsonb_typeof(question->'answer_key') is distinct from 'object'
       or length(coalesce(question->>'rationale','')) < 10
       or jsonb_typeof(question->'reference_ids') is distinct from 'array'
       or jsonb_array_length(question->'reference_ids') < 1
       or (question ? 'scoring_rules' and jsonb_typeof(question->'scoring_rules') is distinct from 'object') then
      raise exception 'A question record has invalid fields or missing private answer-key data';
    end if;

    question_sort := (question->>'sort_order')::integer;
    select array_agg(value::uuid)
      into reference_ids
      from jsonb_array_elements_text(question->'reference_ids') refs(value);
    select count(distinct cr.id) into reference_count
      from public.clinical_references cr where cr.id=any(reference_ids);
    if reference_count <> cardinality(reference_ids) then
      raise exception 'Question % contains unknown or duplicate clinical references',question_slug;
    end if;

    select count(*) into item_match_count
    from public.content_items ci
    where ci.quest_id=p_quest_id
      and (ci.slug=question_slug or ci.sort_order=question_sort);

    if item_match_count > 1 then
      raise exception 'Question slug and sort order resolve to different existing items: %',question_slug;
    elsif item_match_count = 0 then
      new_questions := new_questions || jsonb_build_array(question);
    else
      select ci.id,ci.item_type,ci.slug,ci.sort_order
        into existing_item_id,existing_item_type,existing_item_slug,existing_item_sort
      from public.content_items ci
      where ci.quest_id=p_quest_id
        and (ci.slug=question_slug or ci.sort_order=question_sort);

      if existing_item_type <> 'question'
         or existing_item_slug <> question_slug
         or existing_item_sort <> question_sort then
        raise exception 'Existing content item conflicts with question %; manual reconciliation required',question_slug;
      end if;

      select cv.id,cv.content_json
        into existing_version_id,existing_content_json
      from public.content_versions cv
      where cv.content_item_id=existing_item_id
      order by cv.version_number desc
      limit 1;

      if existing_version_id is null then
        pending_existing_versions := pending_existing_versions || jsonb_build_array(
          jsonb_build_object('content_item_id',existing_item_id,'question',question)
        );
        question_reused_count := question_reused_count + 1;
      else
        select qak.answer_key,qak.scoring_rules,qak.evaluator_version
          into existing_answer_key,existing_scoring_rules,existing_evaluator_version
        from public.question_answer_keys qak
        where qak.content_version_id=existing_version_id;

        if not found
           or existing_content_json is distinct from question->'content_json'
           or existing_answer_key is distinct from question->'answer_key'
           or existing_scoring_rules is distinct from coalesce(question->'scoring_rules','{}'::jsonb)
           or existing_evaluator_version is distinct from 'format-evaluators-v1' then
          raise exception 'Question % already has a different version or private key; manual reconciliation required',question_slug;
        end if;

        if exists (
          select 1
          from unnest(reference_ids) expected(reference_id)
          where not exists (
            select 1 from public.content_version_references cvr
            where cvr.content_version_id=existing_version_id
              and cvr.clinical_reference_id=expected.reference_id
          )
        ) then
          raise exception 'Existing question % does not contain every package reference; manual reconciliation required',question_slug;
        end if;
        question_reused_count := question_reused_count + 1;
        question_already_complete_count := question_already_complete_count + 1;
      end if;
    end if;
  end loop;

  if jsonb_array_length(new_questions) > 0 then
    question_result := public.create_content_question_bundle_v2(
      p_quest_id,new_questions,'format-evaluators-v1'
    );
    question_created_count := coalesce((question_result->>'created_count')::integer,0);
    question_version_created_count := question_version_created_count + question_created_count;
  end if;

  for pending_record in
    select value from jsonb_array_elements(pending_existing_versions)
  loop
    question := pending_record->'question';
    select array_agg(value::uuid)
      into reference_ids
      from jsonb_array_elements_text(question->'reference_ids') refs(value);

    perform public.create_content_version(
      (pending_record->>'content_item_id')::uuid,
      question->'content_json',
      question->>'rationale',
      question->'answer_key',
      coalesce(question->'scoring_rules','{}'::jsonb),
      'format-evaluators-v1',
      reference_ids
    );
    question_version_created_count := question_version_created_count + 1;
  end loop;

  return jsonb_build_object(
    'lesson_count',1,
    'lesson_created_count',lesson_created_count,
    'lesson_reused_count',lesson_reused_count,
    'question_count',jsonb_array_length(p_questions),
    'question_created_count',question_created_count,
    'question_reused_item_count',question_reused_count,
    'question_already_complete_count',question_already_complete_count,
    'question_version_created_count',question_version_created_count,
    'status','draft'
  );
end;
$$;

revoke all on function public.create_foundations_assessment_bundle(uuid,jsonb,jsonb)
  from public,anon;
grant execute on function public.create_foundations_assessment_bundle(uuid,jsonb,jsonb)
  to authenticated;

commit;
