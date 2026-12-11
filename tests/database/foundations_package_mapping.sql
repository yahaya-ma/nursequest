\set ON_ERROR_STOP on
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',false);
CREATE TEMP TABLE ci_foundations_map_first AS SELECT public.ensure_foundations_quest_map() result;
CREATE TEMP TABLE ci_foundations_map_second AS SELECT public.ensure_foundations_quest_map() result;
DO $body$
DECLARE a jsonb:=(SELECT result FROM ci_foundations_map_first); b jsonb:=(SELECT result FROM ci_foundations_map_second);
 levels_count integer; quests_count integer; duplicates integer; legacy_count integer;
BEGIN
 IF (a->>'mapped_levels')::integer<>12 OR (b->>'mapped_levels')::integer<>12 THEN RAISE EXCEPTION 'Expected 12 mapped levels'; END IF;
 SELECT count(*) INTO levels_count FROM public.levels l JOIN public.regions r ON r.id=l.region_id
 WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals');
 SELECT count(*) INTO quests_count FROM public.quests q JOIN public.levels l ON l.id=q.level_id JOIN public.regions r ON r.id=l.region_id
 WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals');
 SELECT count(*) INTO duplicates FROM (SELECT q.level_id FROM public.quests q JOIN public.levels l ON l.id=q.level_id
 JOIN public.regions r ON r.id=l.region_id WHERE r.slug IN ('vital-signs-patient-assessment','infection-prevention-control','basic-nursing-procedures','medication-safety-fundamentals')
 GROUP BY q.level_id HAVING count(*)>1) d;
 SELECT count(*) INTO legacy_count FROM public.quests WHERE slug='patient-assessment-intro';
 IF levels_count<>12 OR quests_count<>12 OR duplicates<>0 OR legacy_count<>1 THEN
  RAISE EXCEPTION 'Quest mapping invariant failed: levels %, quests %, duplicate levels %, legacy quest %',levels_count,quests_count,duplicates,legacy_count;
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
RESET ROLE;
