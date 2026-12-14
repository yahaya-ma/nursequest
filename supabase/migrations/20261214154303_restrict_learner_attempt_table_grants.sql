-- Learners may read only their own attempt records through the existing RLS policies.
-- Question-answer keys remain inaccessible to anon/authenticated; submissions use
-- the SECURITY DEFINER evaluator and do not require direct table writes.
REVOKE ALL PRIVILEGES ON TABLE
  public.question_answer_keys,
  public.question_attempts,
  public.attempt_responses
FROM anon, authenticated;

GRANT SELECT ON TABLE
  public.question_attempts,
  public.attempt_responses
TO authenticated;

-- Explicitly retain the answer-key table as service-only.
