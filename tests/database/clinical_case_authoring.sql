\set ON_ERROR_STOP on
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES ('00000000-0000-4000-8000-000000000006','case-editor@nursequest.test',now(),'{"display_name":"CI Case Editor"}');
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000006','content_editor');
CREATE TEMP TABLE ci_case_ids(kind text primary key,id uuid not null);
GRANT ALL ON ci_case_ids TO authenticated;

-- The governance test publishes temperature-and-pulse earlier in this CI run.
-- Give this test its own isolated draft level instead of reopening published content.
INSERT INTO public.levels(region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status)
SELECT r.id,'ci-clinical-case-authoring-level','CI clinical case authoring level',
       'Disposable draft level for the clinical case authoring regression.',99,1,'{}'::jsonb,'draft'
FROM public.regions r WHERE r.slug='vital-signs-patient-assessment';
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000006',false);
INSERT INTO ci_case_ids VALUES ('quest',public.create_content_quest(
 (SELECT id FROM public.levels WHERE slug='ci-clinical-case-authoring-level'),
 'ci-case-authoring-quest','CI case authoring fixture','Disposable case authoring test quest.',
 'practice',90,'{}'::uuid[]));
INSERT INTO ci_case_ids VALUES ('reference',public.create_clinical_reference(
 'CI Case Reference','CI Standards Organization','Test jurisdiction','https://example.org/ci-case-reference',
 date '2025-01-01',date '2026-01-01','Fixture only; not clinical teaching content.'));
DO $$
DECLARE result jsonb; case_id uuid; decision_id uuid; version_id uuid;
BEGIN
 result:=public.create_clinical_case_bundle(
  (SELECT id FROM ci_case_ids WHERE kind='quest'),'ci-respiratory-case',1,
  '{"schema_version":1,"title":"CI respiratory case","case_summary":"A fictional adult patient has a new change in breathing pattern.","patient_context":"Fictional adult inpatient; no real patient is represented.","presenting_concern":"New breathlessness requiring prompt assessment.","history":["The patient reports a change from baseline."],"assessment_findings":[{"label":"Respiratory effort","value":"New increased effort"}],"case_safety_note":"Educational simulation only; follow local escalation policy."}'::jsonb,
  ARRAY[(SELECT id FROM ci_case_ids WHERE kind='reference')],
  jsonb_build_array(jsonb_build_object(
   'item_type','question','slug','ci-respiratory-decision-01','sort_order',2,'is_required',true,
   'rationale','Prompt assessment and escalation are required when new deterioration is identified.',
   'reference_ids',jsonb_build_array((SELECT id FROM ci_case_ids WHERE kind='reference')),
   'content_json','{"schema_version":1,"question_format":"mcq","prompt":"What is the safest immediate response?","options":[{"id":"a","text":"Assess and escalate using local policy"},{"id":"b","text":"Wait until the next routine round"}],"explanation":"New deterioration requires prompt assessment."}'::jsonb,
   'answer_key','{"answer":"a"}'::jsonb
  )));
 IF result->>'case_status'<>'draft' OR (result->>'decision_point_count')::integer<>1 THEN
  RAISE EXCEPTION 'Case bundle result did not report expected draft items';
 END IF;
 case_id:=(result->>'case_content_item_id')::uuid;
 decision_id:=(result->'decision_points'->0->>'content_item_id')::uuid;
 version_id:=(result->'decision_points'->0->>'content_version_id')::uuid;
 IF (SELECT item_type FROM public.content_items WHERE id=case_id)<>'clinical_case' THEN RAISE EXCEPTION 'Case brief was not stored as clinical_case'; END IF;
 IF (SELECT item_type FROM public.content_items WHERE id=decision_id)<>'question' THEN RAISE EXCEPTION 'Decision point was not stored as a separate question'; END IF;
 IF (SELECT status FROM public.content_versions WHERE content_item_id=case_id)<>'draft' THEN RAISE EXCEPTION 'Case brief must remain draft'; END IF;
END;
$$;
DO $$
DECLARE before_count integer; after_count integer;
BEGIN
 SELECT count(*) INTO before_count FROM public.content_items WHERE quest_id=(SELECT id FROM ci_case_ids WHERE kind='quest');
 BEGIN
  PERFORM public.create_clinical_case_bundle(
   (SELECT id FROM ci_case_ids WHERE kind='quest'),'ci-invalid-case',3,
   '{"title":"Missing required fields"}'::jsonb,
   ARRAY[(SELECT id FROM ci_case_ids WHERE kind='reference')],
   jsonb_build_array(jsonb_build_object(
    'slug','ci-invalid-decision',
    'sort_order',4,
    'content_json','{}'::jsonb,
    'answer_key',jsonb_build_object('answer','a'),
    'rationale','This rationale is sufficiently long.',
    'reference_ids',jsonb_build_array((SELECT id FROM ci_case_ids WHERE kind='reference'))
   )));
  RAISE EXCEPTION 'Expected malformed clinical case to be rejected';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM<>'Clinical case brief is missing required structured fields' THEN RAISE; END IF;
 END;
 SELECT count(*) INTO after_count FROM public.content_items WHERE quest_id=(SELECT id FROM ci_case_ids WHERE kind='quest');
 IF after_count<>before_count THEN RAISE EXCEPTION 'Rejected clinical case created partial content rows'; END IF;
 BEGIN
  PERFORM public.create_clinical_case_bundle(
   (SELECT id FROM ci_case_ids WHERE kind='quest'),'ci-slug-collision-case',5,
   '{"schema_version":1,"title":"Valid case title","case_summary":"A sufficiently detailed fictional case summary for the slug collision test.","patient_context":"Fictional adult inpatient.","presenting_concern":"A change requiring assessment.","history":["Relevant fictional history."],"assessment_findings":[{"label":"Finding","value":"Observed"}],"case_safety_note":"Educational simulation only; follow local policy."}'::jsonb,
   ARRAY[(SELECT id FROM ci_case_ids WHERE kind='reference')],
   jsonb_build_array(jsonb_build_object(
    'slug','ci-slug-collision-case',
    'sort_order',6,
    'content_json','{"schema_version":1,"question_format":"mcq","prompt":"Choose the safest response.","options":[{"id":"a","text":"Assess promptly"},{"id":"b","text":"Ignore the change"}]}'::jsonb,
    'answer_key','{"answer":"a"}'::jsonb,
    'rationale','A new change requires prompt assessment and escalation.',
    'reference_ids',jsonb_build_array((SELECT id FROM ci_case_ids WHERE kind='reference'))
   )));
  RAISE EXCEPTION 'Expected in-bundle case/decision slug collision to be rejected';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM<>'A clinical case decision point has invalid fields or missing references' THEN RAISE; END IF;
 END;
 SELECT count(*) INTO after_count FROM public.content_items WHERE quest_id=(SELECT id FROM ci_case_ids WHERE kind='quest');
 IF after_count<>before_count THEN RAISE EXCEPTION 'Slug-collision rejection created partial content rows'; END IF;
END;
$$;
RESET ROLE;
-- Inspect protected answer keys and reference links as the database owner,
-- because editor-facing SELECT policies intentionally restrict these tables.
DO $$
BEGIN
 IF NOT EXISTS (
   SELECT 1
   FROM public.content_items ci
   JOIN public.content_versions cv ON cv.content_item_id=ci.id
   JOIN public.content_version_references cvr ON cvr.content_version_id=cv.id
   WHERE ci.slug='ci-respiratory-decision-01'
     AND cvr.clinical_reference_id=(SELECT id FROM ci_case_ids WHERE kind='reference')
 ) THEN
   RAISE EXCEPTION 'Decision point-specific clinical reference was not stored';
 END IF;
END;
$$;
-- Inspect private answer keys as the database owner, not as a learner/editor.
DO $$
BEGIN
 IF NOT EXISTS (
   SELECT 1 FROM public.question_answer_keys qak
   JOIN public.content_items ci ON ci.id=(SELECT content_item_id FROM public.content_versions WHERE id=qak.content_version_id)
   WHERE ci.slug='ci-respiratory-decision-01'
     AND qak.answer_key='{"answer":"a"}'::jsonb
 ) THEN
   RAISE EXCEPTION 'Decision point private answer key was not stored';
 END IF;
END;
$$;
DO $$
BEGIN
 IF has_function_privilege('anon','public.create_clinical_case_bundle(uuid,text,integer,jsonb,uuid[],jsonb,text)','EXECUTE') THEN
  RAISE EXCEPTION 'Anonymous role must not execute clinical case authoring';
 END IF;
 IF NOT has_function_privilege('authenticated','public.create_clinical_case_bundle(uuid,text,integer,jsonb,uuid[],jsonb,text)','EXECUTE') THEN
  RAISE EXCEPTION 'Authenticated role must execute the role-checked authoring RPC';
 END IF;
END;
$$;
