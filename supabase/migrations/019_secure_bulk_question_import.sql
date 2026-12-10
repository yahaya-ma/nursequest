begin;

-- Atomic, role-checked bulk authoring for question items. The caller supplies
-- learner content and private keys together; keys are written only through the
-- existing protected create_content_version RPC and never returned to learners.
create or replace function public.create_content_question_bundle(
  p_quest_id uuid,
  p_questions jsonb,
  p_reference_ids uuid[],
  p_evaluator_version text default 'format-evaluators-v1'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  q jsonb;
  item_id uuid;
  version_id uuid;
  results jsonb := '[]'::jsonb;
  item_count integer;
  ref_count integer;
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
  if coalesce(cardinality(p_reference_ids),0)<1 then
    raise exception 'At least one clinical reference is required';
  end if;
  select count(distinct id) into ref_count
  from public.clinical_references where id=any(p_reference_ids);
  if ref_count<>cardinality(p_reference_ids) then
    raise exception 'Clinical references must exist and cannot be duplicated';
  end if;
  if not exists (
    select 1 from public.quests q
    join public.levels l on l.id=q.level_id
    where q.id=p_quest_id and q.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Questions can only be added to a draft quest in a draft level';
  end if;

  item_count := jsonb_array_length(p_questions);
  for q in select value from jsonb_array_elements(p_questions)
  loop
    slug_value := q->>'slug';
    sort_value := (q->>'sort_order')::integer;
    if coalesce(q->>'item_type','question')<>'question'
       or slug_value is null or slug_value !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or sort_value is null or sort_value<1
       or jsonb_typeof(q->'content_json')<>'object'
       or jsonb_typeof(q->'answer_key')<>'object'
       or length(coalesce(q->>'rationale',''))<10 then
      raise exception 'A question record has invalid fields';
    end if;
    if exists(select 1 from public.content_items ci
      where ci.quest_id=p_quest_id and (ci.slug=slug_value or ci.sort_order=sort_value)) then
      raise exception 'Duplicate question slug or sort order: % (sort order %)',slug_value,sort_value;
    end if;
  end loop;

  for q in select value from jsonb_array_elements(p_questions)
  loop
    item_id := public.create_content_item(
      p_quest_id, q->>'slug', 'question', (q->>'sort_order')::integer,
      coalesce((q->>'is_required')::boolean,true)
    );
    version_id := public.create_content_version(
      item_id, q->'content_json', q->>'rationale', q->'answer_key',
      coalesce(q->'scoring_rules','{}'::jsonb),
      coalesce(nullif(p_evaluator_version,''),'format-evaluators-v1'),
      p_reference_ids
    );
    results := results || jsonb_build_array(jsonb_build_object(
      'slug',q->>'slug','content_item_id',item_id,'content_version_id',version_id,
      'sort_order',(q->>'sort_order')::integer,'status','draft'
    ));
  end loop;

  return jsonb_build_object('created_count',jsonb_array_length(results),'items',results);
end;
$$;

revoke all on function public.create_content_question_bundle(uuid,jsonb,uuid[],text) from public,anon;
grant execute on function public.create_content_question_bundle(uuid,jsonb,uuid[],text) to authenticated;

commit;
