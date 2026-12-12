begin;

-- Create a distinct boss_battle quest and its briefing/questions in one
-- PostgreSQL transaction. Any content/reference/key failure rolls back the
-- quest row and every dependent item/version/key/reference row.
create or replace function public.create_foundations_boss_battle_bundle(
  p_level_id uuid,
  p_boss jsonb,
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
  v_level_slug text;
  v_region_slug text;
  v_world_slug text;
  v_level_status text;
  v_boss_slug text;
  v_boss_title text;
  v_boss_description text;
  v_sort_order integer;
  v_completion_requirements jsonb;
  v_quest_id uuid;
  v_existing_count integer;
  v_bundle_result jsonb;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;

  if p_level_id is null
     or jsonb_typeof(p_boss) is distinct from 'object'
     or jsonb_typeof(p_lesson) is distinct from 'object'
     or jsonb_typeof(p_questions) is distinct from 'array'
     or jsonb_array_length(p_questions) < 8
     or jsonb_array_length(p_questions) > 30 then
    raise exception 'Provide a boss definition, briefing lesson and 8 to 30 scored questions';
  end if;

  v_boss_slug := p_boss->>'slug';
  v_boss_title := p_boss->>'title';
  v_boss_description := coalesce(p_boss->>'description','');
  if coalesce(p_boss->>'sort_order','') !~ '^[0-9]+$' then
    raise exception 'Boss quest sort_order must be a positive integer';
  end if;
  v_sort_order := (p_boss->>'sort_order')::integer;
  v_completion_requirements := coalesce(p_boss->'completion_requirements','{}'::jsonb);

  if v_boss_slug is null or v_boss_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
     or length(coalesce(v_boss_title,'')) not between 3 and 160
     or v_sort_order < 1
     or jsonb_typeof(v_completion_requirements) is distinct from 'object'
     or p_boss->>'world_slug' is distinct from 'foundations-realm'
     or p_boss->>'region_slug' is distinct from 'basic-nursing-procedures'
     or p_boss->>'level_slug' is distinct from 'documentation-and-patient-comfort' then
    raise exception 'Boss definition does not match the approved Foundations curriculum mapping';
  end if;

  -- Serialize imports targeting this level. The lock also makes the
  -- existence check + insert safe against concurrent editor requests.
  select l.slug,r.slug,w.slug,l.publication_status
    into v_level_slug,v_region_slug,v_world_slug,v_level_status
  from public.levels l
  join public.regions r on r.id=l.region_id
  join public.worlds w on w.id=r.world_id
  where l.id=p_level_id
  for update of l;

  if v_level_slug is null
     or v_world_slug <> 'foundations-realm'
     or v_region_slug <> 'basic-nursing-procedures'
     or v_level_slug <> 'documentation-and-patient-comfort'
     or v_level_status <> 'draft' then
    raise exception 'Boss battle can only be imported into the mapped draft Foundations level';
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_questions) q(value)
    where coalesce((q.value->>'is_required')::boolean,true) is distinct from true
  ) then
    raise exception 'Every boss battle question must be required';
  end if;

  select count(*) into v_existing_count
  from public.quests q
  where q.level_id=p_level_id
    and (q.slug=v_boss_slug or q.sort_order=v_sort_order);

  if v_existing_count > 1 then
    raise exception 'Boss slug and sort order conflict with different existing quests; manual reconciliation required';
  elsif v_existing_count = 1 then
    select q.id into v_quest_id
    from public.quests q
    where q.level_id=p_level_id
      and (q.slug=v_boss_slug or q.sort_order=v_sort_order)
      and q.quest_type='boss_battle'
      and q.slug=v_boss_slug
      and q.title=v_boss_title
      and q.description=v_boss_description
      and q.sort_order=v_sort_order
      and q.completion_requirements=v_completion_requirements
      and q.publication_status='draft'
    for update;

    if v_quest_id is null then
      raise exception 'An existing quest conflicts with the boss definition; the regular quest will not be modified';
    end if;
  else
    insert into public.quests(
      level_id,slug,title,description,quest_type,sort_order,
      completion_requirements,publication_status
    ) values (
      p_level_id,v_boss_slug,v_boss_title,v_boss_description,'boss_battle',
      v_sort_order,v_completion_requirements,'draft'
    ) returning id into v_quest_id;
  end if;

  -- The existing bundle importer validates private keys, reference ownership,
  -- content shape, idempotent reuse and conflicts. Its exceptions roll back
  -- this function's quest insert as part of the same outer transaction.
  v_bundle_result := public.create_foundations_assessment_bundle(
    v_quest_id,p_lesson,p_questions
  );

  return jsonb_build_object(
    'quest_id',v_quest_id,
    'quest_slug',v_boss_slug,
    'quest_type','boss_battle',
    'quest_status','draft',
    'bundle',v_bundle_result,
    'idempotent',v_existing_count=1
  );
end;
$$;

revoke all on function public.create_foundations_boss_battle_bundle(uuid,jsonb,jsonb,jsonb)
  from public,anon;
grant execute on function public.create_foundations_boss_battle_bundle(uuid,jsonb,jsonb,jsonb)
  to authenticated;

commit;
