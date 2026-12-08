"use server";

import { createClient } from "@/lib/supabase/server";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type QuestionSubmissionResult =
  | { ok: true; isCorrect: boolean; score: number; xpAwarded: number }
  | { ok: false; error: string };

export async function submitQuestion(
  contentVersionId: string,
  answer: unknown,
  clientSubmissionId: string,
): Promise<QuestionSubmissionResult> {
  if (!UUID_PATTERN.test(contentVersionId) || !UUID_PATTERN.test(clientSubmissionId)) {
    return { ok: false, error: "This question could not be submitted. Refresh and try again." };
  }

  let serialized: string;
  try {
    serialized = JSON.stringify(answer);
  } catch {
    return { ok: false, error: "Your answer could not be read. Please try again." };
  }
  if (!serialized || serialized.length > 4000 || answer === null || answer === undefined) {
    return { ok: false, error: "Enter a valid answer before submitting." };
  }

  let safeAnswer: JsonValue;
  try {
    safeAnswer = JSON.parse(serialized) as JsonValue;
  } catch {
    return { ok: false, error: "Your answer could not be processed. Please try again." };
  }

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase.rpc("submit_question_attempt", {
    p_content_version_id: contentVersionId,
    p_response: { answer: safeAnswer },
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
