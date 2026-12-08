"use server";

import { createClient } from "@/lib/supabase/server";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type QuestionSubmissionResult =
  | { ok: true; isCorrect: boolean; score: number; xpAwarded: number }
  | { ok: false; error: string };

export async function submitQuestion(
  contentVersionId: string,
  answer: string,
  clientSubmissionId: string,
): Promise<QuestionSubmissionResult> {
  if (!UUID_PATTERN.test(contentVersionId) || !UUID_PATTERN.test(clientSubmissionId)) {
    return { ok: false, error: "This question could not be submitted. Refresh and try again." };
  }
  if (typeof answer !== "string" || answer.length < 1 || answer.length > 500) {
    return { ok: false, error: "Choose an answer before submitting." };
  }

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase.rpc("submit_question_attempt", {
    p_content_version_id: contentVersionId,
    p_response: { answer },
    p_client_submission_id: clientSubmissionId,
    p_session_id: null,
  });

  if (error || !data || typeof data !== "object") {
    return { ok: false, error: "We could not submit your answer. Please try again." };
  }

  const result = data as { is_correct?: unknown; score?: unknown; xp_awarded?: unknown };
  if (typeof result.is_correct !== "boolean") {
    return { ok: false, error: "The server returned an invalid result. Please try again." };
  }

  return {
    ok: true,
    isCorrect: result.is_correct,
    score: typeof result.score === "number" ? result.score : 0,
    xpAwarded: typeof result.xp_awarded === "number" ? result.xp_awarded : 0,
  };
}
