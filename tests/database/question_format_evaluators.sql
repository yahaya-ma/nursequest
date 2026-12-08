-- Runs after migrations and validated_question_submissions.sql.
\set ON_ERROR_STOP on

INSERT INTO public.quests(level_id,slug,title,sort_order,publication_status)
SELECT level_id,'ci-format-quest','CI format quest',2,'published'
FROM public.quests WHERE slug='ci-question-quest';

INSERT INTO public.learning_topics(slug,title)
VALUES ('ci-foundations-topic','CI Foundations Topic');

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
  SELECT v_mastery_score,v_evidence_count,distinct_item_count,formats_represented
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
