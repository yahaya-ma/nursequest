\set ON_ERROR_STOP on

BEGIN;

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
-- Use the actual approved production mapping so the importer tests the
-- same strict world/region/level guard used by the CLI.
INSERT INTO ci_boss_import_ids
SELECT 'level',l.id
FROM public.levels l
JOIN public.regions r ON r.id=l.region_id
JOIN public.worlds w ON w.id=r.world_id
WHERE w.slug='foundations-realm'
  AND r.slug='basic-nursing-procedures'
  AND l.slug='documentation-and-patient-comfort';

-- Preserve the existing regular quest. If the fixture has none, add a regular
-- draft quest at sort order 1; the boss is always a separate sort-order-2 row.
INSERT INTO public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
SELECT l.id,'ci-boss-import-regular','Existing regular quest','Must remain a regular quest.','lesson',1,'draft'
FROM public.levels l
WHERE l.slug='documentation-and-patient-comfort'
  AND NOT EXISTS(SELECT 1 FROM public.quests q WHERE q.level_id=l.id);

INSERT INTO ci_boss_import_ids
SELECT 'regular_quest',q.id
FROM public.quests q
WHERE q.level_id=(SELECT id FROM ci_boss_import_ids WHERE kind='level')
  AND q.quest_type<>'boss_battle'
ORDER BY q.sort_order
LIMIT 1;

CREATE TEMP TABLE ci_boss_payloads(kind text primary key,payload jsonb not null);
GRANT ALL ON ci_boss_payloads TO authenticated;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000021',false);
INSERT INTO ci_boss_import_ids
SELECT 'reference',public.create_clinical_reference(
 'CI Boss Battle Reference','CI Test Organization','CI-only test jurisdiction',
 'https://example.org/ci-boss-reference',date '2025-01-01',date '2026-01-01',
 'Test fixture only; not clinical guidance.'
);

INSERT INTO ci_boss_payloads VALUES
('references',jsonb_build_array(jsonb_build_object(
 'key','CI_BOSS_REF','title','CI Boss Battle Reference',
 'issuing_organization','CI Test Organization','jurisdiction','CI-only test jurisdiction',
 'source_url','https://example.org/ci-boss-reference',
 'publication_date','2025-01-01','updated_date','2026-01-01',
 'notes','Test fixture only; not clinical guidance.'
))),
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
 'reference_keys',jsonb_build_array('CI_BOSS_REF')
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
  'reference_keys',jsonb_build_array('CI_BOSS_REF')
 ) order by n)
 FROM generate_series(1,8) n
));

CREATE TEMP TABLE ci_boss_first AS
SELECT public.import_foundations_boss_battle_package(
 'basic-nursing-procedures','documentation-and-patient-comfort',
 (SELECT payload FROM ci_boss_payloads WHERE kind='references'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='boss'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='lesson'),
 (SELECT payload FROM ci_boss_payloads WHERE kind='questions')
) result;

DO $body$
DECLARE v jsonb:=(SELECT result FROM ci_boss_first); qid uuid; items integer; versions integer;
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
   AND quest_type='lesson' AND publication_status='draft' AND slug<>'ci-foundations-guardian') THEN
  RAISE EXCEPTION 'The existing regular quest was modified';
 END IF;
 SELECT count(*) INTO items FROM public.content_items WHERE quest_id=qid;
 SELECT count(*) INTO versions FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.quest_id=qid;
 IF items<>9 OR versions<>9 THEN
  RAISE EXCEPTION 'Boss content import counts wrong: items %, versions %',items,versions;
 END IF;
END;
$body$;

-- Identical second import must reuse the same quest, items, versions and keys.
CREATE TEMP TABLE ci_boss_second AS
SELECT public.import_foundations_boss_battle_package(
 'basic-nursing-procedures','documentation-and-patient-comfort',
 (SELECT payload FROM ci_boss_payloads WHERE kind='references'),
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
  PERFORM public.import_foundations_boss_battle_package(
 'basic-nursing-procedures','documentation-and-patient-comfort',
 (SELECT payload FROM ci_boss_payloads WHERE kind='references'),
   jsonb_set(jsonb_set((SELECT payload FROM ci_boss_payloads WHERE kind='boss'),'{slug}','"ci-boss-rollback"'::jsonb),'{sort_order}','3'::jsonb),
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

-- Verify private answer keys only as the database owner. The authenticated
-- editor role intentionally has no SELECT privilege on this table.
DO $keys$
DECLARE key_count integer;
BEGIN
 SELECT count(*) INTO key_count
 FROM public.question_answer_keys qak
 JOIN public.content_versions cv ON cv.id=qak.content_version_id
 JOIN public.content_items ci ON ci.id=cv.content_item_id
 WHERE ci.quest_id=(SELECT id FROM public.quests WHERE slug='ci-foundations-guardian');
 IF key_count<>8 THEN
  RAISE EXCEPTION 'Expected eight private answer keys for the imported boss; found %',key_count;
 END IF;
END;
$keys$;

-- A signed-in learner without content_editor must not import a boss battle.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000022',false);
DO $body$
BEGIN
 BEGIN
  PERFORM public.import_foundations_boss_battle_package(
 'basic-nursing-procedures','documentation-and-patient-comfort',
 (SELECT payload FROM ci_boss_payloads WHERE kind='references'),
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
  RAISE EXCEPTION 'Authenticated role must call the role-checked bundle function';
 END IF;
 IF has_function_privilege('anon','public.import_foundations_boss_battle_package(text,text,jsonb,jsonb,jsonb,jsonb)','EXECUTE') THEN
  RAISE EXCEPTION 'Anonymous role must not execute the package importer';
 END IF;
 IF NOT has_function_privilege('authenticated','public.import_foundations_boss_battle_package(text,text,jsonb,jsonb,jsonb,jsonb)','EXECUTE') THEN
  RAISE EXCEPTION 'Authenticated role must call the role-checked package importer';
 END IF;
END;
$priv$;

-- Keep the import and mapping fixtures isolated from the next database test.
ROLLBACK;
