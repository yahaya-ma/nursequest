-- Runs after all migrations and the base migration smoke test.
\set ON_ERROR_STOP on

UPDATE public.levels SET publication_status='published'
WHERE slug='vital-signs-patient-assessment';

-- Reuse the single published quest for this published level. Creating a
-- second quest here would violate the production mapping invariant.
INSERT INTO public.quests(level_id,slug,title,sort_order,publication_status)
SELECT l.id,'ci-question-quest','CI question quest',1,'published'
FROM public.levels l
WHERE l.slug='vital-signs-patient-assessment'
  AND NOT EXISTS (SELECT 1 FROM public.quests q WHERE q.level_id=l.id);

-- If the fixture reuses an existing draft quest, publish that single fixture
-- quest so the learner lifecycle runs against a valid published hierarchy.
UPDATE public.quests q
SET publication_status='published'
FROM public.levels l
WHERE l.id=q.level_id
  AND l.slug='vital-signs-patient-assessment'
  AND q.publication_status='draft'
  AND NOT EXISTS (
    SELECT 1 FROM public.quests existing
    WHERE existing.level_id=q.level_id
      AND existing.publication_status='published'
  );

CREATE TEMP TABLE ci_question_quest(id uuid PRIMARY KEY);
INSERT INTO ci_question_quest
SELECT q.id
FROM public.quests q
JOIN public.levels l ON l.id=q.level_id
WHERE l.slug='vital-signs-patient-assessment'
  AND q.publication_status='published'
ORDER BY q.sort_order
LIMIT 1;
GRANT SELECT ON ci_question_quest TO authenticated;

INSERT INTO public.content_items(quest_id,item_type,slug,sort_order,is_required)
SELECT id,'question','ci-mcq',1,true
FROM ci_question_quest;

INSERT INTO public.content_versions(content_item_id,version_number,status,content_json,published_at)
SELECT id,1,'published',
  '{"schema_version":1,"question_format":"mcq","prompt":"CI fixture question","options":[{"id":"a","text":"A"},{"id":"b","text":"B"}],"explanation":"CI fixture explanation"}'::jsonb,
  now()
FROM public.content_items WHERE slug='ci-mcq';

INSERT INTO public.question_answer_keys(content_version_id,answer_key,evaluator_version)
SELECT id,'{"answer":"b"}'::jsonb,'strict-jsonb-v1'
FROM public.content_versions
WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='ci-mcq');

CREATE TEMP TABLE ci_session(id uuid);
GRANT ALL ON ci_session TO authenticated;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
INSERT INTO ci_session
SELECT (public.start_quest_session((SELECT id FROM ci_question_quest))->>'session_id')::uuid;

DO $$
DECLARE first_id uuid; second_id uuid;
BEGIN
  SELECT id INTO first_id FROM ci_session;
  second_id := (public.start_quest_session(
    (SELECT id FROM ci_question_quest)
  )->>'session_id')::uuid;
  IF first_id <> second_id THEN RAISE EXCEPTION 'Active quest session was not resumed'; END IF;
END;
$$;

SELECT public.submit_question_attempt(
  (SELECT id FROM public.content_versions WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='ci-mcq')),
  '{"answer":"b"}'::jsonb,
  '00000000-0000-4000-8000-000000000101',
  (SELECT id FROM ci_session)
);
SELECT public.submit_question_attempt(
  (SELECT id FROM public.content_versions WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='ci-mcq')),
  '{"answer":"a"}'::jsonb,
  '00000000-0000-4000-8000-000000000101',
  (SELECT id FROM ci_session)
);
SELECT public.complete_quest_session((SELECT id FROM ci_session));
SELECT public.complete_quest_session((SELECT id FROM ci_session));
RESET ROLE;

DO $$
DECLARE
  attempt_count integer;
  reward_count integer;
  xp_total integer;
  streak_count integer;
  completion_reward_count integer;
  session_status text;
  quest_status text;
  coin_total integer;
  achievement_count integer;
  learn_mission_completed boolean;
  review_mission_assigned boolean;
BEGIN
  SELECT count(*) INTO attempt_count FROM public.question_attempts
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  SELECT count(*) INTO reward_count FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='xp'
    AND source_type='question_attempt';
  SELECT coalesce(sum(amount),0) INTO xp_total FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='xp';
  SELECT current_streak INTO streak_count FROM public.user_streaks
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  SELECT count(*) INTO completion_reward_count FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND idempotency_key like 'quest-completion-xp:%';
  SELECT status INTO session_status FROM public.learning_sessions WHERE id=(SELECT id FROM ci_session);
  SELECT coalesce(sum(amount),0) INTO coin_total FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='coins';
  SELECT count(*) INTO achievement_count FROM public.user_achievements
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  SELECT completed_at IS NOT NULL INTO learn_mission_completed
  FROM public.user_daily_missions udm JOIN public.daily_missions dm ON dm.id=udm.mission_id
  WHERE udm.user_id='00000000-0000-4000-8000-000000000001' AND dm.slug='daily-learn-one';
  SELECT EXISTS(SELECT 1 FROM public.user_daily_missions udm JOIN public.daily_missions dm ON dm.id=udm.mission_id
    WHERE udm.user_id='00000000-0000-4000-8000-000000000001' AND dm.slug='daily-review-one') INTO review_mission_assigned;
  SELECT status INTO quest_status FROM public.user_quest_progress
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND quest_id=(SELECT id FROM ci_question_quest);

  IF attempt_count <> 1 OR reward_count <> 1 OR xp_total <> 20 OR streak_count <> 1
     OR completion_reward_count <> 1 OR session_status <> 'completed' OR quest_status <> 'completed'
     OR coin_total <> 35 OR achievement_count <> 1 OR learn_mission_completed IS DISTINCT FROM true
     OR review_mission_assigned THEN
    RAISE EXCEPTION 'Session lifecycle/idempotency/reward test failed: attempts %, question rewards %, xp %, streak %, completion rewards %, session %, quest %, coins %, achievements %, learn mission %, review mission assigned %',
      attempt_count,reward_count,xp_total,streak_count,completion_reward_count,session_status,quest_status,
      coin_total,achievement_count,learn_mission_completed,review_mission_assigned;
  END IF;
  IF has_table_privilege('authenticated','public.question_answer_keys','SELECT') THEN
    RAISE EXCEPTION 'Authenticated learner can read private answer keys';
  END IF;
END;
$$;
