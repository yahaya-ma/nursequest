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

-- Reproduce Level 1's production shape: its lesson already exists and matches
-- the package; one question item exists without a content version.
INSERT INTO ci_assessment_ids VALUES ('lesson',public.create_content_item(
 (SELECT id FROM ci_assessment_ids WHERE kind='quest'),
 'ci-assessment-lesson','lesson',1,true));
PERFORM public.create_content_version(
 (SELECT id FROM ci_assessment_ids WHERE kind='lesson'),
 '{"schema_version":1,"title":"CI assessment lesson","body":"Test-only lesson body."}'::jsonb,
 'This test fixture validates safe reuse of an existing lesson.',
 null,'{}'::jsonb,null,
 ARRAY[(SELECT id FROM ci_assessment_ids WHERE kind='reference')]);
INSERT INTO ci_assessment_ids VALUES ('existing_question',public.create_content_item(
 (SELECT id FROM ci_assessment_ids WHERE kind='quest'),
 'ci-existing-question','question',2,true));

CREATE TEMP TABLE ci_assessment_payloads(kind text primary key,payload jsonb not null);
GRANT ALL ON ci_assessment_payloads TO authenticated;
INSERT INTO ci_assessment_payloads VALUES
('lesson',jsonb_build_object(
 'slug','ci-assessment-lesson','sort_order',1,'item_type','lesson','is_required',true,
 'content_json','{"schema_version":1,"title":"CI assessment lesson","body":"Test-only lesson body."}'::jsonb,
 'rationale','This test fixture validates safe reuse of an existing lesson.',
 'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
)),
('questions',jsonb_build_array(
 jsonb_build_object(
  'slug','ci-existing-question','sort_order',2,'item_type','question','is_required',true,
  'content_json','{"schema_version":1,"question_format":"mcq","prompt":"Choose the existing test answer.","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}],"explanation":"Test fixture only."}'::jsonb,
  'rationale','This test rationale validates version creation on an existing unversioned question.',
  'answer_key','{"answer":"a"}'::jsonb,'scoring_rules','{}'::jsonb,
  'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
 ),
 jsonb_build_object(
  'slug','ci-new-question','sort_order',3,'item_type','question','is_required',true,
  'content_json','{"schema_version":1,"question_format":"mcq","prompt":"Choose the new test answer.","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}],"explanation":"Test fixture only."}'::jsonb,
  'rationale','This test rationale validates creation of a new question item.',
  'answer_key','{"answer":"b"}'::jsonb,'scoring_rules','{}'::jsonb,
  'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
 )
));

DO $$
DECLARE result jsonb; qid uuid; before_items integer; after_items integer;
        before_versions integer; after_versions integer;
BEGIN
 qid:=(SELECT id FROM ci_assessment_ids WHERE kind='quest');
 result:=public.create_foundations_assessment_bundle(
  qid,
  (SELECT payload FROM ci_assessment_payloads WHERE kind='lesson'),
  (SELECT payload FROM ci_assessment_payloads WHERE kind='questions')
 );
 IF (result->>'lesson_created_count')::integer<>0
    OR (result->>'lesson_reused_count')::integer<>1
    OR (result->>'question_count')::integer<>2
    OR (result->>'question_created_count')::integer<>1
    OR (result->>'question_reused_item_count')::integer<>1
    OR (result->>'question_version_created_count')::integer<>2
    OR result->>'status'<>'draft' THEN
  RAISE EXCEPTION 'Assessment import did not safely reuse the existing lesson/question and create the new question';
 END IF;

 IF (SELECT count(*) FROM public.content_items WHERE quest_id=qid)<>3 THEN
  RAISE EXCEPTION 'Assessment import created duplicate content items';
 END IF;
 IF (SELECT count(*) FROM public.content_versions cv
     JOIN public.content_items ci ON ci.id=cv.content_item_id
     WHERE ci.quest_id=qid AND ci.item_type='question')<>2 THEN
  RAISE EXCEPTION 'Expected versions for both existing and new question items';
 END IF;

 SELECT count(*) INTO before_items FROM public.content_items WHERE quest_id=qid;
 SELECT count(*) INTO before_versions FROM public.content_versions cv
   JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;

 -- A second import with identical learner content, private keys, scoring and
 -- references is a no-op rather than a duplicate write.
 result:=public.create_foundations_assessment_bundle(
  qid,
  (SELECT payload FROM ci_assessment_payloads WHERE kind='lesson'),
  (SELECT payload FROM ci_assessment_payloads WHERE kind='questions')
 );
 IF (result->>'lesson_reused_count')::integer<>1
    OR (result->>'question_reused_item_count')::integer<>2
    OR (result->>'question_already_complete_count')::integer<>2
    OR (result->>'question_version_created_count')::integer<>0 THEN
  RAISE EXCEPTION 'Repeated identical assessment import was not idempotent';
 END IF;
 SELECT count(*) INTO after_items FROM public.content_items WHERE quest_id=qid;
 SELECT count(*) INTO after_versions FROM public.content_versions cv
   JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;
 IF after_items<>before_items OR after_versions<>before_versions THEN
  RAISE EXCEPTION 'Repeated import created duplicate items or versions';
 END IF;

 -- A conflicting pre-existing item must abort the complete bundle, including
 -- the lesson insert that would otherwise precede the question validation.
 BEGIN
  PERFORM public.create_foundations_assessment_bundle(
   qid,
   jsonb_build_object(
    'slug','ci-rollback-lesson','sort_order',4,'item_type','lesson',
    'content_json','{"title":"Rollback lesson","body":"Test."}'::jsonb,
    'rationale','Rollback test lesson rationale.',
    'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
   ),
   jsonb_build_array(jsonb_build_object(
    'slug','ci-existing-question','sort_order',2,'item_type','question',
    'content_json','{"schema_version":1,"question_format":"mcq","prompt":"Conflicting content?","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}]}'::jsonb,
    'rationale','Conflicting question content must be rejected.',
    'answer_key','{"answer":"a"}'::jsonb,
    'reference_ids',jsonb_build_array((SELECT id FROM ci_assessment_ids WHERE kind='reference'))
   ))
  );
  RAISE EXCEPTION 'Expected conflicting existing question to be rejected';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM NOT LIKE '%different version or private key%' THEN RAISE; END IF;
 END;
 SELECT count(*) INTO after_items FROM public.content_items WHERE quest_id=qid;
 SELECT count(*) INTO after_versions FROM public.content_versions cv
   JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;
 IF after_items<>before_items OR after_versions<>before_versions THEN
  RAISE EXCEPTION 'Rejected assessment bundle left partial lesson or question writes';
 END IF;
END;
$$;
RESET ROLE;

DO $assert$
BEGIN
 IF (SELECT count(*) FROM public.question_answer_keys qak
     JOIN public.content_versions cv ON cv.id=qak.content_version_id
     JOIN public.content_items ci ON ci.id=cv.content_item_id
     WHERE ci.slug IN ('ci-existing-question','ci-new-question'))<>2 THEN
  RAISE EXCEPTION 'Private answer keys were not stored for both questions';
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
