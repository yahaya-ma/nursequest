\set ON_ERROR_STOP on

-- Seed a CI-only editor identity so mapping tests can run before publication fixtures.
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES ('00000000-0000-4000-8000-000000000002','editor@nursequest.test',now(),'{"display_name":"CI Content Editor"}')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000002','content_editor')
ON CONFLICT DO NOTHING;

-- The clean CI schema contains the published curriculum shell but not the
-- manually authored production quests. Promote its single draft fixture quest
-- for each already-published level, then seed a quest only where none exists.
UPDATE public.quests q
SET publication_status='published'
FROM public.levels l
WHERE l.id=q.level_id AND l.publication_status='published' AND q.publication_status IS DISTINCT FROM 'published';

INSERT INTO public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
SELECT l.id,'ci-published-quest-'||l.slug,'CI published quest: '||l.title,
       'Disposable fixture representing the existing published quest invariant.',
       'lesson',1,'published'
FROM public.levels l
JOIN public.regions r ON r.id=l.region_id
WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals')
  AND l.publication_status='published'
  AND NOT EXISTS (SELECT 1 FROM public.quests q WHERE q.level_id=l.id);

SELECT l.slug,l.publication_status,count(q.id) AS quest_count,count(q.id) FILTER (WHERE q.publication_status='published') AS published_quest_count
FROM public.levels l JOIN public.regions r ON r.id=l.region_id LEFT JOIN public.quests q ON q.level_id=l.id
WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals')
GROUP BY l.id,l.slug,l.publication_status ORDER BY l.slug;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',false);
CREATE TEMP TABLE ci_foundations_map_first AS SELECT public.ensure_foundations_quest_map() result;
CREATE TEMP TABLE ci_foundations_map_second AS SELECT public.ensure_foundations_quest_map() result;
DO $body$
DECLARE a jsonb:=(SELECT result FROM ci_foundations_map_first); b jsonb:=(SELECT result FROM ci_foundations_map_second);
 levels_count integer; quests_count integer; duplicates integer; level_one_quest_count integer;
BEGIN
 IF (a->>'mapped_levels')::integer<>12 OR (b->>'mapped_levels')::integer<>12 THEN RAISE EXCEPTION 'Expected 12 mapped levels'; END IF;
 SELECT count(*) INTO levels_count FROM public.levels l JOIN public.regions r ON r.id=l.region_id
 WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals');
 SELECT count(*) INTO quests_count FROM public.quests q JOIN public.levels l ON l.id=q.level_id JOIN public.regions r ON r.id=l.region_id
 WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals');
 SELECT count(*) INTO duplicates FROM (SELECT q.level_id FROM public.quests q JOIN public.levels l ON l.id=q.level_id
 JOIN public.regions r ON r.id=l.region_id WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals')
 GROUP BY q.level_id HAVING count(*)>1) d;
 SELECT count(*) INTO level_one_quest_count FROM public.quests q JOIN public.levels l ON l.id=q.level_id WHERE l.slug='vital-signs-patient-assessment';
 IF levels_count<>12 OR quests_count<>12 OR duplicates<>0 OR level_one_quest_count<>1 THEN
  RAISE EXCEPTION 'Quest mapping invariant failed: levels %, quests %, duplicate levels %, Level 1 quests %',levels_count,quests_count,duplicates,level_one_quest_count;
 END IF;
 IF a->'quests'->0->>'package_level_slug'<>'purpose-of-patient-assessment' THEN RAISE EXCEPTION 'Level 1 canonical slug alias missing'; END IF;
END;
$body$;
CREATE TEMP TABLE ci_foundations_refs_first AS SELECT public.upsert_foundations_clinical_references(
 '[{"key":"CI_FOUNDATIONS_REF","title":"CI Foundations Reference","issuing_organization":"CI Standards","jurisdiction":"CI only","source_url":"https://example.org/ci-foundations-reference","publication_date":"2025-01-01","updated_date":"2026-01-01","supports":["test mapping"],"localisation_caution":"Test only."}]'::jsonb) result;
CREATE TEMP TABLE ci_foundations_refs_second AS SELECT public.upsert_foundations_clinical_references(
 '[{"key":"CI_FOUNDATIONS_REF","title":"CI Foundations Reference","issuing_organization":"CI Standards","jurisdiction":"CI only","source_url":"https://example.org/ci-foundations-reference"}]'::jsonb) result;
DO $body$
DECLARE a uuid:=((SELECT result->'references'->0->>'clinical_reference_id' FROM ci_foundations_refs_first))::uuid;
 b uuid:=((SELECT result->'references'->0->>'clinical_reference_id' FROM ci_foundations_refs_second))::uuid; n integer;
BEGIN
 SELECT count(*) INTO n FROM public.clinical_references WHERE source_url='https://example.org/ci-foundations-reference';
 IF a IS DISTINCT FROM b OR n<>1 THEN RAISE EXCEPTION 'Clinical reference upsert is not idempotent'; END IF;
END;
$body$;

-- The lesson bundle importer resolves an existing mapped draft quest and
-- persists its reference without creating a public answer-key row.
SELECT public.create_content_lesson_bundle(
  (
    SELECT (entry->>'quest_id')::uuid
    FROM ci_foundations_map_first,
         jsonb_array_elements(result->'quests') entry
    WHERE entry->>'level_slug'='patient-identification-and-preparation'
  ),
  jsonb_build_array(jsonb_build_object(
    'slug','ci-foundations-import-lesson',
    'sort_order',1,
    'item_type','lesson',
    'is_required',true,
    'content_json','{"schema_version":1,"title":"CI Foundations lesson","body":"A test-only lesson used to verify the controlled package import workflow."}'::jsonb,
    'rationale','CI fixture rationale for lesson package import.',
    'reference_ids',jsonb_build_array(
      (SELECT (result->'references'->0->>'clinical_reference_id') FROM ci_foundations_refs_first)
    )
  ))
);

DO $body$
DECLARE v_quest uuid; item_count integer; draft_count integer;
BEGIN
 SELECT (entry->>'quest_id')::uuid INTO v_quest
 FROM ci_foundations_map_first,jsonb_array_elements(result->'quests') entry
 WHERE entry->>'level_slug'='patient-identification-and-preparation';
 SELECT count(*) INTO item_count FROM public.content_items
 WHERE quest_id=v_quest AND slug='ci-foundations-import-lesson' AND item_type='lesson';
 SELECT count(*) INTO draft_count FROM public.content_versions cv
 JOIN public.content_items ci ON ci.id=cv.content_item_id
 WHERE ci.quest_id=v_quest AND ci.slug='ci-foundations-import-lesson' AND cv.status='draft';
 IF item_count<>1 OR draft_count<>1 THEN
  RAISE EXCEPTION 'Foundations lesson import failed: item %, draft version %',item_count,draft_count;
 END IF;
END;
$body$;

RESET ROLE;

-- Verify private-key absence as the database owner; authenticated cannot SELECT this table.
DO $body$
DECLARE key_count integer;
BEGIN
 SELECT count(*) INTO key_count FROM public.question_answer_keys qak
 JOIN public.content_versions cv ON cv.id=qak.content_version_id
 JOIN public.content_items ci ON ci.id=cv.content_item_id
 WHERE ci.slug='ci-foundations-import-lesson';
 IF key_count<>0 THEN RAISE EXCEPTION 'Lesson import unexpectedly created private answer keys'; END IF;
END;
$body$;
