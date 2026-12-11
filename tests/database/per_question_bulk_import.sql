\set ON_ERROR_STOP on

-- CI-only runtime tests for the question-specific bulk-import RPC.
CREATE TEMP TABLE ci_bulk_import_ids(kind text primary key,id uuid not null);
GRANT ALL ON ci_bulk_import_ids TO authenticated;

SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',false);

INSERT INTO ci_bulk_import_ids VALUES(
  'quest',
  public.create_content_quest(
    (SELECT id FROM public.levels WHERE publication_status='draft' ORDER BY slug LIMIT 1),
    'ci-per-question-reference-quest','Per-question reference import fixture',
    'CI-only draft quest for testing reference-specific bulk import.',
    'practice',90,
    ARRAY[(SELECT id FROM public.learning_topics WHERE slug='ci-foundations-topic')]
  )
);

INSERT INTO ci_bulk_import_ids VALUES(
  'reference_a',
  public.create_clinical_reference(
    'CI Assessment Reference A','CI Test Publisher','CI test jurisdiction',
    'https://example.org/ci-reference-a',date '2025-01-01',date '2026-01-01',
    'Test-only reference A.'
  )
);
INSERT INTO ci_bulk_import_ids VALUES(
  'reference_b',
  public.create_clinical_reference(
    'CI Assessment Reference B','CI Test Publisher','CI test jurisdiction',
    'https://example.org/ci-reference-b',date '2025-01-01',date '2026-01-01',
    'Test-only reference B.'
  )
);

SELECT public.create_content_question_bundle_v2(
  (SELECT id FROM ci_bulk_import_ids WHERE kind='quest'),
  jsonb_build_array(
    jsonb_build_object(
      'slug','ci-reference-question-a','sort_order',1,'item_type','question',
      'content_json','{"schema_version":1,"question_format":"mcq","prompt":"CI reference A prompt?","options":[{"id":"a","text":"A"},{"id":"b","text":"B"}],"explanation":"Test explanation A."}'::jsonb,
      'answer_key','{"answer":"a"}'::jsonb,
      'rationale','CI test rationale for reference A.',
      'reference_ids',jsonb_build_array((SELECT id::text FROM ci_bulk_import_ids WHERE kind='reference_a'))
    ),
    jsonb_build_object(
      'slug','ci-reference-question-b','sort_order',2,'item_type','question',
      'content_json','{"schema_version":1,"question_format":"mcq","prompt":"CI reference B prompt?","options":[{"id":"a","text":"A"},{"id":"b","text":"B"}],"explanation":"Test explanation B."}'::jsonb,
      'answer_key','{"answer":"b"}'::jsonb,
      'rationale','CI test rationale for reference B.',
      'reference_ids',jsonb_build_array((SELECT id::text FROM ci_bulk_import_ids WHERE kind='reference_b'))
    )
  ),
  'format-evaluators-v1'
);

RESET ROLE;

DO $body$
DECLARE
  v_quest_id uuid := (SELECT id FROM ci_bulk_import_ids WHERE kind='quest');
  count_items integer;
  count_versions integer;
  count_draft integer;
  count_keys integer;
  count_a integer;
  count_b integer;
BEGIN
  SELECT count(*) INTO count_items FROM public.content_items ci
  WHERE ci.quest_id=v_quest_id AND item_type='question';
  SELECT count(*) INTO count_versions FROM public.content_versions cv
  JOIN public.content_items ci ON ci.id=cv.content_item_id
  WHERE ci.quest_id=v_quest_id;
  SELECT count(*) INTO count_draft FROM public.content_versions cv
  JOIN public.content_items ci ON ci.id=cv.content_item_id
  WHERE ci.quest_id=v_quest_id AND cv.status='draft';
  SELECT count(*) INTO count_keys FROM public.question_answer_keys qak
  JOIN public.content_versions cv ON cv.id=qak.content_version_id
  JOIN public.content_items ci ON ci.id=cv.content_item_id
  WHERE ci.quest_id=v_quest_id;
  SELECT count(*) INTO count_a FROM public.content_version_references cvr
  JOIN public.content_versions cv ON cv.id=cvr.content_version_id
  JOIN public.content_items ci ON ci.id=cv.content_item_id
  WHERE ci.quest_id=v_quest_id AND cvr.clinical_reference_id=(SELECT id FROM ci_bulk_import_ids WHERE kind='reference_a');
  SELECT count(*) INTO count_b FROM public.content_version_references cvr
  JOIN public.content_versions cv ON cv.id=cvr.content_version_id
  JOIN public.content_items ci ON ci.id=cv.content_item_id
  WHERE ci.quest_id=v_quest_id AND cvr.clinical_reference_id=(SELECT id FROM ci_bulk_import_ids WHERE kind='reference_b');

  IF count_items<>2 OR count_versions<>2 OR count_draft<>2 OR count_keys<>2 OR count_a<>1 OR count_b<>1 THEN
    RAISE EXCEPTION 'Bulk import verification failed: items %, versions %, drafts %, keys %, ref A %, ref B %',
      count_items,count_versions,count_draft,count_keys,count_a,count_b;
  END IF;
END;
$body$;

-- Duplicate sort orders must reject the whole bundle before creating any rows.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',false);
DO $body$
DECLARE
  before_count integer;
  after_count integer;
BEGIN
  SELECT count(*) INTO before_count FROM public.content_items ci
  WHERE ci.quest_id=(SELECT id FROM ci_bulk_import_ids WHERE kind='quest');

  BEGIN
    PERFORM public.create_content_question_bundle_v2(
      (SELECT id FROM ci_bulk_import_ids WHERE kind='quest'),
      jsonb_build_array(
        jsonb_build_object('slug','ci-duplicate-a','sort_order',3),
        jsonb_build_object('slug','ci-duplicate-b','sort_order',3)
      ),
      'format-evaluators-v1'
    );
    RAISE EXCEPTION 'Expected duplicate sort orders to be rejected';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM<>'Question bundle contains duplicate slugs or sort orders' THEN RAISE; END IF;
  END;

  SELECT count(*) INTO after_count FROM public.content_items ci
  WHERE ci.quest_id=(SELECT id FROM ci_bulk_import_ids WHERE kind='quest');
  IF after_count<>before_count THEN
    RAISE EXCEPTION 'Rejected bundle created content items unexpectedly';
  END IF;
END;
$body$;

RESET ROLE;
