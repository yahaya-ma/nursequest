\set ON_ERROR_STOP on
-- This test runs only against the disposable CI Postgres service.
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES ('00000000-0000-4000-8000-000000000031','ci-atomic-import-editor@nursequest.test',now(),'{"display_name":"CI Atomic Import Editor"}')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000031','content_editor')
ON CONFLICT DO NOTHING;
-- Isolate this disposable fixture from any earlier publication test.
-- The package-mapping RPC requires published levels to have a published quest;
-- this rollback test instead exercises the draft import path.
UPDATE public.levels SET publication_status='draft'
WHERE slug='vital-signs-patient-assessment';
UPDATE public.quests q SET publication_status='draft'
FROM public.levels l
WHERE q.level_id=l.id AND l.slug='vital-signs-patient-assessment';
UPDATE public.quests q
SET publication_status='published'
FROM public.levels l
WHERE q.level_id=l.id
  AND l.slug='vital-signs-patient-assessment'
  AND l.publication_status='published';
INSERT INTO public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
SELECT l.id,'ci-atomic-published-map-quest','CI published map quest',
 'Disposable published mapping fixture for atomic import rollback testing.',
 'lesson',1,'published'
FROM public.levels l
WHERE l.slug='vital-signs-patient-assessment'
  AND l.publication_status='published'
  AND NOT EXISTS(SELECT 1 FROM public.quests q WHERE q.level_id=l.id);
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000031',false);

DO $$
DECLARE
  before_quests integer;
  after_quests integer;
  before_refs integer;
  after_refs integer;
  payload_refs jsonb;
  bad_lesson jsonb;
  bad_questions jsonb;
BEGIN
  SELECT count(*) INTO before_quests FROM public.quests;
  SELECT count(*) INTO before_refs FROM public.clinical_references;
  payload_refs:=jsonb_build_array(jsonb_build_object(
    'key','CI_ATOMIC_ROLLBACK_REF',
    'title','CI Atomic Import Reference',
    'issuing_organization','CI Test Standards',
    'jurisdiction','CI-only',
    'source_url','https://example.org/ci-atomic-rollback-reference',
    'publication_date','2025',
    'accessed_on','2026-12-12',
    'supports',jsonb_build_array('transaction rollback test')
  ));
  bad_lesson:=jsonb_build_object(
    'slug','ci-atomic-rollback-lesson',
    'sort_order',1,
    'item_type','lesson',
    'content_json',jsonb_build_object('title','Atomic rollback lesson','body','Disposable test lesson body.'),
    'rationale','This disposable test rationale is long enough.',
    'reference_keys',jsonb_build_array('CI_ATOMIC_ROLLBACK_REF')
  );
  bad_questions:=jsonb_build_array(jsonb_build_object(
    'slug','ci-atomic-rollback-question',
    'sort_order',2,
    'item_type','question',
    'content_json','{}'::jsonb,
    'rationale','This disposable test rationale is long enough.',
    'answer_key',jsonb_build_object('answer','a'),
    'scoring_rules','{}'::jsonb,
    'reference_keys',jsonb_build_array('CI_ATOMIC_ROLLBACK_REF')
  ));
  BEGIN
    PERFORM public.import_foundations_assessment_package(
      'vital-signs-patient-assessment','purpose-of-patient-assessment',
      payload_refs,bad_lesson,bad_questions
    );
    RAISE EXCEPTION 'Expected invalid assessment bundle to fail';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM NOT LIKE '%Lesson content requires a title or heading%'
       AND SQLERRM NOT LIKE '%question%' THEN
      RAISE;
    END IF;
  END;
  SELECT count(*) INTO after_quests FROM public.quests;
  SELECT count(*) INTO after_refs FROM public.clinical_references;
  IF after_quests<>before_quests THEN
    RAISE EXCEPTION 'Failed package import left quest mapping rows behind: before %, after %',before_quests,after_quests;
  END IF;
  IF after_refs<>before_refs THEN
    RAISE EXCEPTION 'Failed package import left orphan clinical references behind: before %, after %',before_refs,after_refs;
  END IF;
  IF EXISTS(SELECT 1 FROM public.clinical_references WHERE source_url='https://example.org/ci-atomic-rollback-reference') THEN
    RAISE EXCEPTION 'Failed package import retained its newly registered reference';
  END IF;
END;
$$;
RESET ROLE;
