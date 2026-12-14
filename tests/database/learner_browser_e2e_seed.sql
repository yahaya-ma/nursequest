-- Disposable learner fixture for isolated Playwright verification only.
-- Executed only against the local Supabase stack created by GitHub Actions.
-- The synthetic question's answer key stays server-side; the browser never receives it.
\set ON_ERROR_STOP on
BEGIN;
UPDATE public.profiles
   SET display_name='NurseQuest E2E Learner',
       pathway='nursing_student',
       onboarding_completed_at=now()
 WHERE id=:'learner_id'::uuid;

WITH region AS (
  SELECT r.id
  FROM public.regions r
  JOIN public.worlds w ON w.id=r.world_id
  WHERE w.slug='foundations-realm'
    AND r.slug='vital-signs-patient-assessment'
),
level AS (
  INSERT INTO public.levels(region_id,slug,title,description,sort_order,difficulty,publication_status)
  SELECT id,'e2e-learner-level','E2E Learner Test Level',
         'Synthetic navigation and offline-sync fixture; not clinical teaching content.',0,1,'published'
  FROM region
  RETURNING id
),
quest AS (
  INSERT INTO public.quests(level_id,slug,title,description,quest_type,sort_order,publication_status)
  SELECT id,'e2e-learner-quest','E2E Learner Test Quest',
         'Synthetic navigation and offline-sync fixture; not clinical teaching content.','lesson',1,'published'
  FROM level
  RETURNING id
),
lesson_item AS (
  INSERT INTO public.content_items(quest_id,item_type,slug,sort_order,is_required)
  SELECT id,'lesson','e2e-learner-lesson',1,true FROM quest
  RETURNING id
),
lesson_version AS (
  INSERT INTO public.content_versions(content_item_id,version_number,status,content_json,rationale,published_at)
  SELECT id,1,'published',
         '{"title":"Synthetic learner lesson","heading":"Browser journey verified","body":"This is a disposable test fixture and contains no clinical instructions."}'::jsonb,
         'Synthetic CI-only navigation fixture. Not clinical teaching content.',
         now()
  FROM lesson_item
  RETURNING id
),
question_item AS (
  INSERT INTO public.content_items(quest_id,item_type,slug,sort_order,is_required)
  SELECT id,'question','e2e-learner-question',2,true FROM quest
  RETURNING id
),
question_version AS (
  INSERT INTO public.content_versions(content_item_id,version_number,status,content_json,rationale,published_at)
  SELECT id,1,'published',
         '{"schema_version":1,"question_format":"mcq","prompt":"Synthetic offline synchronization question: select Option A.","options":[{"id":"a","text":"Option A"},{"id":"b","text":"Option B"}],"explanation":"Synthetic CI-only feedback. This is not clinical teaching content."}'::jsonb,
         'Synthetic CI-only answer rationale. Not clinical teaching content.',
         now()
  FROM question_item
  RETURNING id
)
INSERT INTO public.question_answer_keys(content_version_id,answer_key,evaluator_version)
SELECT id,'{"answer":"a"}'::jsonb,'strict-jsonb-v1'
FROM question_version;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.levels l
    JOIN public.regions r ON r.id=l.region_id
    JOIN public.worlds w ON w.id=r.world_id
    JOIN public.quests q ON q.level_id=l.id
    JOIN public.content_items ci ON ci.quest_id=q.id
    JOIN public.content_versions cv ON cv.content_item_id=ci.id
    WHERE w.slug='foundations-realm'
      AND r.slug='vital-signs-patient-assessment'
      AND l.slug='e2e-learner-level' AND l.publication_status='published'
      AND q.slug='e2e-learner-quest' AND q.publication_status='published'
      AND ci.slug='e2e-learner-question' AND cv.status='published'
      AND EXISTS (
        SELECT 1 FROM public.question_answer_keys qak
        WHERE qak.content_version_id=cv.id AND qak.answer_key->>'answer'='a'
      )
  ) THEN
    RAISE EXCEPTION 'Disposable learner lesson/question fixture did not seed completely';
  END IF;
END $$;
COMMIT;
