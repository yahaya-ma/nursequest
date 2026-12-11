\set ON_ERROR_STOP on
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES ('00000000-0000-4000-8000-000000000007','assessment-bundle-editor@nursequest.test',now(),'{"display_name":"CI Assessment Bundle Editor"}')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000007','content_editor')
ON CONFLICT DO NOTHING;
CREATE TEMP TABLE ci_assessment_ids(kind text primary key,id uuid not null);
GRANT ALL ON ci_assessment_ids TO authenticated;
INSERT INTO public.levels(region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status)
SELECT r.id,'ci-assessment-bundle-level','CI assessment bundle level',
 'Disposable draft level for atomic assessment import regression.',98,1,'{}'::jsonb,'draft'
FROM public.regions r WHERE r.slug='vital-signs-patient-assessment';
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000007',false);
INSERT INTO ci_assessment_ids VALUES ('quest',public.create_content_quest(
 (SELECT id FROM public.levels WHERE slug='ci-assessment-bundle-level'),
 'ci-assessment-bundle-quest','CI assessment bundle','Disposable test quest.','practice',98,'{}'::uuid[]));
INSERT INTO ci_assessment_ids VALUES ('reference',public.create_clinical_reference(
 'CI Assessment Reference','CI Standards Organization','Test jurisdiction',
 'https://example.org/ci-assessment-reference',date '2025-01-01',date '2026-01-01','Test fixture only.'));
DO $$
DECLARE result jsonb; before_count integer; after_count integer; qid uuid;
BEGIN
 result:=public.create_foundations_assessment_bundle(
  (SELECT id FROM ci_assessment_ids WHERE kind='quest'),
  jsonb_build_object(
   'slug','ci-assessment-lesson','sort_order',1,'item_type','lesson','is_required',true,
   'content_json','{"schema_version":1,"title":"CI assessment lesson","body":"Test-only lesson body."}'::jsonb,
   'rationale','This test fixture validates atomic assessment import.',
   'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
  ),
  jsonb_build_array(jsonb_build_object(
   'slug','ci-assessment-question','sort_order',2,'item_type','question','is_required',true,
   'content_json','{"schema_version":1,"question_format":"mcq","prompt":"Choose the test answer.","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}],"explanation":"Test fixture only."}'::jsonb,
   'rationale','This test rationale is sufficiently detailed for the authoring contract.',
   'answer_key','{"answer":"a"}'::jsonb,
   'scoring_rules','{}'::jsonb,
   'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
  ))
 );
 IF (result->>'lesson_count')::integer<>1 OR (result->>'question_count')::integer<>1 OR result->>'status'<>'draft' THEN
  RAISE EXCEPTION 'Assessment bundle did not return one lesson and one question as draft';
 END IF;
 SELECT id INTO qid FROM ci_assessment_ids WHERE kind='quest';
 IF (SELECT count(*) FROM public.content_items WHERE quest_id=qid)<>2 THEN
  RAISE EXCEPTION 'Assessment bundle did not persist exactly two content items';
 END IF;
 SELECT count(*) INTO before_count FROM public.content_items WHERE quest_id=qid;
 BEGIN
  PERFORM public.create_foundations_assessment_bundle(
   qid,
   jsonb_build_object('slug','ci-rollback-lesson','sort_order',3,'item_type','lesson',
    'content_json','{"title":"Rollback lesson","body":"Test."}'::jsonb,
    'rationale','Rollback test lesson rationale.','reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))),
   jsonb_build_array(jsonb_build_object('slug','ci-assessment-question','sort_order',4,'item_type','question',
    'content_json','{"question_format":"mcq","prompt":"Duplicate."}'::jsonb,
    'rationale','Duplicate question slug must cause rollback.','answer_key','{"answer":"a"}'::jsonb,
    'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))))
  );
  RAISE EXCEPTION 'Expected duplicate question slug to be rejected';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM NOT LIKE '%already exists%' AND SQLERRM NOT LIKE '%Duplicate%' THEN RAISE; END IF;
 END;
 SELECT count(*) INTO after_count FROM public.content_items WHERE quest_id=qid;
 IF after_count<>before_count THEN RAISE EXCEPTION 'Failed assessment bundle left partial lesson writes'; END IF;
END;
$$;
RESET ROLE;
DO $assert$
BEGIN
 IF (SELECT count(*) FROM public.question_answer_keys qak
     JOIN public.content_versions cv ON cv.id=qak.content_version_id
     JOIN public.content_items ci ON ci.id=cv.content_item_id
     WHERE ci.slug='ci-assessment-question')<>1 THEN
  RAISE EXCEPTION 'Private answer key was not stored for the question';
 END IF;
END;
$assert$;
DO $priv$
BEGIN
 IF has_function_privilege('anon','public.create_foundations_assessment_bundle(uuid,jsonb,jsonb)','EXECUTE') THEN
  RAISE EXCEPTION 'Anonymous role must not execute Foundations assessment importer';
 END IF;
 IF NOT has_function_privilege('authenticated','public.create_foundations_assessment_bundle(uuid,jsonb,jsonb)','EXECUTE') THEN
  RAISE EXCEPTION 'Authenticated role must execute the role-checked Foundations importer';
 END IF;
END;
$priv$;
