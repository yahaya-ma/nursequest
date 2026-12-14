-- Runs after migrations and validated_question_submissions.sql.
\set ON_ERROR_STOP on

-- Keep the format-evaluator fixture separate from the canonical Level 1
-- mapping, which must retain exactly one published quest.
INSERT INTO public.levels(
  region_id,slug,title,description,sort_order,difficulty,unlock_requirements,publication_status
)
SELECT r.id,'ci-format-level','CI Format Level',
       'Disposable published level for question-format evaluator regression.',0,1,'{}'::jsonb,'published'
FROM public.regions r
WHERE r.slug='vital-signs-patient-assessment';

INSERT INTO public.quests(level_id,slug,title,sort_order,publication_status)
SELECT l.id,'ci-format-quest','CI format quest',1,'published'
FROM public.levels l WHERE l.slug='ci-format-level';

INSERT INTO public.learning_topics(slug,title)
VALUES ('ci-foundations-topic','CI Foundations Topic')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.quest_topics(quest_id,topic_id)
SELECT q.id,t.id
FROM public.quests q CROSS JOIN public.learning_topics t
WHERE q.slug IN ('ci-question-quest','ci-format-quest')
  AND t.slug='ci-foundations-topic';

WITH q AS (SELECT id FROM public.quests WHERE slug='ci-format-quest'),
items AS (
  INSERT INTO public.content_items(quest_id,item_type,slug,sort_order)
  SELECT q.id,'question',v.slug,v.sort_order
  FROM q CROSS JOIN (VALUES
    ('ci-multi-select',2),('ci-matching',3),('ci-ordering',4),('ci-calculation',5)
  ) AS v(slug,sort_order)
  RETURNING id,slug
)
INSERT INTO public.content_versions(content_item_id,version_number,status,content_json,published_at)
SELECT id,1,'published',
  CASE slug
    WHEN 'ci-multi-select' THEN '{"schema_version":1,"question_format":"multiple_select","prompt":"Select both","options":[{"id":"a","text":"A"},{"id":"b","text":"B"}]}'::jsonb
    WHEN 'ci-matching' THEN '{"schema_version":1,"question_format":"matching","prompt":"Match pairs"}'::jsonb
    WHEN 'ci-ordering' THEN '{"schema_version":1,"question_format":"ordering","prompt":"Order steps"}'::jsonb
    ELSE '{"schema_version":1,"question_format":"calculation","prompt":"Calculate"}'::jsonb
  END,now()
FROM items;

INSERT INTO public.question_answer_keys(content_version_id,answer_key,scoring_rules,evaluator_version)
SELECT cv.id,
  CASE ci.slug
    WHEN 'ci-multi-select' THEN '{"answer":["a","b"]}'::jsonb
    WHEN 'ci-matching' THEN '{"answer":{"hand_hygiene":"before_contact","gloves":"when_indicated"}}'::jsonb
    WHEN 'ci-ordering' THEN '{"answer":["prepare","perform","document"]}'::jsonb
    ELSE '{"answer":{"value":2.0,"unit":"mL"}}'::jsonb
  END,
  CASE WHEN ci.slug='ci-calculation' THEN '{"absolute_tolerance":0.1}'::jsonb ELSE '{}'::jsonb END,
  'format-evaluators-v1'
FROM public.content_items ci
JOIN public.content_versions cv ON cv.content_item_id=ci.id
WHERE ci.slug IN ('ci-multi-select','ci-matching','ci-ordering','ci-calculation');

CREATE TEMP TABLE ci_format_session(id uuid);
GRANT ALL ON ci_format_session TO authenticated;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
INSERT INTO ci_format_session
SELECT (public.start_quest_session((SELECT id FROM public.quests WHERE slug='ci-format-quest'))->>'session_id')::uuid;

-- Multiple-select is set-based: option order does not affect correctness.
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-multi-select'),
  '{"answer":["b","a"]}'::jsonb,'00000000-0000-4000-8000-000000000201', (SELECT id FROM ci_format_session)
);
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-matching'),
  '{"answer":{"gloves":"when_indicated","hand_hygiene":"before_contact"}}'::jsonb,
  '00000000-0000-4000-8000-000000000202', (SELECT id FROM ci_format_session)
);
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-ordering'),
  '{"answer":["prepare","perform","document"]}'::jsonb,'00000000-0000-4000-8000-000000000203', (SELECT id FROM ci_format_session)
);
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-calculation'),
  '{"answer":{"value":2.05,"unit":"mL"}}'::jsonb,'00000000-0000-4000-8000-000000000204', (SELECT id FROM ci_format_session)
);
-- Wrong units must not be silently converted or accepted.
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv JOIN public.content_items ci ON ci.id=cv.content_item_id WHERE ci.slug='ci-calculation'),
  '{"answer":{"value":2.0,"unit":"L"}}'::jsonb,'00000000-0000-4000-8000-000000000205', (SELECT id FROM ci_format_session)
);
RESET ROLE;

DO $$
DECLARE total_attempts integer; correct_attempts integer; xp_total integer; coin_total integer; recall_completed boolean;
  v_mastery_score numeric; v_evidence_count integer; v_distinct_items integer; v_formats_count integer;
  v_review_item_count integer; v_calculation_interval numeric;
BEGIN
  SELECT count(*),count(*) FILTER (WHERE is_correct)
    INTO total_attempts,correct_attempts
  FROM public.question_attempts
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  SELECT coalesce(sum(amount),0) INTO xp_total
  FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='xp';
  SELECT coalesce(sum(amount),0) INTO coin_total
  FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='coins';
  SELECT EXISTS(
    SELECT 1 FROM public.user_daily_missions udm
    JOIN public.daily_missions dm ON dm.id=udm.mission_id
    WHERE udm.user_id='00000000-0000-4000-8000-000000000001'
      AND dm.slug='daily-recall-three' AND udm.completed_at IS NOT NULL
  ) INTO recall_completed;
  SELECT mastery_score,evidence_count,distinct_item_count,formats_represented
  INTO v_mastery_score,v_evidence_count,v_distinct_items,v_formats_count
  FROM public.topic_mastery
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND topic_id=(SELECT id FROM public.learning_topics WHERE slug='ci-foundations-topic');
  SELECT count(*) INTO v_review_item_count
  FROM public.spaced_repetition_items
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  SELECT interval_days INTO v_calculation_interval
  FROM public.spaced_repetition_items sri
  JOIN public.content_items ci ON ci.id=sri.content_item_id
  WHERE sri.user_id='00000000-0000-4000-8000-000000000001' AND ci.slug='ci-calculation';

  IF total_attempts<>6 OR correct_attempts<>5 OR xp_total<>62 OR coin_total<>38 OR recall_completed IS DISTINCT FROM true
     OR v_mastery_score<>100 OR v_evidence_count<>5 OR v_distinct_items<>5 OR v_formats_count<>5
     OR v_review_item_count<>5 OR v_calculation_interval<>3 THEN
    RAISE EXCEPTION 'Mastery/review/evaluator tests failed: attempts %, correct %, XP %, coins %, recall %, mastery %, evidence %, distinct %, formats %, scheduled %, calc interval %',
      total_attempts,correct_attempts,xp_total,coin_total,recall_completed,
      v_mastery_score,v_evidence_count,v_distinct_items,v_formats_count,v_review_item_count,v_calculation_interval;
  END IF;
  IF has_function_privilege('authenticated','public.refresh_topic_mastery(uuid,uuid)','EXECUTE') THEN
    RAISE EXCEPTION 'Learners must not execute internal mastery refresh functions';
  END IF;
END;
$$;


-- Validate the real review workflow, including XP farming and quest isolation.
UPDATE public.spaced_repetition_items sri
SET due_at=now()-interval '1 minute'
FROM public.content_items ci
WHERE sri.content_item_id=ci.id AND ci.slug='ci-calculation'
  AND sri.user_id='00000000-0000-4000-8000-000000000001';

CREATE TEMP TABLE ci_review_session(id uuid);
GRANT ALL ON ci_review_session TO authenticated;
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
INSERT INTO ci_review_session
SELECT (public.start_spaced_repetition_session(
  (SELECT sri.id FROM public.spaced_repetition_items sri
   JOIN public.content_items ci ON ci.id=sri.content_item_id
   WHERE ci.slug='ci-calculation' AND sri.user_id='00000000-0000-4000-8000-000000000001')
)->>'session_id')::uuid;

DO $$
BEGIN
  BEGIN
    PERFORM public.submit_question_attempt(
      (SELECT cv.id FROM public.content_versions cv
       JOIN public.content_items ci ON ci.id=cv.content_item_id
       WHERE ci.slug='ci-multi-select' AND cv.status='published'),
      '{"answer":["a","b"]}'::jsonb,
      '00000000-0000-4000-8000-000000000206',
      (SELECT id FROM ci_review_session)
    );
    RAISE EXCEPTION 'Expected review item isolation to reject a different question';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Question does not belong to this review session' THEN RAISE; END IF;
  END;

  BEGIN
    PERFORM public.complete_quest_session((SELECT id FROM ci_review_session));
    RAISE EXCEPTION 'Expected quest completion to reject a review session';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'This is not a quest learning session' THEN RAISE; END IF;
  END;
END;
$$;

SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv
   JOIN public.content_items ci ON ci.id=cv.content_item_id
   WHERE ci.slug='ci-calculation' AND cv.status='published'),
  '{"answer":{"value":0,"unit":"mL"}}'::jsonb,
  '00000000-0000-4000-8000-000000000207',
  (SELECT id FROM ci_review_session)
);
SELECT public.complete_spaced_repetition_review((SELECT id FROM ci_review_session));
SELECT public.complete_spaced_repetition_review((SELECT id FROM ci_review_session));

RESET ROLE;
UPDATE public.spaced_repetition_items sri
SET due_at=now()-interval '1 minute'
FROM public.content_items ci
WHERE sri.content_item_id=ci.id AND ci.slug='ci-calculation'
  AND sri.user_id='00000000-0000-4000-8000-000000000001';
CREATE TEMP TABLE ci_review_session_two(id uuid);
GRANT ALL ON ci_review_session_two TO authenticated;
SET ROLE authenticated;
INSERT INTO ci_review_session_two
SELECT (public.start_spaced_repetition_session(
  (SELECT sri.id FROM public.spaced_repetition_items sri
   JOIN public.content_items ci ON ci.id=sri.content_item_id
   WHERE ci.slug='ci-calculation' AND sri.user_id='00000000-0000-4000-8000-000000000001')
)->>'session_id')::uuid;
SELECT public.submit_question_attempt(
  (SELECT cv.id FROM public.content_versions cv
   JOIN public.content_items ci ON ci.id=cv.content_item_id
   WHERE ci.slug='ci-calculation' AND cv.status='published'),
  '{"answer":{"value":2,"unit":"mL"}}'::jsonb,
  '00000000-0000-4000-8000-000000000208',
  (SELECT id FROM ci_review_session_two)
);
SELECT public.complete_spaced_repetition_review((SELECT id FROM ci_review_session_two));
SELECT public.complete_spaced_repetition_review((SELECT id FROM ci_review_session_two));

DO $$
BEGIN
  BEGIN
    PERFORM public.start_spaced_repetition_session(
      (SELECT sri.id FROM public.spaced_repetition_items sri
       JOIN public.content_items ci ON ci.id=sri.content_item_id
       WHERE ci.slug='ci-calculation' AND sri.user_id='00000000-0000-4000-8000-000000000001')
    );
    RAISE EXCEPTION 'Expected a future-due review to be unavailable';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'This review is not due yet' THEN RAISE; END IF;
  END;
END;
$$;
RESET ROLE;

DO $$
DECLARE
  v_review_attempts integer;
  v_completed_reviews integer;
  v_review_xp integer;
  v_question_xp_count integer;
  v_coin_total integer;
  v_mission_completed boolean;
  v_mission_reward_count integer;
  v_interval numeric;
  v_lapses integer;
  v_session_status text;
BEGIN
  SELECT count(*) INTO v_review_attempts
  FROM public.question_attempts a
  WHERE a.session_id IN ((SELECT id FROM ci_review_session),(SELECT id FROM ci_review_session_two));
  SELECT count(*) INTO v_completed_reviews
  FROM public.learning_sessions
  WHERE id IN ((SELECT id FROM ci_review_session),(SELECT id FROM ci_review_session_two))
    AND status='completed';
  SELECT coalesce(sum(amount),0) INTO v_review_xp
  FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND source_type='spaced_review' AND currency='xp';
  SELECT count(*) INTO v_question_xp_count
  FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND source_type='question_attempt' AND currency='xp';
  SELECT coalesce(sum(amount),0) INTO v_coin_total
  FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='coins';
  SELECT completed_at IS NOT NULL INTO v_mission_completed
  FROM public.user_daily_missions udm
  JOIN public.daily_missions dm ON dm.id=udm.mission_id
  WHERE udm.user_id='00000000-0000-4000-8000-000000000001' AND dm.slug='daily-review-one';
  SELECT count(*) INTO v_mission_reward_count
  FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001'
    AND idempotency_key like 'daily-mission-coins:%'
    AND metadata->>'mission_slug'='daily-review-one';
  SELECT sri.interval_days,sri.lapse_count INTO v_interval,v_lapses
  FROM public.spaced_repetition_items sri
  JOIN public.content_items ci ON ci.id=sri.content_item_id
  WHERE sri.user_id='00000000-0000-4000-8000-000000000001' AND ci.slug='ci-calculation';
  SELECT status INTO v_session_status FROM public.learning_sessions WHERE id=(SELECT id FROM ci_review_session);

  IF v_review_attempts<>2 OR v_completed_reviews<>2 OR v_review_xp<>10 OR v_question_xp_count<>6
     OR v_coin_total<>43 OR v_mission_completed IS DISTINCT FROM true
     OR v_mission_reward_count<>1 OR v_interval<>6 OR v_lapses<>1
     OR v_session_status<>'completed' THEN
    RAISE EXCEPTION 'Review workflow failed: attempts %, completed reviews %, review XP %, question XP events %, coins %, mission %, mission rewards %, interval %, lapses %, session %',
      v_review_attempts,v_completed_reviews,v_review_xp,v_question_xp_count,v_coin_total,v_mission_completed,
      v_mission_reward_count,v_interval,v_lapses,v_session_status;
  END IF;
END;
$$;
