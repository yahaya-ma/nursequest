\set ON_ERROR_STOP on
-- Disposable CI-only exact-payload replay tests. A discarded first response
-- models a client timeout after the server committed successfully.
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES ('00000000-0000-4000-8000-000000000032','ci-import-receipt-editor@nursequest.test',now(),'{"display_name":"CI Receipt Editor"}')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000032','content_editor')
ON CONFLICT DO NOTHING;
CREATE TEMP TABLE ci_import_replay_results(kind text,attempt integer,result jsonb);
GRANT ALL ON ci_import_replay_results TO authenticated;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000032',false);

DO $$
DECLARE
 refs jsonb:=jsonb_build_array(jsonb_build_object(
  'key','CI_RECEIPT_SHARED_REF','title','CI Receipt Reference',
  'issuing_organization','CI Test Standards','jurisdiction','CI-only',
  'source_url','https://example.org/ci-import-receipt-reference',
  'publication_date','2025','accessed_on','2026-12-12',
  'supports',jsonb_build_array('receipt replay test')
 ));
 lesson jsonb:=jsonb_build_object(
  'slug','ci-receipt-replay-lesson','sort_order',50,'item_type','lesson','is_required',true,
  'content_json',jsonb_build_object('schema_version',1,'title','Receipt replay lesson',
    'body','A disposable lesson used to prove exact-payload replay after a lost response.'),
  'rationale','Disposable test rationale for exact-payload lesson replay.',
  'reference_keys',jsonb_build_array('CI_RECEIPT_SHARED_REF')
 );
 first_result jsonb; replay_result jsonb; changed_lesson jsonb;
 case_content jsonb:='{"schema_version":1,"title":"CI receipt case","case_summary":"A fictional patient presents with a change that requires prompt nursing assessment.","patient_context":"Fictional adult inpatient; no real patient is represented.","presenting_concern":"A new change from the patient baseline.","history":["Fictional history for replay test."],"assessment_findings":[{"label":"Observation","value":"New change reported"}],"case_safety_note":"Educational simulation only; follow local escalation policy."}'::jsonb;
 decision jsonb;
 case_result jsonb; case_replay jsonb;
BEGIN
 -- LESSON: deliberately discard the first successful response (simulated
 -- network timeout), then submit the exact same payload.
 first_result:=public.import_foundations_lesson_package(
  'vital-signs-patient-assessment','purpose-of-patient-assessment',refs,lesson
 );
 INSERT INTO ci_import_replay_results VALUES('lesson',1,first_result);
 replay_result:=public.import_foundations_lesson_package(
  'vital-signs-patient-assessment','purpose-of-patient-assessment',refs,lesson
 );
 INSERT INTO ci_import_replay_results VALUES('lesson',2,replay_result);
 IF coalesce((first_result->>'replayed')::boolean,true)<>false
    OR coalesce((replay_result->>'replayed')::boolean,false)<>true
    OR first_result->>'receipt_id' IS DISTINCT FROM replay_result->>'receipt_id'
    OR first_result->'items' IS DISTINCT FROM replay_result->'items' THEN
   RAISE EXCEPTION 'Lesson exact-payload retry did not return the original import receipt';
 END IF;

 -- Same natural key with changed payload must not be treated as a replay.
 changed_lesson:=lesson||jsonb_build_object('content_json',
  lesson->'content_json'||jsonb_build_object('body','Changed content must not be silently replayed.'));
 BEGIN
  PERFORM public.import_foundations_lesson_package(
   'vital-signs-patient-assessment','purpose-of-patient-assessment',refs,changed_lesson
  );
  RAISE EXCEPTION 'Changed lesson payload unexpectedly imported';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM NOT ILIKE '%already exists%' AND SQLERRM NOT ILIKE '%different%' THEN RAISE; END IF;
 END;

 decision:=jsonb_build_array(jsonb_build_object(
  'item_type','question','slug','ci-receipt-case-decision-01','sort_order',61,'is_required',true,
  'rationale','A new patient change requires prompt assessment and escalation according to policy.',
  'reference_keys',jsonb_build_array('CI_RECEIPT_SHARED_REF'),
  'content_json','{"schema_version":1,"question_format":"mcq","prompt":"What is the safest response?","options":[{"id":"a","text":"Assess promptly and escalate using local policy"},{"id":"b","text":"Wait until the next routine round"}],"explanation":"A new change requires prompt assessment."}'::jsonb,
  'answer_key','{"answer":"a"}'::jsonb,'scoring_rules','{}'::jsonb
 ));
 -- CASE: first response is likewise intentionally treated as lost.
 case_result:=public.import_foundations_clinical_case_package(
  'vital-signs-patient-assessment','vital-signs-patient-assessment',refs,
  'ci-receipt-case-01',60,case_content,
  jsonb_build_array('CI_RECEIPT_SHARED_REF'),decision,'format-evaluators-v1'
 );
 INSERT INTO ci_import_replay_results VALUES('clinical_case',1,case_result);
 case_replay:=public.import_foundations_clinical_case_package(
  'vital-signs-patient-assessment','vital-signs-patient-assessment',refs,
  'ci-receipt-case-01',60,case_content,
  jsonb_build_array('CI_RECEIPT_SHARED_REF'),decision,'format-evaluators-v1'
 );
 INSERT INTO ci_import_replay_results VALUES('clinical_case',2,case_replay);
 IF coalesce((case_result->>'replayed')::boolean,true)<>false
    OR coalesce((case_replay->>'replayed')::boolean,false)<>true
    OR case_result->>'receipt_id' IS DISTINCT FROM case_replay->>'receipt_id'
    OR case_result->>'case_content_item_id' IS DISTINCT FROM case_replay->>'case_content_item_id'
    OR case_result->'decision_points' IS DISTINCT FROM case_replay->'decision_points' THEN
   RAISE EXCEPTION 'Clinical-case exact-payload retry did not return the original import receipt';
 END IF;
END;
$$;
RESET ROLE;

-- Owner-only reconciliation checks: one receipt and one set of rows per package;
-- receipt table itself is inaccessible to authenticated and anon.
DO $$
DECLARE n integer;
BEGIN
 SELECT count(*) INTO n FROM public.foundation_import_receipts
 WHERE actor_id='00000000-0000-4000-8000-000000000032' AND import_kind='lesson';
 IF n<>1 THEN RAISE EXCEPTION 'Expected one protected lesson receipt, found %',n; END IF;
 SELECT count(*) INTO n FROM public.foundation_import_receipts
 WHERE actor_id='00000000-0000-4000-8000-000000000032' AND import_kind='clinical_case';
 IF n<>1 THEN RAISE EXCEPTION 'Expected one protected case receipt, found %',n; END IF;
 SELECT count(*) INTO n FROM public.content_items WHERE slug='ci-receipt-replay-lesson';
 IF n<>1 THEN RAISE EXCEPTION 'Lesson replay created duplicate content items: %',n; END IF;
 SELECT count(*) INTO n FROM public.content_items WHERE slug IN ('ci-receipt-case-01','ci-receipt-case-decision-01');
 IF n<>2 THEN RAISE EXCEPTION 'Case replay created duplicate case/decision items: %',n; END IF;
 SELECT count(*) INTO n FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id
 WHERE ci.slug IN ('ci-receipt-replay-lesson','ci-receipt-case-01','ci-receipt-case-decision-01');
 IF n<>3 THEN RAISE EXCEPTION 'Replay created duplicate content versions: %',n; END IF;
 SELECT count(*) INTO n FROM public.question_answer_keys qak
 JOIN public.content_versions cv ON cv.id=qak.content_version_id
 JOIN public.content_items ci ON ci.id=cv.content_item_id
 WHERE ci.slug='ci-receipt-case-decision-01';
 IF n<>1 THEN RAISE EXCEPTION 'Case replay created duplicate private answer keys: %',n; END IF;
 IF has_table_privilege('authenticated','public.foundation_import_receipts','SELECT')
    OR has_table_privilege('anon','public.foundation_import_receipts','SELECT') THEN
  RAISE EXCEPTION 'Client roles must not directly read private import receipts';
 END IF;
END;
$$;
