begin;
create or replace function public.ensure_foundations_quest_map()
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare level_row record; existing_count integer; quest_row record; mapped jsonb:='[]'::jsonb; expected_count integer:=0;
begin
 if (select auth.uid()) is null or not public.has_role('content_editor') then raise exception 'Content editor role required'; end if;
 for level_row in
  select l.id,l.slug,l.title,l.description,l.publication_status,r.slug region_slug
  from public.levels l join public.regions r on r.id=l.region_id
  where (r.slug,l.slug) in (
   ('vital-signs-patient-assessment','vital-signs-patient-assessment'),
   ('vital-signs-patient-assessment','temperature-and-pulse'),
   ('vital-signs-patient-assessment','respiration-blood-pressure-and-oxygenation'),
   ('infection-prevention-control','principles-of-infection-prevention'),
   ('infection-prevention-control','hand-hygiene-and-ppe'),
   ('infection-prevention-control','aseptic-practice-and-waste-management'),
   ('basic-nursing-procedures','patient-identification-and-preparation'),
   ('basic-nursing-procedures','specimen-collection-fundamentals'),
   ('basic-nursing-procedures','documentation-and-patient-comfort'),
   ('medication-safety-fundamentals','medication-safety-principles'),
   ('medication-safety-fundamentals','medication-orders-and-checks'),
   ('medication-safety-fundamentals','dosage-calculation-foundations')
  ) order by r.sort_order,l.sort_order
 loop
  expected_count:=expected_count+1;
  select count(*) into existing_count from public.quests q where q.level_id=level_row.id and q.quest_type<>'boss_battle';
  if level_row.publication_status='draft' then
   if existing_count>1 then raise exception 'Level % already has multiple quests; manual reconciliation required',level_row.slug;
   elsif existing_count=1 then
    select q.id,q.slug,q.title,q.publication_status into quest_row from public.quests q where q.level_id=level_row.id and q.quest_type<>'boss_battle';
    if quest_row.publication_status is distinct from 'draft' then raise exception 'Draft level % has a non-draft quest',level_row.slug; end if;
   else
    insert into public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
    values(level_row.id,'foundations-'||level_row.slug||'-quest','Learn: '||level_row.title,
     coalesce(nullif(level_row.description,''),'Foundations Realm learning quest for '||level_row.title||'.'),
     'lesson',1,'draft')
    returning id,slug,title,publication_status into quest_row;
   end if;
  elsif level_row.publication_status='published' then
   if existing_count<>1 then raise exception 'Published level % must have exactly one published quest for read-only mapping',level_row.slug; end if;
   select q.id,q.slug,q.title,q.publication_status into quest_row from public.quests q where q.level_id=level_row.id and q.quest_type<>'boss_battle';
   if quest_row.publication_status is distinct from 'published' then raise exception 'Published level % has a non-published quest',level_row.slug; end if;
  else
   raise exception 'Foundations level % has unsupported publication status %',level_row.slug,level_row.publication_status;
  end if;
  mapped=mapped||jsonb_build_array(jsonb_build_object(
   'level_id',level_row.id,'level_slug',level_row.slug,
   'package_level_slug',case when level_row.slug='vital-signs-patient-assessment' then 'purpose-of-patient-assessment' else level_row.slug end,
   'region_slug',level_row.region_slug,'quest_id',quest_row.id,'quest_slug',quest_row.slug,
   'quest_title',quest_row.title,'quest_status',quest_row.publication_status));
 end loop;
 if expected_count<>12 then raise exception 'Expected exactly 12 approved Foundations level mappings; found %',expected_count; end if;
 return jsonb_build_object('mapped_levels',expected_count,'quests',mapped,'status','draft');
end;
$$;
revoke all on function public.ensure_foundations_quest_map() from public,anon;
grant execute on function public.ensure_foundations_quest_map() to authenticated;

create or replace function public.upsert_foundations_clinical_references(p_references jsonb)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare actor_id uuid:=(select auth.uid()); ref jsonb; ref_key text; ref_url text; ref_id uuid;
 ref_date date; ref_updated date; ref_notes text; mapped jsonb:='[]'::jsonb; seen_keys text[]:=array[]::text[];
begin
 if actor_id is null or not public.has_role('content_editor') then raise exception 'Content editor role required'; end if;
 if jsonb_typeof(p_references) is distinct from 'array' or jsonb_array_length(p_references)<1 or jsonb_array_length(p_references)>100 then
  raise exception 'Provide between 1 and 100 clinical references'; end if;
 for ref in select value from jsonb_array_elements(p_references) loop
  ref_key:=ref->>'key'; ref_url:=ref->>'source_url';
  if ref_key is null or ref_key !~ '^[A-Z0-9_]{3,100}$' or ref_key=any(seen_keys)
   or length(coalesce(ref->>'title',''))<5 or length(coalesce(ref->>'issuing_organization',''))<2
   or length(coalesce(ref->>'jurisdiction',''))<2 or ref_url is null or ref_url !~ '^https://[^/@]+' then
   raise exception 'Clinical reference bundle contains invalid or duplicate metadata'; end if;
  seen_keys:=array_append(seen_keys,ref_key);
 end loop;
 for ref in select value from jsonb_array_elements(p_references) loop
  ref_key:=ref->>'key'; ref_url:=ref->>'source_url'; perform pg_advisory_xact_lock(hashtext(ref_url));
  select cr.id into ref_id from public.clinical_references cr where cr.source_url=ref_url order by cr.id limit 1;
  if ref_id is null then
   ref_date:=case when coalesce(ref->>'publication_date','') ~ '^\d{4}-\d{2}-\d{2}$' then (ref->>'publication_date')::date else null end;
   ref_updated:=case when coalesce(ref->>'updated_date','') ~ '^\d{4}-\d{2}-\d{2}$' then (ref->>'updated_date')::date else null end;
   ref_notes:=concat_ws(E'\n',nullif(ref->>'notes',''),
    case when jsonb_typeof(ref->'supports')='array' then 'Supports: '||array_to_string(array(select jsonb_array_elements_text(ref->'supports')),', ') end,
    nullif(ref->>'localisation_caution',''),
    case when ref->>'accessed_on' is not null then 'Accessed: '||(ref->>'accessed_on') end);
   insert into public.clinical_references(title,issuing_organization,jurisdiction,source_url,publication_date,updated_date,notes)
   values(ref->>'title',ref->>'issuing_organization',ref->>'jurisdiction',ref_url,ref_date,ref_updated,coalesce(ref_notes,''))
   returning id into ref_id;
  end if;
  mapped:=mapped||jsonb_build_array(jsonb_build_object('key',ref_key,'source_url',ref_url,'clinical_reference_id',ref_id));
 end loop;
 return jsonb_build_object('mapped_count',jsonb_array_length(mapped),'references',mapped);
end;
$$;
revoke all on function public.upsert_foundations_clinical_references(jsonb) from public,anon;
grant execute on function public.upsert_foundations_clinical_references(jsonb) to authenticated;
commit;
