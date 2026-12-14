-- Runs after migrations and the standard question evaluator tests.
\set ON_ERROR_STOP on

WITH q AS (SELECT id FROM public.quests WHERE slug='ci-format-quest')
INSERT INTO public.content_items(quest_id,item_type,slug,sort_order,is_required)
SELECT q.id,'question','ci-image-identification',6,true FROM q;

INSERT INTO public.content_versions(content_item_id,version_number,status,content_json,published_at)
SELECT ci.id,1,'published',
'{
  "schema_version":1,
  "question_format":"image_identification",
  "prompt":"Identify the educational structure shown.",
  "image":{
    "url":"https://example.org/educational-anatomy.svg",
    "alt_text":"Educational illustration of a fictional anatomical structure",
    "source":"NurseQuest CI fixture",
    "license":"CC BY 4.0",
    "attribution":"Synthetic test fixture"
  },
  "options":[{"id":"a","text":"Structure A"},{"id":"b","text":"Structure B"}],
  "explanation":"This is a synthetic CI fixture, not clinical teaching content."
}'::jsonb,now()
FROM public.content_items ci WHERE ci.slug='ci-image-identification';

INSERT INTO public.question_answer_keys(content_version_id,answer_key,scoring_rules,evaluator_version)
SELECT cv.id,'{"answer":"a"}'::jsonb,'{}'::jsonb,'image-identification-v1'
FROM public.content_versions cv
JOIN public.content_items ci ON ci.id=cv.content_item_id
WHERE ci.slug='ci-image-identification';

-- This isolated test level may already have a locked progress row from
-- earlier lifecycle fixtures. Explicitly unlock it for the CI learner before
-- exercising the image-identification evaluator.
INSERT INTO public.user_level_progress(user_id,level_id,status,unlocked_at)
SELECT '00000000-0000-4000-8000-000000000001',l.id,'available',now()
FROM public.quests q
JOIN public.levels l ON l.id=q.level_id
WHERE q.slug='ci-format-quest'
ON CONFLICT (user_id,level_id) DO UPDATE
SET status='available',unlocked_at=coalesce(public.user_level_progress.unlocked_at,now());

CREATE TEMP TABLE ci_image_session(id uuid);
GRANT ALL ON ci_image_session TO authenticated;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
INSERT INTO ci_image_session
SELECT (public.start_quest_session((SELECT id FROM public.quests WHERE slug='ci-format-quest'))->>'session_id')::uuid;

SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-image-identification'),
  '{"answer":"a"}'::jsonb,'00000000-0000-4000-8000-000000000301',(SELECT id FROM ci_image_session)
);
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-image-identification'),
  '{"answer":"b"}'::jsonb,'00000000-0000-4000-8000-000000000302',(SELECT id FROM ci_image_session)
);

DO $$
BEGIN
  BEGIN
    PERFORM public.submit_question_attempt(
      (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-image-identification'),
      '{"answer":"not-an-option"}'::jsonb,'00000000-0000-4000-8000-000000000303',(SELECT id FROM ci_image_session)
    );
    RAISE EXCEPTION 'Expected invalid image option to be rejected';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Image-identification response is not a valid option ID' THEN RAISE; END IF;
  END;
END;
$$;
RESET ROLE;

DO $$
DECLARE attempts integer; correct integer; xp integer;
BEGIN
  SELECT count(*),count(*) FILTER (WHERE is_correct)
  INTO attempts,correct
  FROM public.question_attempts
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND content_version_id=(SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-image-identification');
  SELECT coalesce(sum(rl.amount),0) INTO xp
  FROM public.reward_ledger rl
  JOIN public.question_attempts qa ON qa.id::text=rl.source_id
  WHERE qa.user_id='00000000-0000-4000-8000-000000000001'
    AND qa.content_version_id=(SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-image-identification')
    AND rl.currency='xp';
  IF attempts<>2 OR correct<>1 OR xp<>12 THEN
    RAISE EXCEPTION 'Image identification evaluation failed: attempts %, correct %, XP %',attempts,correct,xp;
  END IF;
END;
$$;
