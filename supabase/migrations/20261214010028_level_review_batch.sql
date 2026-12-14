-- Submit one complete level review atomically while preserving per-item decisions.
-- The reviewer sees one level workspace and submits all pending items with one action.
CREATE OR REPLACE FUNCTION public.record_level_content_review(
  p_level_id uuid,
  p_reviews jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  actor_id uuid := (SELECT auth.uid());
  expected_count integer;
  submitted_count integer;
  distinct_count integer;
  entry jsonb;
  version_id uuid;
  item_decision text;
  review_notes text;
  result jsonb;
  results jsonb := '[]'::jsonb;
BEGIN
  IF actor_id IS NULL OR NOT public.has_role('clinical_reviewer') THEN
    RAISE EXCEPTION 'Clinical reviewer role required';
  END IF;
  IF p_level_id IS NULL OR jsonb_typeof(p_reviews) <> 'array' THEN
    RAISE EXCEPTION 'A level and review list are required';
  END IF;

  submitted_count := jsonb_array_length(p_reviews);
  IF submitted_count < 1 OR submitted_count > 100 THEN
    RAISE EXCEPTION 'A level review must contain between 1 and 100 items';
  END IF;

  SELECT count(*)
    INTO expected_count
    FROM public.content_versions cv
    JOIN public.content_items ci ON ci.id = cv.content_item_id
    JOIN public.quests q ON q.id = ci.quest_id
   WHERE q.level_id = p_level_id
     AND cv.status = 'in_review'
     AND cv.created_by IS DISTINCT FROM actor_id
     AND NOT EXISTS (
       SELECT 1 FROM public.content_review_decisions d
        WHERE d.content_version_id = cv.id
          AND d.reviewer_id = actor_id
     );

  IF expected_count <> submitted_count THEN
    RAISE EXCEPTION 'The level review is incomplete or has changed. Refresh the queue and review all remaining items. Expected %, received %', expected_count, submitted_count;
  END IF;

  SELECT count(DISTINCT value->>'content_version_id')
    INTO distinct_count
    FROM jsonb_array_elements(p_reviews);
  IF distinct_count <> submitted_count THEN
    RAISE EXCEPTION 'A content item appears more than once in this level review';
  END IF;

  -- Validate the entire bundle before recording any decision.
  FOR entry IN SELECT value FROM jsonb_array_elements(p_reviews)
  LOOP
    IF jsonb_typeof(entry) <> 'object'
       OR coalesce(entry->>'content_version_id','') = ''
       OR coalesce(entry->>'decision','') NOT IN ('approved','changes_requested','rejected')
       OR length(coalesce(entry->>'review_notes','')) > 16000 THEN
      RAISE EXCEPTION 'One or more level review entries are invalid';
    END IF;

    version_id := (entry->>'content_version_id')::uuid;
    IF NOT EXISTS (
      SELECT 1
        FROM public.content_versions cv
        JOIN public.content_items ci ON ci.id = cv.content_item_id
        JOIN public.quests q ON q.id = ci.quest_id
       WHERE cv.id = version_id
         AND q.level_id = p_level_id
         AND cv.status = 'in_review'
         AND cv.created_by IS DISTINCT FROM actor_id
         AND NOT EXISTS (
           SELECT 1 FROM public.content_review_decisions d
            WHERE d.content_version_id = cv.id
              AND d.reviewer_id = actor_id
         )
    ) THEN
      RAISE EXCEPTION 'A review item is no longer eligible or does not belong to this level';
    END IF;
  END LOOP;

  -- Existing decision RPC enforces reviewer identity, self-review prevention,
  -- status transitions, and the required independent-approval threshold.
  FOR entry IN SELECT value FROM jsonb_array_elements(p_reviews)
  LOOP
    version_id := (entry->>'content_version_id')::uuid;
    item_decision := entry->>'decision';
    review_notes := coalesce(entry->>'review_notes','');
    result := public.record_content_review_decision(version_id,item_decision,review_notes);
    results := results || jsonb_build_array(
      jsonb_build_object('content_version_id',version_id,'result',result)
    );
  END LOOP;

  RETURN jsonb_build_object(
    'level_id',p_level_id,
    'submitted_count',submitted_count,
    'results',results
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.record_level_content_review(uuid,jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.record_level_content_review(uuid,jsonb) FROM anon;
GRANT EXECUTE ON FUNCTION public.record_level_content_review(uuid,jsonb) TO authenticated;
COMMENT ON FUNCTION public.record_level_content_review(uuid,jsonb) IS
  'Atomically records one reviewer''s complete set of pending decisions for a single level. Each item retains its own decision and comments; the existing independent-review threshold remains authoritative.';
