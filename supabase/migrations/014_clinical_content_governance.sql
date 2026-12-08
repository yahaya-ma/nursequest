begin;

-- Authors may create only draft catalogue/content records through these
-- role-checked functions. Review and publication are separate permissions.

create or replace function public.create_content_quest(
  p_level_id uuid,
  p_slug text,
  p_title text,
  p_description text,
  p_quest_type text,
  p_sort_order integer,
  p_topic_ids uuid[] default '{}'::uuid[]
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  level_status text;
  v_quest_id uuid;
  topic_count integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if p_level_id is null or p_quest_type is null or p_sort_order is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
     or length(p_title) not between 3 and 160
     or p_sort_order<1
     or p_quest_type not in ('lesson','practice','case','boss_battle','review') then
    raise exception 'Quest details are invalid';
  end if;
  select publication_status into level_status
  from public.levels where id=p_level_id;
  if level_status is distinct from 'draft' then
    raise exception 'New quests can only be added to draft levels';
  end if;

  insert into public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
  values(p_level_id,p_slug,p_title,coalesce(p_description,''),p_quest_type,p_sort_order,'draft')
  returning id into v_quest_id;

  if coalesce(cardinality(p_topic_ids),0)>0 then
    insert into public.quest_topics(quest_id,topic_id)
    select v_quest_id,t.id from public.learning_topics t
    where t.id=any(p_topic_ids)
    on conflict do nothing;
    select count(*) into topic_count from public.quest_topics qt where qt.quest_id=v_quest_id;
    if topic_count<>cardinality(p_topic_ids) then
      raise exception 'One or more learning topics are invalid or duplicated';
    end if;
  end if;
  return v_quest_id;
end;
$$;

create or replace function public.create_content_item(
  p_quest_id uuid,
  p_slug text,
  p_item_type text,
  p_sort_order integer,
  p_is_required boolean default true
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  item_id uuid;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if p_quest_id is null or p_item_type is null or p_sort_order is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
     or p_item_type not in ('lesson','question') or p_sort_order<1 then
    raise exception 'Content item details are invalid';
  end if;
  if not exists(
    select 1 from public.quests q
    join public.levels l on l.id=q.level_id
    where q.id=p_quest_id and q.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Content items can only be added to draft quests in draft levels';
  end if;
  insert into public.content_items(quest_id,slug,item_type,sort_order,is_required,created_by)
  values(p_quest_id,p_slug,p_item_type,p_sort_order,coalesce(p_is_required,true),actor_id)
  returning id into item_id;
  return item_id;
end;
$$;

create or replace function public.create_clinical_reference(
  p_title text,
  p_issuing_organization text,
  p_jurisdiction text,
  p_source_url text,
  p_publication_date date default null,
  p_updated_date date default null,
  p_notes text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  reference_id uuid;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if length(trim(p_title))<5 or length(trim(p_issuing_organization))<2
     or length(trim(p_jurisdiction))<2 or p_source_url !~ '^https://'
     or (p_publication_date is not null and p_updated_date is not null and p_updated_date<p_publication_date) then
    raise exception 'Clinical reference metadata is invalid';
  end if;
  insert into public.clinical_references(
    title,issuing_organization,jurisdiction,source_url,publication_date,updated_date,notes
  ) values(
    trim(p_title),trim(p_issuing_organization),trim(p_jurisdiction),p_source_url,
    p_publication_date,p_updated_date,coalesce(p_notes,'')
  ) returning id into reference_id;
  return reference_id;
end;
$$;

create or replace function public.create_content_version(
  p_content_item_id uuid,
  p_content_json jsonb,
  p_rationale text,
  p_answer_key jsonb default null,
  p_scoring_rules jsonb default '{}'::jsonb,
  p_evaluator_version text default null,
  p_reference_ids uuid[] default '{}'::uuid[]
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_type text;
  v_version_number integer;
  v_version_id uuid;
  v_format text;
  v_answer jsonb;
  v_reference_count integer;
  v_option_count integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if p_content_item_id is null or p_content_json is null
     or jsonb_typeof(p_content_json)<>'object'
     or length(coalesce(p_rationale,''))<10 or length(coalesce(p_rationale,''))>5000
     or octet_length(p_content_json::text)>50000 then
    raise exception 'Content version details are invalid';
  end if;
  select ci.item_type into v_item_type
  from public.content_items ci
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  where ci.id=p_content_item_id and q.publication_status='draft'
    and l.publication_status='draft';
  if v_item_type is null then raise exception 'Content item not found in a draft quest'; end if;

  if coalesce(cardinality(p_reference_ids),0)=0 then
    raise exception 'At least one clinical reference is required';
  end if;
  select count(distinct cr.id) into v_reference_count
  from public.clinical_references cr where cr.id=any(p_reference_ids);
  if v_reference_count<>cardinality(p_reference_ids) then
    raise exception 'Clinical references must exist and cannot be duplicated';
  end if;

  if v_item_type='lesson' then
    if not (
      (jsonb_typeof(p_content_json->'title')='string' and length(p_content_json->>'title')>2)
      or (jsonb_typeof(p_content_json->'heading')='string' and length(p_content_json->>'heading')>2)
    ) then
      raise exception 'Lesson content requires a title or heading';
    end if;
    if coalesce(jsonb_typeof(p_content_json->'body')='string' and length(p_content_json->>'body')>0,false)=false
       and coalesce(jsonb_typeof(p_content_json->'sections')='array' and jsonb_array_length(p_content_json->'sections')>0,false)=false then
      raise exception 'Lesson content requires body text or structured sections';
    end if;
  elsif v_item_type='question' then
    v_format:=p_content_json->>'question_format';
    v_answer:=p_answer_key->'answer';
    if length(coalesce(p_content_json->>'prompt',''))<5
       or v_format is null or v_format not in ('mcq','true_false','multiple_select','matching','ordering','calculation')
       or jsonb_typeof(p_answer_key)<>'object' or v_answer is null
       or coalesce(p_evaluator_version,'') not in ('format-evaluators-v1','strict-jsonb-v1') then
      raise exception 'Question format, prompt, answer key or evaluator version is invalid';
    end if;

    if v_format in ('mcq','multiple_select') then
      if jsonb_typeof(p_content_json->'options')<>'array'
         or jsonb_array_length(p_content_json->'options')<2 then
        raise exception 'Choice questions require at least two options';
      end if;
    elsif v_format='matching' then
      if jsonb_typeof(p_content_json->'left_items')<>'array'
         or jsonb_typeof(p_content_json->'right_options')<>'array'
         or jsonb_array_length(p_content_json->'left_items')<2
         or jsonb_array_length(p_content_json->'right_options')<2 then
        raise exception 'Matching questions require at least two items on each side';
      end if;
    elsif v_format='ordering' then
      if jsonb_typeof(p_content_json->'items')<>'array'
         or jsonb_array_length(p_content_json->'items')<2 then
        raise exception 'Ordering questions require at least two items';
      end if;
    elsif v_format='calculation' then
      if jsonb_typeof(p_content_json->'unit')<>'string'
         or length(p_content_json->>'unit')=0
         or jsonb_typeof(v_answer)<>'object'
         or jsonb_typeof(v_answer->'value')<>'number'
         or jsonb_typeof(v_answer->'unit')<>'string'
         or v_answer->>'unit'<>p_content_json->>'unit' then
        raise exception 'Calculation questions require a matching numeric answer and explicit unit';
      end if;
    end if;

    if v_format='mcq' and (
      jsonb_typeof(v_answer)<>'string'
      or not exists(select 1 from jsonb_array_elements(p_content_json->'options') as opts(option)
        where option->>'id'=v_answer#>>'{}')
    ) then
      raise exception 'MCQ answer key must reference a valid option ID';
    elsif v_format='true_false' and (jsonb_typeof(v_answer)<>'string' or v_answer not in ('"true"'::jsonb,'"false"'::jsonb)) then
      raise exception 'True/false answer key must be true or false';
    elsif v_format='multiple_select' and (
      jsonb_typeof(v_answer)<>'array'
      or jsonb_array_length(v_answer)=0
      or (select count(*) from jsonb_array_elements_text(v_answer))<>
         (select count(distinct value) from jsonb_array_elements_text(v_answer) as x(value))
      or exists(select 1 from jsonb_array_elements_text(v_answer) as a(value)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'options') as opts(option) where option->>'id'=a.value))
    ) then
      raise exception 'Multiple-select answer key must contain unique valid option IDs';
    elsif v_format='matching' and (
      jsonb_typeof(v_answer)<>'object'
      or (select count(*) from jsonb_object_keys(v_answer))<>jsonb_array_length(p_content_json->'left_items')
      or exists(select 1 from jsonb_object_keys(v_answer) as answer_keys(key)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'left_items') as left_items(item) where item->>'id'=key))
      or exists(select 1 from jsonb_each_text(v_answer) m
        where not exists(select 1 from jsonb_array_elements(p_content_json->'right_options') as right_options(option) where option->>'id'=m.value))
    ) then
      raise exception 'Matching answer key must map every left item to a valid right option';
    elsif v_format='ordering' and (
      jsonb_typeof(v_answer)<>'array'
      or jsonb_array_length(v_answer)<>jsonb_array_length(p_content_json->'items')
      or (select count(*) from jsonb_array_elements_text(v_answer))<>
         (select count(distinct value) from jsonb_array_elements_text(v_answer) as x(value))
      or exists(select 1 from jsonb_array_elements_text(v_answer) as a(value)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'items') as items(item) where item->>'id'=a.value))
    ) then
      raise exception 'Ordering answer key must contain every item ID exactly once';
    end if;
  end if;

  select coalesce(max(cv.version_number),0)+1 into v_version_number
  from public.content_versions cv where cv.content_item_id=p_content_item_id;
  insert into public.content_versions(
    content_item_id,version_number,status,content_json,rationale,created_by
  ) values(
    p_content_item_id,v_version_number,'draft',p_content_json,p_rationale,actor_id
  ) returning id into v_version_id;

  if v_item_type='question' then
    insert into public.question_answer_keys(content_version_id,answer_key,scoring_rules,evaluator_version)
    values(v_version_id,p_answer_key,coalesce(p_scoring_rules,'{}'::jsonb),p_evaluator_version);
  end if;

  insert into public.content_version_references(content_version_id,clinical_reference_id)
  select v_version_id,unnest(p_reference_ids);

  return v_version_id;
end;
$$;

create or replace function public.submit_content_for_review(p_content_version_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_id uuid;
  v_created_by uuid;
  v_status text;
  v_reference_count integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  select cv.content_item_id,cv.created_by,cv.status into v_item_id,v_created_by,v_status
  from public.content_versions cv where cv.id=p_content_version_id for update;
  if v_item_id is null or v_created_by<>actor_id then
    raise exception 'Only the author can submit their own draft';
  end if;
  if v_status<>'draft' then raise exception 'Only draft content can be submitted for review'; end if;
  if exists(
    select 1 from public.content_review_decisions d
    where d.content_version_id=p_content_version_id
  ) then
    raise exception 'Create a new content version after review feedback';
  end if;
  select count(*) into v_reference_count from public.content_version_references cvr
  where cvr.content_version_id=p_content_version_id;
  if v_reference_count=0 then raise exception 'A clinical reference is required before review'; end if;
  if exists(
    select 1 from public.content_items ci
    where ci.id=v_item_id and ci.item_type='question'
      and not exists(select 1 from public.question_answer_keys qak where qak.content_version_id=p_content_version_id)
  ) then raise exception 'Question answer key is missing'; end if;

  update public.content_versions set status='in_review' where id=p_content_version_id;
  return jsonb_build_object('submitted',true,'content_version_id',p_content_version_id);
end;
$$;

create or replace function public.content_required_review_count(p_content_version_id uuid)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when cv.content_json->>'clinical_risk' in ('high','critical') then 2
    when cv.content_json->>'question_format'='calculation' then 2
    when r.slug='medication-safety-fundamentals' then 2
    else 1
  end
  from public.content_versions cv
  join public.content_items ci on ci.id=cv.content_item_id
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  join public.regions r on r.id=l.region_id
  where cv.id=p_content_version_id;
$$;
revoke all on function public.content_required_review_count(uuid) from public,anon,authenticated;

create or replace function public.record_content_review_decision(
  p_content_version_id uuid,
  p_decision text,
  p_review_notes text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_reviewer_id uuid := (select auth.uid());
  author_id uuid;
  v_status text;
  required_reviews integer;
  approval_count integer;
begin
  if v_reviewer_id is null or not public.has_role('clinical_reviewer') then
    raise exception 'Clinical reviewer role required';
  end if;
  if p_decision not in ('approved','changes_requested','rejected') then
    raise exception 'Review decision is invalid';
  end if;
  select cv.created_by,cv.status into author_id,v_status
  from public.content_versions cv where cv.id=p_content_version_id for update;
  if author_id is null then raise exception 'Content version not found'; end if;
  if author_id=v_reviewer_id then raise exception 'Authors cannot review their own content'; end if;
  if v_status<>'in_review' then raise exception 'Only submitted content can be reviewed'; end if;
  if exists(
    select 1 from public.content_review_decisions d
    where d.content_version_id=p_content_version_id and d.reviewer_id=v_reviewer_id
  ) then raise exception 'A reviewer may submit only one decision per content version'; end if;

  insert into public.content_review_decisions(content_version_id,reviewer_id,decision,review_notes)
  values(p_content_version_id,v_reviewer_id,p_decision,coalesce(p_review_notes,''));

  if p_decision<>'approved' then
    update public.content_versions set status='draft' where id=p_content_version_id;
    return jsonb_build_object('status','draft','approvals',0,'required',public.content_required_review_count(p_content_version_id));
  end if;

  select count(distinct d.reviewer_id) into approval_count
  from public.content_review_decisions d
  where d.content_version_id=p_content_version_id and d.decision='approved';
  required_reviews:=public.content_required_review_count(p_content_version_id);

  if approval_count>=required_reviews then
    update public.content_versions set status='reviewed' where id=p_content_version_id;
    return jsonb_build_object('status','reviewed','approvals',approval_count,'required',required_reviews);
  end if;
  return jsonb_build_object('status','in_review','approvals',approval_count,'required',required_reviews);
end;
$$;

create or replace function public.publish_content_version(p_content_version_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_id uuid;
  v_status text;
  v_required_reviews integer;
  v_approval_count integer;
begin
  if actor_id is null or not (public.has_role('publisher') or public.has_role('administrator')) then
    raise exception 'Publisher role required';
  end if;
  select cv.content_item_id,cv.status into v_item_id,v_status
  from public.content_versions cv where cv.id=p_content_version_id for update;
  if v_item_id is null or v_status<>'reviewed' then
    raise exception 'Only independently reviewed content can be published';
  end if;
  if exists(
    select 1 from public.content_versions cv
    where cv.content_item_id=v_item_id and cv.version_number>(
      select current_version.version_number from public.content_versions current_version
      where current_version.id=p_content_version_id
    )
  ) then raise exception 'Only the latest content version can be published'; end if;

  v_required_reviews:=public.content_required_review_count(p_content_version_id);
  select count(distinct d.reviewer_id) into v_approval_count
  from public.content_review_decisions d
  where d.content_version_id=p_content_version_id and d.decision='approved';
  if v_approval_count<v_required_reviews then raise exception 'Required independent approvals are missing'; end if;
  if not exists(select 1 from public.content_version_references cvr where cvr.content_version_id=p_content_version_id) then
    raise exception 'At least one clinical reference is required';
  end if;
  if exists(
    select 1 from public.content_items ci where ci.id=v_item_id and ci.item_type='question'
      and not exists(select 1 from public.question_answer_keys qak where qak.content_version_id=p_content_version_id)
  ) then raise exception 'Question answer key is missing'; end if;

  update public.content_versions
  set status='published',published_at=now()
  where id=p_content_version_id;
  return jsonb_build_object('published',true,'content_version_id',p_content_version_id);
end;
$$;

create or replace function public.publish_level_bundle(p_level_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_status text;
  v_quest_count integer;
  v_published_quest_count integer;
  v_item_count integer;
  v_published_item_count integer;
begin
  if actor_id is null or not (public.has_role('publisher') or public.has_role('administrator')) then
    raise exception 'Publisher role required';
  end if;
  select l.publication_status into v_status
  from public.levels l where l.id=p_level_id for update;
  if v_status is distinct from 'draft' then raise exception 'Only draft levels can be published'; end if;
  if not exists(
    select 1 from public.levels l
    join public.regions r on r.id=l.region_id
    join public.worlds w on w.id=r.world_id
    where l.id=p_level_id and r.publication_status='published' and w.publication_status='published'
  ) then raise exception 'The parent region and world must be published'; end if;

  select count(*) into v_quest_count from public.quests q where q.level_id=p_level_id;
  if v_quest_count=0 then raise exception 'A level requires at least one quest'; end if;

  if exists(
    select 1 from public.quests q
    where q.level_id=p_level_id and not exists(
      select 1 from public.content_items ci where ci.quest_id=q.id
    )
  ) then raise exception 'Every quest requires content items'; end if;

  if exists(
    select 1 from public.quests q
    where q.level_id=p_level_id and not exists(
      select 1 from public.content_items ci
      where ci.quest_id=q.id and ci.item_type='question' and ci.is_required
    )
  ) then raise exception 'Every quest requires at least one required question'; end if;

  if exists(
    select 1 from public.content_items ci
    join public.quests q on q.id=ci.quest_id
    where q.level_id=p_level_id and not exists(
      select 1 from public.content_versions cv
      where cv.content_item_id=ci.id and cv.status='published'
        and cv.version_number=(select max(latest.version_number) from public.content_versions latest where latest.content_item_id=ci.id)
    )
  ) then raise exception 'Every content item requires a published latest version'; end if;

  if exists(
    select 1 from public.content_items ci
    join public.quests q on q.id=ci.quest_id
    where q.level_id=p_level_id and ci.item_type='question'
      and not exists(
        select 1 from public.content_versions cv
        join public.question_answer_keys qak on qak.content_version_id=cv.id
        where cv.content_item_id=ci.id and cv.status='published'
          and cv.version_number=(select max(latest.version_number) from public.content_versions latest where latest.content_item_id=ci.id)
      )
  ) then raise exception 'Every published question requires a private answer key'; end if;

  update public.levels set publication_status='published' where id=p_level_id;
  update public.quests set publication_status='published' where level_id=p_level_id;
  get diagnostics v_published_quest_count=row_count;
  return jsonb_build_object('published',true,'quests_published',v_published_quest_count);
end;
$$;


create or replace function public.get_content_review_packet(p_content_version_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  author_id uuid;
  v_status text;
  v_item_type text;
  learner_content jsonb;
  v_rationale text;
  private_answer_key jsonb;
  private_scoring_rules jsonb;
  evaluator_version text;
  references_json jsonb;
begin
  if actor_id is null or not (
    public.has_role('clinical_reviewer') or public.has_role('publisher')
    or public.has_role('administrator')
  ) then
    raise exception 'Clinical reviewer or publisher role required';
  end if;

  select cv.created_by,cv.status,ci.item_type,cv.content_json,cv.rationale
  into author_id,v_status,v_item_type,learner_content,v_rationale
  from public.content_versions cv
  join public.content_items ci on ci.id=cv.content_item_id
  where cv.id=p_content_version_id;

  if author_id is null then raise exception 'Content version not found'; end if;
  if public.has_role('clinical_reviewer') and author_id=actor_id then
    raise exception 'Authors cannot review their own content';
  end if;
  if v_status not in ('in_review','reviewed') then
    raise exception 'Content version is not available for review';
  end if;

  select qak.answer_key,qak.scoring_rules,qak.evaluator_version
  into private_answer_key,private_scoring_rules,evaluator_version
  from public.question_answer_keys qak
  where qak.content_version_id=p_content_version_id;

  select coalesce(jsonb_agg(jsonb_build_object(
    'title',cr.title,
    'issuing_organization',cr.issuing_organization,
    'jurisdiction',cr.jurisdiction,
    'source_url',cr.source_url,
    'publication_date',cr.publication_date,
    'updated_date',cr.updated_date,
    'notes',cr.notes
  ) order by cr.title),'[]'::jsonb)
  into references_json
  from public.content_version_references cvr
  join public.clinical_references cr on cr.id=cvr.clinical_reference_id
  where cvr.content_version_id=p_content_version_id;

  return jsonb_build_object(
    'content_version_id',p_content_version_id,
    'status',v_status,
    'item_type',v_item_type,
    'content_json',learner_content,
    'rationale',v_rationale,
    'answer_key',private_answer_key,
    'scoring_rules',private_scoring_rules,
    'evaluator_version',evaluator_version,
    'references',references_json,
    'required_independent_reviews',public.content_required_review_count(p_content_version_id)
  );
end;
$$;
-- Staff need to inspect draft catalogue records while learners see published paths only.
drop policy if exists worlds_staff_read on public.worlds;
create policy worlds_staff_read on public.worlds
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists regions_staff_read on public.regions;
create policy regions_staff_read on public.regions
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists levels_staff_read on public.levels;
create policy levels_staff_read on public.levels
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists quests_staff_read on public.quests;
create policy quests_staff_read on public.quests
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists learning_topics_staff_read on public.learning_topics;
create policy learning_topics_staff_read on public.learning_topics
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists quest_topics_staff_read on public.quest_topics;
create policy quest_topics_staff_read on public.quest_topics
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);

-- Authors may see review outcomes for their own versions, but never other authors' notes.
drop policy if exists content_review_decisions_author_read on public.content_review_decisions;
create policy content_review_decisions_author_read on public.content_review_decisions
for select to authenticated using (
  exists(
    select 1 from public.content_versions cv
    where cv.id=content_version_id and cv.created_by=(select auth.uid())
  )
);

revoke all on function public.get_content_review_packet(uuid) from public,anon;
revoke all on function public.create_content_quest(uuid,text,text,text,text,integer,uuid[]) from public,anon;
revoke all on function public.create_content_item(uuid,text,text,integer,boolean) from public,anon;
revoke all on function public.create_clinical_reference(text,text,text,text,date,date,text) from public,anon;
revoke all on function public.create_content_version(uuid,jsonb,text,jsonb,jsonb,text,uuid[]) from public,anon;
revoke all on function public.submit_content_for_review(uuid) from public,anon;
revoke all on function public.record_content_review_decision(uuid,text,text) from public,anon;
revoke all on function public.publish_content_version(uuid) from public,anon;
revoke all on function public.publish_level_bundle(uuid) from public,anon;

grant execute on function public.get_content_review_packet(uuid) to authenticated;
grant execute on function public.create_content_quest(uuid,text,text,text,text,integer,uuid[]) to authenticated;
grant execute on function public.create_content_item(uuid,text,text,integer,boolean) to authenticated;
grant execute on function public.create_clinical_reference(text,text,text,text,date,date,text) to authenticated;
grant execute on function public.create_content_version(uuid,jsonb,text,jsonb,jsonb,text,uuid[]) to authenticated;
grant execute on function public.submit_content_for_review(uuid) to authenticated;
grant execute on function public.record_content_review_decision(uuid,text,text) to authenticated;
grant execute on function public.publish_content_version(uuid) to authenticated;
grant execute on function public.publish_level_bundle(uuid) to authenticated;

create or replace function public.create_content_item(
  p_quest_id uuid,
  p_slug text,
  p_item_type text,
  p_sort_order integer,
  p_is_required boolean default true
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  item_id uuid;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if p_quest_id is null or p_item_type is null or p_sort_order is null or p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
     or p_item_type not in ('lesson','question') or p_sort_order<1 then
    raise exception 'Content item details are invalid';
  end if;
  if not exists(
    select 1 from public.quests q
    join public.levels l on l.id=q.level_id
    where q.id=p_quest_id and q.publication_status='draft'
      and l.publication_status='draft'
  ) then
    raise exception 'Content items can only be added to draft quests in draft levels';
  end if;
  insert into public.content_items(quest_id,slug,item_type,sort_order,is_required,created_by)
  values(p_quest_id,p_slug,p_item_type,p_sort_order,coalesce(p_is_required,true),actor_id)
  returning id into item_id;
  return item_id;
end;
$$;

create or replace function public.create_clinical_reference(
  p_title text,
  p_issuing_organization text,
  p_jurisdiction text,
  p_source_url text,
  p_publication_date date default null,
  p_updated_date date default null,
  p_notes text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  reference_id uuid;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if length(trim(p_title))<5 or length(trim(p_issuing_organization))<2
     or length(trim(p_jurisdiction))<2 or p_source_url !~ '^https://'
     or (p_publication_date is not null and p_updated_date is not null and p_updated_date<p_publication_date) then
    raise exception 'Clinical reference metadata is invalid';
  end if;
  insert into public.clinical_references(
    title,issuing_organization,jurisdiction,source_url,publication_date,updated_date,notes
  ) values(
    trim(p_title),trim(p_issuing_organization),trim(p_jurisdiction),p_source_url,
    p_publication_date,p_updated_date,coalesce(p_notes,'')
  ) returning id into reference_id;
  return reference_id;
end;
$$;

create or replace function public.create_content_version(
  p_content_item_id uuid,
  p_content_json jsonb,
  p_rationale text,
  p_answer_key jsonb default null,
  p_scoring_rules jsonb default '{}'::jsonb,
  p_evaluator_version text default null,
  p_reference_ids uuid[] default '{}'::uuid[]
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_type text;
  v_version_number integer;
  v_version_id uuid;
  v_format text;
  v_answer jsonb;
  v_reference_count integer;
  v_option_count integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  if p_content_item_id is null or p_content_json is null
     or jsonb_typeof(p_content_json)<>'object'
     or length(coalesce(p_rationale,''))<10 or length(coalesce(p_rationale,''))>5000
     or octet_length(p_content_json::text)>50000 then
    raise exception 'Content version details are invalid';
  end if;
  select ci.item_type into v_item_type
  from public.content_items ci
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  where ci.id=p_content_item_id and q.publication_status='draft'
    and l.publication_status='draft';
  if v_item_type is null then raise exception 'Content item not found in a draft quest'; end if;

  if coalesce(cardinality(p_reference_ids),0)=0 then
    raise exception 'At least one clinical reference is required';
  end if;
  select count(distinct cr.id) into v_reference_count
  from public.clinical_references cr where cr.id=any(p_reference_ids);
  if v_reference_count<>cardinality(p_reference_ids) then
    raise exception 'Clinical references must exist and cannot be duplicated';
  end if;

  if v_item_type='lesson' then
    if not (
      (jsonb_typeof(p_content_json->'title')='string' and length(p_content_json->>'title')>2)
      or (jsonb_typeof(p_content_json->'heading')='string' and length(p_content_json->>'heading')>2)
    ) then
      raise exception 'Lesson content requires a title or heading';
    end if;
    if coalesce(jsonb_typeof(p_content_json->'body')='string' and length(p_content_json->>'body')>0,false)=false
       and coalesce(jsonb_typeof(p_content_json->'sections')='array' and jsonb_array_length(p_content_json->'sections')>0,false)=false then
      raise exception 'Lesson content requires body text or structured sections';
    end if;
  elsif v_item_type='question' then
    v_format:=p_content_json->>'question_format';
    v_answer:=p_answer_key->'answer';
    if length(coalesce(p_content_json->>'prompt',''))<5
       or v_format is null or v_format not in ('mcq','true_false','multiple_select','matching','ordering','calculation')
       or jsonb_typeof(p_answer_key)<>'object' or v_answer is null
       or coalesce(p_evaluator_version,'') not in ('format-evaluators-v1','strict-jsonb-v1') then
      raise exception 'Question format, prompt, answer key or evaluator version is invalid';
    end if;

    if v_format in ('mcq','multiple_select') then
      if jsonb_typeof(p_content_json->'options')<>'array'
         or jsonb_array_length(p_content_json->'options')<2 then
        raise exception 'Choice questions require at least two options';
      end if;
    elsif v_format='matching' then
      if jsonb_typeof(p_content_json->'left_items')<>'array'
         or jsonb_typeof(p_content_json->'right_options')<>'array'
         or jsonb_array_length(p_content_json->'left_items')<2
         or jsonb_array_length(p_content_json->'right_options')<2 then
        raise exception 'Matching questions require at least two items on each side';
      end if;
    elsif v_format='ordering' then
      if jsonb_typeof(p_content_json->'items')<>'array'
         or jsonb_array_length(p_content_json->'items')<2 then
        raise exception 'Ordering questions require at least two items';
      end if;
    elsif v_format='calculation' then
      if jsonb_typeof(p_content_json->'unit')<>'string'
         or length(p_content_json->>'unit')=0
         or jsonb_typeof(v_answer)<>'object'
         or jsonb_typeof(v_answer->'value')<>'number'
         or jsonb_typeof(v_answer->'unit')<>'string'
         or v_answer->>'unit'<>p_content_json->>'unit' then
        raise exception 'Calculation questions require a matching numeric answer and explicit unit';
      end if;
    end if;

    if v_format='mcq' and (
      jsonb_typeof(v_answer)<>'string'
      or not exists(select 1 from jsonb_array_elements(p_content_json->'options') as opts(option)
        where option->>'id'=v_answer#>>'{}')
    ) then
      raise exception 'MCQ answer key must reference a valid option ID';
    elsif v_format='true_false' and (jsonb_typeof(v_answer)<>'string' or v_answer not in ('"true"'::jsonb,'"false"'::jsonb)) then
      raise exception 'True/false answer key must be true or false';
    elsif v_format='multiple_select' and (
      jsonb_typeof(v_answer)<>'array'
      or jsonb_array_length(v_answer)=0
      or (select count(*) from jsonb_array_elements_text(v_answer))<>
         (select count(distinct value) from jsonb_array_elements_text(v_answer) as x(value))
      or exists(select 1 from jsonb_array_elements_text(v_answer) as a(value)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'options') as opts(option) where option->>'id'=a.value))
    ) then
      raise exception 'Multiple-select answer key must contain unique valid option IDs';
    elsif v_format='matching' and (
      jsonb_typeof(v_answer)<>'object'
      or (select count(*) from jsonb_object_keys(v_answer))<>jsonb_array_length(p_content_json->'left_items')
      or exists(select 1 from jsonb_object_keys(v_answer) as answer_keys(key)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'left_items') as left_items(item) where item->>'id'=key))
      or exists(select 1 from jsonb_each_text(v_answer) m
        where not exists(select 1 from jsonb_array_elements(p_content_json->'right_options') as right_options(option) where option->>'id'=m.value))
    ) then
      raise exception 'Matching answer key must map every left item to a valid right option';
    elsif v_format='ordering' and (
      jsonb_typeof(v_answer)<>'array'
      or jsonb_array_length(v_answer)<>jsonb_array_length(p_content_json->'items')
      or (select count(*) from jsonb_array_elements_text(v_answer))<>
         (select count(distinct value) from jsonb_array_elements_text(v_answer) as x(value))
      or exists(select 1 from jsonb_array_elements_text(v_answer) as a(value)
        where not exists(select 1 from jsonb_array_elements(p_content_json->'items') as items(item) where item->>'id'=a.value))
    ) then
      raise exception 'Ordering answer key must contain every item ID exactly once';
    end if;
  end if;

  select coalesce(max(cv.version_number),0)+1 into v_version_number
  from public.content_versions cv where cv.content_item_id=p_content_item_id;
  insert into public.content_versions(
    content_item_id,version_number,status,content_json,rationale,created_by
  ) values(
    p_content_item_id,v_version_number,'draft',p_content_json,p_rationale,actor_id
  ) returning id into v_version_id;

  if v_item_type='question' then
    insert into public.question_answer_keys(content_version_id,answer_key,scoring_rules,evaluator_version)
    values(v_version_id,p_answer_key,coalesce(p_scoring_rules,'{}'::jsonb),p_evaluator_version);
  end if;

  insert into public.content_version_references(content_version_id,clinical_reference_id)
  select v_version_id,unnest(p_reference_ids);

  return v_version_id;
end;
$$;

create or replace function public.submit_content_for_review(p_content_version_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_id uuid;
  v_created_by uuid;
  v_status text;
  v_reference_count integer;
begin
  if actor_id is null or not public.has_role('content_editor') then
    raise exception 'Content editor role required';
  end if;
  select cv.content_item_id,cv.created_by,cv.status into v_item_id,v_created_by,v_status
  from public.content_versions cv where cv.id=p_content_version_id for update;
  if v_item_id is null or v_created_by<>actor_id then
    raise exception 'Only the author can submit their own draft';
  end if;
  if v_status<>'draft' then raise exception 'Only draft content can be submitted for review'; end if;
  if exists(
    select 1 from public.content_review_decisions d
    where d.content_version_id=p_content_version_id
  ) then
    raise exception 'Create a new content version after review feedback';
  end if;
  select count(*) into v_reference_count from public.content_version_references cvr
  where cvr.content_version_id=p_content_version_id;
  if v_reference_count=0 then raise exception 'A clinical reference is required before review'; end if;
  if exists(
    select 1 from public.content_items ci
    where ci.id=v_item_id and ci.item_type='question'
      and not exists(select 1 from public.question_answer_keys qak where qak.content_version_id=p_content_version_id)
  ) then raise exception 'Question answer key is missing'; end if;

  update public.content_versions set status='in_review' where id=p_content_version_id;
  return jsonb_build_object('submitted',true,'content_version_id',p_content_version_id);
end;
$$;

create or replace function public.content_required_review_count(p_content_version_id uuid)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when cv.content_json->>'clinical_risk' in ('high','critical') then 2
    when cv.content_json->>'question_format'='calculation' then 2
    when r.slug='medication-safety-fundamentals' then 2
    else 1
  end
  from public.content_versions cv
  join public.content_items ci on ci.id=cv.content_item_id
  join public.quests q on q.id=ci.quest_id
  join public.levels l on l.id=q.level_id
  join public.regions r on r.id=l.region_id
  where cv.id=p_content_version_id;
$$;
revoke all on function public.content_required_review_count(uuid) from public,anon,authenticated;

create or replace function public.record_content_review_decision(
  p_content_version_id uuid,
  p_decision text,
  p_review_notes text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_reviewer_id uuid := (select auth.uid());
  author_id uuid;
  v_status text;
  required_reviews integer;
  approval_count integer;
begin
  if v_reviewer_id is null or not public.has_role('clinical_reviewer') then
    raise exception 'Clinical reviewer role required';
  end if;
  if p_decision not in ('approved','changes_requested','rejected') then
    raise exception 'Review decision is invalid';
  end if;
  select cv.created_by,cv.status into author_id,v_status
  from public.content_versions cv where cv.id=p_content_version_id for update;
  if author_id is null then raise exception 'Content version not found'; end if;
  if author_id=v_reviewer_id then raise exception 'Authors cannot review their own content'; end if;
  if v_status<>'in_review' then raise exception 'Only submitted content can be reviewed'; end if;
  if exists(
    select 1 from public.content_review_decisions d
    where d.content_version_id=p_content_version_id and d.reviewer_id=v_reviewer_id
  ) then raise exception 'A reviewer may submit only one decision per content version'; end if;

  insert into public.content_review_decisions(content_version_id,reviewer_id,decision,review_notes)
  values(p_content_version_id,v_reviewer_id,p_decision,coalesce(p_review_notes,''));

  if p_decision<>'approved' then
    update public.content_versions set status='draft' where id=p_content_version_id;
    return jsonb_build_object('status','draft','approvals',0,'required',public.content_required_review_count(p_content_version_id));
  end if;

  select count(distinct d.reviewer_id) into approval_count
  from public.content_review_decisions d
  where d.content_version_id=p_content_version_id and d.decision='approved';
  required_reviews:=public.content_required_review_count(p_content_version_id);

  if approval_count>=required_reviews then
    update public.content_versions set status='reviewed' where id=p_content_version_id;
    return jsonb_build_object('status','reviewed','approvals',approval_count,'required',required_reviews);
  end if;
  return jsonb_build_object('status','in_review','approvals',approval_count,'required',required_reviews);
end;
$$;

create or replace function public.publish_content_version(p_content_version_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_item_id uuid;
  v_status text;
  v_required_reviews integer;
  v_approval_count integer;
begin
  if actor_id is null or not (public.has_role('publisher') or public.has_role('administrator')) then
    raise exception 'Publisher role required';
  end if;
  select cv.content_item_id,cv.status into v_item_id,v_status
  from public.content_versions cv where cv.id=p_content_version_id for update;
  if v_item_id is null or v_status<>'reviewed' then
    raise exception 'Only independently reviewed content can be published';
  end if;
  if exists(
    select 1 from public.content_versions cv
    where cv.content_item_id=v_item_id and cv.version_number>(
      select current_version.version_number from public.content_versions current_version
      where current_version.id=p_content_version_id
    )
  ) then raise exception 'Only the latest content version can be published'; end if;

  v_required_reviews:=public.content_required_review_count(p_content_version_id);
  select count(distinct d.reviewer_id) into v_approval_count
  from public.content_review_decisions d
  where d.content_version_id=p_content_version_id and d.decision='approved';
  if v_approval_count<v_required_reviews then raise exception 'Required independent approvals are missing'; end if;
  if not exists(select 1 from public.content_version_references cvr where cvr.content_version_id=p_content_version_id) then
    raise exception 'At least one clinical reference is required';
  end if;
  if exists(
    select 1 from public.content_items ci where ci.id=v_item_id and ci.item_type='question'
      and not exists(select 1 from public.question_answer_keys qak where qak.content_version_id=p_content_version_id)
  ) then raise exception 'Question answer key is missing'; end if;

  update public.content_versions
  set status='published',published_at=now()
  where id=p_content_version_id;
  return jsonb_build_object('published',true,'content_version_id',p_content_version_id);
end;
$$;

create or replace function public.publish_level_bundle(p_level_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := (select auth.uid());
  v_status text;
  v_quest_count integer;
  v_published_quest_count integer;
  v_item_count integer;
  v_published_item_count integer;
begin
  if actor_id is null or not (public.has_role('publisher') or public.has_role('administrator')) then
    raise exception 'Publisher role required';
  end if;
  select l.publication_status into v_status
  from public.levels l where l.id=p_level_id for update;
  if v_status is distinct from 'draft' then raise exception 'Only draft levels can be published'; end if;
  if not exists(
    select 1 from public.levels l
    join public.regions r on r.id=l.region_id
    join public.worlds w on w.id=r.world_id
    where l.id=p_level_id and r.publication_status='published' and w.publication_status='published'
  ) then raise exception 'The parent region and world must be published'; end if;

  select count(*) into v_quest_count from public.quests q where q.level_id=p_level_id;
  if v_quest_count=0 then raise exception 'A level requires at least one quest'; end if;

  if exists(
    select 1 from public.quests q
    where q.level_id=p_level_id and not exists(
      select 1 from public.content_items ci where ci.quest_id=q.id
    )
  ) then raise exception 'Every quest requires content items'; end if;

  if exists(
    select 1 from public.quests q
    where q.level_id=p_level_id and not exists(
      select 1 from public.content_items ci
      where ci.quest_id=q.id and ci.item_type='question' and ci.is_required
    )
  ) then raise exception 'Every quest requires at least one required question'; end if;

  if exists(
    select 1 from public.content_items ci
    join public.quests q on q.id=ci.quest_id
    where q.level_id=p_level_id and not exists(
      select 1 from public.content_versions cv
      where cv.content_item_id=ci.id and cv.status='published'
        and cv.version_number=(select max(latest.version_number) from public.content_versions latest where latest.content_item_id=ci.id)
    )
  ) then raise exception 'Every content item requires a published latest version'; end if;

  if exists(
    select 1 from public.content_items ci
    join public.quests q on q.id=ci.quest_id
    where q.level_id=p_level_id and ci.item_type='question'
      and not exists(
        select 1 from public.content_versions cv
        join public.question_answer_keys qak on qak.content_version_id=cv.id
        where cv.content_item_id=ci.id and cv.status='published'
          and cv.version_number=(select max(latest.version_number) from public.content_versions latest where latest.content_item_id=ci.id)
      )
  ) then raise exception 'Every published question requires a private answer key'; end if;

  update public.levels set publication_status='published' where id=p_level_id;
  update public.quests set publication_status='published' where level_id=p_level_id;
  get diagnostics v_published_quest_count=row_count;
  return jsonb_build_object('published',true,'quests_published',v_published_quest_count);
end;
$$;


-- Staff need to inspect draft catalogue records while learners see published paths only.
drop policy if exists worlds_staff_read on public.worlds;
create policy worlds_staff_read on public.worlds
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists regions_staff_read on public.regions;
create policy regions_staff_read on public.regions
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists levels_staff_read on public.levels;
create policy levels_staff_read on public.levels
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists quests_staff_read on public.quests;
create policy quests_staff_read on public.quests
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists learning_topics_staff_read on public.learning_topics;
create policy learning_topics_staff_read on public.learning_topics
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);
drop policy if exists quest_topics_staff_read on public.quest_topics;
create policy quest_topics_staff_read on public.quest_topics
for select to authenticated using (
  public.has_role('content_editor') or public.has_role('clinical_reviewer')
  or public.has_role('publisher') or public.has_role('administrator')
);

-- Authors may see review outcomes for their own versions, but never other authors' notes.
drop policy if exists content_review_decisions_author_read on public.content_review_decisions;
create policy content_review_decisions_author_read on public.content_review_decisions
for select to authenticated using (
  exists(
    select 1 from public.content_versions cv
    where cv.id=content_version_id and cv.created_by=(select auth.uid())
  )
);

revoke all on function public.create_content_quest(uuid,text,text,text,text,integer,uuid[]) from public,anon;
revoke all on function public.create_content_item(uuid,text,text,integer,boolean) from public,anon;
revoke all on function public.create_clinical_reference(text,text,text,text,date,date,text) from public,anon;
revoke all on function public.create_content_version(uuid,jsonb,text,jsonb,jsonb,text,uuid[]) from public,anon;
revoke all on function public.submit_content_for_review(uuid) from public,anon;
revoke all on function public.record_content_review_decision(uuid,text,text) from public,anon;
revoke all on function public.publish_content_version(uuid) from public,anon;
revoke all on function public.publish_level_bundle(uuid) from public,anon;

grant execute on function public.create_content_quest(uuid,text,text,text,text,integer,uuid[]) to authenticated;
grant execute on function public.create_content_item(uuid,text,text,integer,boolean) to authenticated;
grant execute on function public.create_clinical_reference(text,text,text,text,date,date,text) to authenticated;
grant execute on function public.create_content_version(uuid,jsonb,text,jsonb,jsonb,text,uuid[]) to authenticated;
grant execute on function public.submit_content_for_review(uuid) to authenticated;
grant execute on function public.record_content_review_decision(uuid,text,text) to authenticated;
grant execute on function public.publish_content_version(uuid) to authenticated;
grant execute on function public.publish_level_bundle(uuid) to authenticated;

commit;
