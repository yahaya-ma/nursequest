-- Runs after all migrations and the base migration smoke test.
\set ON_ERROR_STOP on

UPDATE public.levels
SET publication_status='published'
WHERE slug='vital-signs-patient-assessment';

INSERT INTO public.quests(level_id,slug,title,sort_order,publication_status)
SELECT id,'ci-question-quest','CI question quest',1,'published'
FROM public.levels WHERE slug='vital-signs-patient-assessment';

INSERT INTO public.content_items(quest_id,item_type,slug,sort_order)
SELECT id,'question','ci-mcq',1
FROM public.quests WHERE slug='ci-question-quest';

INSERT INTO public.content_versions(
  content_item_id,version_number,status,content_json,published_at
)
SELECT id,1,'published',
  '{"schema_version":1,"question_format":"mcq","prompt":"CI fixture question","options":[{"id":"a","text":"A"},{"id":"b","text":"B"}],"explanation":"CI fixture explanation"}'::jsonb,
  now()
FROM public.content_items WHERE slug='ci-mcq';

INSERT INTO public.question_answer_keys(content_version_id,answer_key,evaluator_version)
SELECT id,'{"answer":"b"}'::jsonb,'strict-jsonb-v1'
FROM public.content_versions
WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='ci-mcq');

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
SELECT public.submit_question_attempt(
  (SELECT id FROM public.content_versions WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='ci-mcq')),
  '{"answer":"b"}'::jsonb,
  '00000000-0000-4000-8000-000000000101'
);
-- Same submission UUID must return the original result, not create a second reward.
SELECT public.submit_question_attempt(
  (SELECT id FROM public.content_versions WHERE content_item_id=(SELECT id FROM public.content_items WHERE slug='ci-mcq')),
  '{"answer":"a"}'::jsonb,
  '00000000-0000-4000-8000-000000000101'
);
RESET ROLE;

DO $$
DECLARE attempt_count integer; reward_count integer; xp_total integer; streak_count integer;
BEGIN
  SELECT count(*) INTO attempt_count FROM public.question_attempts
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  SELECT count(*) INTO reward_count FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='xp';
  SELECT coalesce(sum(amount),0) INTO xp_total FROM public.reward_ledger
  WHERE user_id='00000000-0000-4000-8000-000000000001' AND currency='xp';
  SELECT current_streak INTO streak_count FROM public.user_streaks
  WHERE user_id='00000000-0000-4000-8000-000000000001';
  IF attempt_count <> 1 OR reward_count <> 1 OR xp_total <> 10 OR streak_count <> 1 THEN
    RAISE EXCEPTION 'Validated submission/idempotency/reward/streak test failed: attempts %, rewards %, xp %, streak %',
      attempt_count,reward_count,xp_total,streak_count;
  END IF;
  IF has_table_privilege('authenticated','public.question_answer_keys','SELECT') THEN
    RAISE EXCEPTION 'Authenticated learner can read private answer keys';
  END IF;
END;
$$;
