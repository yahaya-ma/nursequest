-- Boss battle completion is gated by correct answers, not merely submitted attempts.
\set ON_ERROR_STOP on

-- Keep this completion test isolated from the canonical Level 1 mapping.
-- The learner lifecycle fixture publishes Level 1 with exactly one quest;
-- attaching a second quest there would invalidate the Foundations map.
INSERT INTO public.levels(
  region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status
)
SELECT r.id,'ci-boss-battle-level','CI Boss Battle Level',
       'Disposable published level for boss completion regression.',100,1,'{}'::jsonb,'published'
FROM public.regions r
WHERE r.slug='vital-signs-patient-assessment';

INSERT INTO public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
SELECT l.id,'ci-boss-battle','CI Boss Battle','Server-validated boss challenge','boss_battle',1,'published'
FROM public.levels l WHERE l.slug='ci-boss-battle-level';

WITH q AS (SELECT id FROM public.quests WHERE slug='ci-boss-battle')
INSERT INTO public.content_items(quest_id,item_type,slug,sort_order,is_required)
SELECT q.id,'question','ci-boss-question',1,true FROM q;

INSERT INTO public.content_versions(content_item_id,version_number,status,content_json,published_at)
SELECT ci.id,1,'published',
'{"schema_version":1,"question_format":"mcq","prompt":"Which option is correct?","options":[{"id":"a","text":"Correct"},{"id":"b","text":"Incorrect"}],"explanation":"CI boss battle fixture."}'::jsonb,now()
FROM public.content_items ci WHERE ci.slug='ci-boss-question';

INSERT INTO public.question_answer_keys(content_version_id,answer_key,scoring_rules,evaluator_version)
SELECT cv.id,'{"answer":"a"}'::jsonb,'{}'::jsonb,'format-evaluators-v1'
FROM public.content_versions cv
JOIN public.content_items ci ON ci.id=cv.content_item_id
WHERE ci.slug='ci-boss-question';

CREATE TEMP TABLE ci_boss_session(id uuid);
GRANT ALL ON ci_boss_session TO authenticated;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
INSERT INTO ci_boss_session
SELECT (public.start_quest_session((SELECT id FROM public.quests WHERE slug='ci-boss-battle'))->>'session_id')::uuid;

-- Incorrect answers are recorded for feedback but award no XP.
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-boss-question'),
  '{"answer":"b"}'::jsonb,'00000000-0000-4000-8000-000000000401',(SELECT id FROM ci_boss_session)
);

DO $$
BEGIN
  BEGIN
    PERFORM public.complete_quest_session((SELECT id FROM ci_boss_session));
    RAISE EXCEPTION 'Boss battle must not complete after an incorrect answer';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Answer every boss battle question correctly before finishing' THEN RAISE; END IF;
  END;
END;
$$;

-- A correct retry clears the required question and permits completion.
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-boss-question'),
  '{"answer":"a"}'::jsonb,'00000000-0000-4000-8000-000000000402',(SELECT id FROM ci_boss_session)
);
SELECT public.complete_quest_session((SELECT id FROM ci_boss_session));
RESET ROLE;

DO $$
DECLARE wrong_xp integer; correct_xp integer; completion_xp integer; v_session_status text;
BEGIN
  SELECT coalesce(sum(rl.amount),0) INTO wrong_xp
  FROM public.reward_ledger rl
  JOIN public.question_attempts qa ON qa.id::text=rl.source_id
  WHERE qa.client_submission_id='00000000-0000-4000-8000-000000000401' AND rl.currency='xp';
  SELECT coalesce(sum(rl.amount),0) INTO correct_xp
  FROM public.reward_ledger rl
  JOIN public.question_attempts qa ON qa.id::text=rl.source_id
  WHERE qa.client_submission_id='00000000-0000-4000-8000-000000000402' AND rl.currency='xp';
  SELECT coalesce(sum(amount),0) INTO completion_xp
  FROM public.reward_ledger
  WHERE source_type='quest' AND source_id=(SELECT id::text FROM public.quests WHERE slug='ci-boss-battle') AND currency='xp';
  SELECT ls.status INTO v_session_status FROM public.learning_sessions ls WHERE id=(SELECT id FROM ci_boss_session);
  IF wrong_xp<>0 OR correct_xp<>10 OR completion_xp<>10 OR v_session_status<>'completed' THEN
    RAISE EXCEPTION 'Boss battle rewards/completion invalid: wrong XP %, correct XP %, completion XP %, session %',wrong_xp,correct_xp,completion_xp,v_session_status;
  END IF;
END;
$$;
