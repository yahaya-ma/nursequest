\set ON_ERROR_STOP on

-- CI regression coverage for the atomic boss quest + content import RPC.
INSERT INTO auth.users(id,email,email_confirmed_at,raw_user_meta_data)
VALUES
 ('00000000-0000-4000-8000-000000000021','ci-boss-editor@nursequest.test',now(),'{"display_name":"CI Boss Editor"}'),
 ('00000000-0000-4000-8000-000000000022','ci-boss-learner@nursequest.test',now(),'{"display_name":"CI Boss Learner"}')
ON CONFLICT (id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role)
VALUES ('00000000-0000-4000-8000-000000000021','content_editor')
ON CONFLICT DO NOTHING;

CREATE TEMP TABLE ci_boss_import_ids(kind text primary key,id uuid not null);
GRANT ALL ON ci_boss_import_ids TO authenticated;
INSERT INTO public.levels(region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status)
SELECT r.id,'ci-boss-import-level','CI Boss Import Level',
 'Disposable level used to test atomic Foundations boss battle import.',97,1,'{}'::jsonb,'draft'
FROM public.regions r WHERE r.slug='basic-nursing-procedures';

-- A regular quest must remain untouched when a separate boss quest is created.
INSERT INTO ci_boss_import_ids
SELECT 'regular_quest',q.id FROM public.quests q
JOIN public.levels l ON l.id=q.level_id WHERE false;
INSERT INTO public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
SELECT l.id,'ci-boss-import-regular','Existing regular quest','Must remain a regular quest.','lesson',1,'draft'
FROM public.levels l WHERE l.slug='ci-boss-import-level';

CREATE TEMP TABLE ci_boss_payloads(kind text primary key,payload jsonb not null);
GRANT ALL ON ci_boss_payloads TO authenticated;
INSERT INTO ci_boss_import_ids
SELECT 'level',id FROM public.levels WHERE slug='ci-boss-import-level';
INSERT INTO ci_boss_import_ids
SELECT 'regular_quest',id FROM public.quests WHERE slug='ci-boss-import-regular';

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000021',false);
INSERT INTO ci_boss_import_ids
SELECT 'reference',public.create_clinical_reference(
 'CI Boss Battle Reference','CI Test Organization','CI-only test jurisdiction',
 'https://example.org/ci-boss-reference',date '2025-01-01',date '2026-01-01',
 'Test fixture only; not clinical guidance.'
);

INSERT INTO ci_boss_payloads VALUES
('boss',jsonb_build_object(
 'slug','ci-foundations-guardian','title','CI Foundations Guardian',
 'description','Disposable boss battle fixture.',
 'sort_order',2,'world_slug','foundations-realm',
 'region_slug','basic-nursing-procedures',
 'level_slug','documentation-and-patient-comfort',
 'completion_requirements','{"all_required_questions_correct":true}'::jsonb
)),
('lesson',jsonb_build_object(
 'slug','ci-boss-briefing','sort_order',1,'item_type','lesson','is_required',true,
 'content_json','{"schema_version":1,"title":"CI Boss Briefing","body":"A disposable briefing lesson for atomic boss import regression."}'::jsonb,
 'rationale','CI test rationale for the boss battle briefing lesson.',
 'reference_ids',jsonb_build_array((SELECT id FROM ci_boss_import_ids WHERE kind='reference'))
)),
('questions',(
 SELECT jsonb_agg(jsonb_build_object(
  'slug','ci-boss-question-'||n,'sort_order',n+1,'item_type','question','is_required',true,
  'content_json',jsonb_build_object(
   'schema_version',1,'question_format','mcq',
   'prompt','CI boss question '||n||'?','options',jsonb_build_array(
    jsonb_build_object('id','a','text','Option A'),
    jsonb_build_object('id','b','text','Option B')
   ),'explanation','CI-only explanation for boss question.'
  ),
  'rationale','CI-only rationale for boss question '||n||'.',
  'answer_key',jsonb_build_object('answer',case when n%2=0 then 'a' else 'b' end),
  'scoring_rules','{}'::jsonb,
  'reference_ids',jsonb_build_array((SELECT id FROM ci_boss_import_ids WHERE kind='reference'))
 ) order by n)
 FROM generate_series(1,8) n
));

CREATE TEMP TABLE ci_boss_first AS
SELECT public.create_foundations_boss_battle_bundle(
 (SELECT id FROM ci_boss_import_ids WHERE kind='level'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='boss'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='lesson'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='questions')
) result;

DO $body$
DECLARE v jsonb:=(SELECT result FROM ci_boss_first); qid uuid; items integer; versions integer; keys integer;
BEGIN
 qid:=(v->>'quest_id')::uuid;
 IF v->>'quest_type'<>'boss_battle' OR v->>'quest_status'<>'draft'
    OR (v->'bundle'->>'question_count')::integer<>8 THEN
  RAISE EXCEPTION 'Boss battle import returned an invalid result: %',v;
 END IF;
 IF NOT EXISTS(SELECT 1 FROM public.quests WHERE id=qid AND quest_type='boss_battle' AND publication_status='draft') THEN
  RAISE EXCEPTION 'A distinct draft boss_battle quest was not created';
 END IF;
 IF NOT EXISTS(SELECT 1 FROM public.quests WHERE id=(SELECT id FROM ci_boss_import_ids WHERE kind='regular_quest')
   AND quest_type='lesson' AND slug='ci-boss-import-regular') THEN
  RAISE EXCEPTION 'The existing regular quest was modified';
 END IF;
 SELECT count(*) INTO items FROM public.content_items WHERE quest_id=qid;
 SELECT count(*) INTO versions FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;
 SELECT count(*) INTO keys FROM public.question_answer_keys qak JOIN public.content_versions cv ON cv.id=qak.content_version_id
  JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;
 IF items<>9 OR versions<>9 OR keys<>8 THEN
  RAISE EXCEPTION 'Boss content/key import counts wrong: items %, versions %, keys %',items,versions,keys;
 END IF;
END;
$body$;

-- Identical second import must reuse the same quest, items, versions and keys.
CREATE TEMP TABLE ci_boss_second AS
SELECT public.create_foundations_boss_battle_bundle(
 (SELECT id FROM ci_boss_import_ids WHERE kind='level'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='boss'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='lesson'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='questions')
) result;
DO $body$
DECLARE a jsonb:=(SELECT result FROM ci_boss_first); b jsonb:=(SELECT result FROM ci_boss_second);
 qid uuid:=(a->>'quest_id')::uuid; item_count integer; version_count integer;
BEGIN
 IF a->>'quest_id'<>b->>'quest_id' OR b->>'idempotent'<>'true'
   OR (b->'bundle'->>'question_version_created_count')::integer<>0 THEN
  RAISE EXCEPTION 'Repeated boss import was not idempotent';
 END IF;
 SELECT count(*) INTO item_count FROM public.content_items WHERE quest_id=qid;
 SELECT count(*) INTO version_count FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;
 IF item_count<>9 OR version_count<>9 THEN RAISE EXCEPTION 'Idempotent import created duplicate content'; END IF;
END;
$body$;

-- A failure while importing question keys must roll back the newly inserted
-- boss quest and briefing lesson as well.
DO $body$
DECLARE before_quests integer; after_quests integer; before_items integer; after_items integer;
 bad_questions jsonb;
BEGIN
 SELECT count(*) INTO before_quests FROM public.quests WHERE level_id=(SELECT id FROM ci_boss_import_ids WHERE kind='level');
 SELECT count(*) INTO before_items FROM public.content_items WHERE quest_id IN (
  SELECT id FROM public.quests WHERE level_id=(SELECT id FROM ci_boss_import_ids WHERE kind='level')
 );
 bad_questions:=jsonb_set(
  (SELECT payload FROM ci_boss_payloads WHERE kind='questions'),
  '{0,answer_key}','{}'::jsonb
 );
 BEGIN
  PERFORM public.create_foundations_boss_battle_bundle(
   (SELECT id FROM ci_boss_import_ids WHERE kind='level'),
   jsonb_set((SELECT payload FROM ci_boss_payloads WHERE kind='boss'),'{slug}','"ci-boss-rollback"'::jsonb),
   jsonb_set((SELECT payload FROM ci_boss_payloads WHERE kind='lesson'),'{slug}','"ci-rollback-briefing"'::jsonb),
   bad_questions
  );
  RAISE EXCEPTION 'Expected invalid private answer key to abort boss import';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM NOT LIKE '%Question format, prompt, answer key or evaluator version is invalid%'
     AND SQLERRM NOT LIKE '%question record has invalid fields%' THEN RAISE; END IF;
 END;
 SELECT count(*) INTO after_quests FROM public.quests WHERE level_id=(SELECT id FROM ci_boss_import_ids WHERE kind='level');
 SELECT count(*) INTO after_items FROM public.content_items WHERE quest_id IN (
  SELECT id FROM public.quests WHERE level_id=(SELECT id FROM ci_boss_import_ids WHERE kind='level')
 );
 IF after_quests<>before_quests OR after_items<>before_items
   OR EXISTS(SELECT 1 FROM public.quests WHERE slug='ci-boss-rollback')
   OR EXISTS(SELECT 1 FROM public.content_items WHERE slug='ci-rollback-briefing') THEN
  RAISE EXCEPTION 'Failed boss import left partial quest/content writes';
 END IF;
END;
$body$;

RESET ROLE;

-- A signed-in learner without content_editor must not import a boss battle.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000022',false);
DO $body$
BEGIN
 BEGIN
  PERFORM public.create_foundations_boss_battle_bundle(
   (SELECT id FROM ci_boss_import_ids WHERE kind='level'),
   (SELECT payload FROM ci_boss_payloads WHERE kind='boss'),
   (SELECT payload FROM ci_boss_payloads WHERE kind='lesson'),
   (SELECT payload FROM ci_boss_payloads WHERE kind='questions')
  );
  RAISE EXCEPTION 'Expected non-editor import to be rejected';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM<>'Content editor role required' THEN RAISE; END IF;
 END;
END;
$body$;
RESET ROLE;

DO $priv$
BEGIN
 IF has_function_privilege('anon','public.create_foundations_boss_battle_bundle(uuid,jsonb,jsonb,jsonb)','EXECUTE') THEN
  RAISE EXCEPTION 'Anonymous role must not execute boss battle importer';
 END IF;
 IF NOT has_function_privilege('authenticated','public.create_foundations_boss_battle_bundle(uuid,jsonb,jsonb,jsonb)','EXECUTE') THEN
  RAISE EXCEPTION 'Authenticated role must call the role-checked boss importer';
 END IF;
END;
$priv$;
