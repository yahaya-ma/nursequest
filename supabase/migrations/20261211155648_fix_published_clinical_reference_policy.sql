begin;

-- Fix the learner-facing reference policy: the foreign key belongs to the
-- clinical_references row, not to the content_versions row.
drop policy if exists clinical_references_read_published on public.clinical_references;
create policy clinical_references_read_published
on public.clinical_references
for select
to authenticated
using (
  exists (
    select 1
    from public.content_version_references cvr
    join public.content_versions cv
      on cv.id = cvr.content_version_id
    join public.content_items ci
      on ci.id = cv.content_item_id
    join public.quests q
      on q.id = ci.quest_id
    join public.levels l
      on l.id = q.level_id
    join public.regions r
      on r.id = l.region_id
    join public.worlds w
      on w.id = r.world_id
    where cvr.clinical_reference_id = clinical_references.id
      and cv.status = 'published'
      and q.publication_status = 'published'
      and l.publication_status = 'published'
      and r.publication_status = 'published'
      and w.publication_status = 'published'
  )
);

commit;
