begin;

-- Publish the Foundations Realm map shell only. No clinical lessons or quests are
-- published by this migration; those require the separate clinical review workflow.
update public.worlds
set publication_status='published'
where slug='foundations-realm' and publication_status='draft';

update public.regions
set publication_status='published'
where world_id=(select id from public.worlds where slug='foundations-realm')
  and slug in (
    'vital-signs-patient-assessment',
    'infection-prevention-control',
    'basic-nursing-procedures',
    'medication-safety-fundamentals'
  )
  and publication_status='draft';

commit;
