begin;

-- One transaction for a complete level package: either its lesson and all
-- scored questions are persisted as drafts, or none of them are.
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
  lesson_result jsonb;
  question_result jsonb;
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

  lesson_result := public.create_content_lesson_bundle(
    p_quest_id, jsonb_build_array(p_lesson)
  );
  question_result := public.create_content_question_bundle_v2(
    p_quest_id, p_questions, 'format-evaluators-v1'
  );

  return jsonb_build_object(
    'lesson_count', coalesce((lesson_result->>'created_count')::integer,0),
    'question_count', coalesce((question_result->>'created_count')::integer,0),
    'lesson_items', lesson_result->'items',
    'question_items', question_result->'items',
    'status', 'draft'
  );
end;
$$;

revoke all on function public.create_foundations_assessment_bundle(uuid,jsonb,jsonb)
  from public, anon;
grant execute on function public.create_foundations_assessment_bundle(uuid,jsonb,jsonb)
  to authenticated;

commit;
