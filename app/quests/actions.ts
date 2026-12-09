"use server";

import { createClient } from "@/lib/supabase/server";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type SessionStartResult =
  | { ok: true; sessionId: string; completedVersionIds: string[]; results: Record<string, { isCorrect: boolean; xpAwarded: number }> }
  | { ok: false; error: string };

export type QuestionSubmissionResult =
  | { ok: true; isCorrect: boolean; score: number; xpAwarded: number }
  | { ok: false; error: string };

export type QuestCompletionResult =
  | { ok: true; completed: boolean; levelCompleted: boolean; nextLevelUnlocked: boolean; xpAwarded: number }
  | { ok: false; error: string };

export async function startQuestSession(questId: string): Promise<SessionStartResult> {
  if (!UUID_PATTERN.test(questId)) return { ok: false, error: "This quest could not be opened. Refresh and try again." };

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase.rpc("start_quest_session", { p_quest_id: questId });
  const sessionId = data && typeof data === "object" && "session_id" in data
    ? (data as { session_id?: unknown }).session_id : null;
  if (error || typeof sessionId !== "string" || !UUID_PATTERN.test(sessionId)) {
    return { ok: false, error: error?.message === "This level is still locked"
      ? "Complete the previous level to unlock this one."
      : "We could not start this learning session. Please try again." };
  }

  const { data: attempts } = await supabase.from("question_attempts")
    .select("content_version_id,is_correct")
    .eq("session_id", sessionId)
    .eq("user_id", user.id)
    .not("submitted_at", "is", null)
    .order("submitted_at", { ascending: true });

  const completedVersionIds = (attempts ?? []).map((attempt) => attempt.content_version_id);
  const results: Record<string, { isCorrect: boolean; xpAwarded: number }> = {};
  for (const attempt of attempts ?? []) {
    if (typeof attempt.is_correct === "boolean") {
      results[attempt.content_version_id] = { isCorrect: attempt.is_correct, xpAwarded: 0 };
    }
  }

  return { ok: true, sessionId, completedVersionIds, results };
}

export async function startSpacedRepetitionSession(reviewItemId: string): Promise<SessionStartResult> {
  if (!UUID_PATTERN.test(reviewItemId)) return { ok: false, error: "This review item is invalid." };

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase.rpc("start_spaced_repetition_session", {
    p_review_item_id: reviewItemId,
  });
  const sessionId = data && typeof data === "object" && "session_id" in data
    ? (data as { session_id?: unknown }).session_id : null;
  if (error || typeof sessionId !== "string" || !UUID_PATTERN.test(sessionId)) {
    return { ok: false, error: error?.message?.includes("not due yet")
      ? "This question is not due for review yet."
      : "We could not start this review. Please try again." };
  }

  const { data: attempts } = await supabase.from("question_attempts")
    .select("content_version_id,is_correct")
    .eq("session_id", sessionId)
    .eq("user_id", user.id)
    .not("submitted_at", "is", null)
    .order("submitted_at", { ascending: true });

  const completedVersionIds = (attempts ?? []).map((attempt) => attempt.content_version_id);
  const results: Record<string, { isCorrect: boolean; xpAwarded: number }> = {};
  for (const attempt of attempts ?? []) {
    if (typeof attempt.is_correct === "boolean") {
      results[attempt.content_version_id] = { isCorrect: attempt.is_correct, xpAwarded: 0 };
    }
  }
  return { ok: true, sessionId, completedVersionIds, results };
}

export type ReviewCompletionResult =
  | { ok: true; completed: true; correct: boolean; xpAwarded: number; intervalDays: number; nextDueAt: string }
  | { ok: false; error: string };

export async function completeSpacedRepetitionReview(sessionId: string): Promise<ReviewCompletionResult> {
  if (!UUID_PATTERN.test(sessionId)) return { ok: false, error: "This review session is invalid." };

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase.rpc("complete_spaced_repetition_review", {
    p_session_id: sessionId,
  });
  if (error || !data || typeof data !== "object") {
    return { ok: false, error: error?.message?.includes("Submit the review question")
      ? "Submit the review question before finishing."
      : "We could not complete this review. Please try again." };
  }

  const result = data as {
    completed?: unknown;
    correct?: unknown;
    xp_awarded?: unknown;
    interval_days?: unknown;
    next_due_at?: unknown;
  };
  if (result.completed !== true || typeof result.next_due_at !== "string") {
    return { ok: false, error: "The server could not verify this review." };
  }
  return {
    ok: true,
    completed: true,
    correct: result.correct === true,
    xpAwarded: typeof result.xp_awarded === "number" ? result.xp_awarded : 0,
    intervalDays: typeof result.interval_days === "number" ? result.interval_days : 1,
    nextDueAt: result.next_due_at,
  };
}

export async function submitQuestion(
  contentVersionId: string,
  answer: unknown,
  clientSubmissionId: string,
  sessionId: string,
): Promise<QuestionSubmissionResult> {
  if (!UUID_PATTERN.test(contentVersionId) || !UUID_PATTERN.test(clientSubmissionId) || !UUID_PATTERN.test(sessionId)) {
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
    p_session_id: sessionId,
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

export async function completeQuestSession(sessionId: string): Promise<QuestCompletionResult> {
  if (!UUID_PATTERN.test(sessionId)) return { ok: false, error: "This learning session is invalid. Refresh the quest." };

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Your session has expired. Sign in again." };

  const { data, error } = await supabase.rpc("complete_quest_session", { p_session_id: sessionId });
  if (error || !data || typeof data !== "object") {
    return { ok: false, error: error?.message?.includes("Complete every required question")
      ? "Answer every required question before completing this quest."
      : "We could not complete this quest yet. Please try again." };
  }

  const result = data as {
    completed?: unknown;
    level_completed?: unknown;
    next_level_unlocked?: unknown;
    xp_awarded?: unknown;
  };
  if (result.completed !== true) return { ok: false, error: "The server could not verify quest completion." };

  return {
    ok: true,
    completed: true,
    levelCompleted: result.level_completed === true,
    nextLevelUnlocked: result.next_level_unlocked === true,
    xpAwarded: typeof result.xp_awarded === "number" ? result.xp_awarded : 0,
  };
}


export type ClinicalIssueCategory =
  | "clinical_accuracy"
  | "outdated_reference"
  | "unclear_explanation"
  | "answer_or_rationale"
  | "technical_issue"
  | "other";

export type ClinicalIssueReportResult =
  | { ok: true }
  | { ok: false; error: string };

const CLINICAL_ISSUE_CATEGORIES: ClinicalIssueCategory[] = [
  "clinical_accuracy",
  "outdated_reference",
  "unclear_explanation",
  "answer_or_rationale",
  "technical_issue",
  "other",
];

export async function reportClinicalContentIssue(
  contentVersionId: string,
  category: ClinicalIssueCategory,
  description: string,
): Promise<ClinicalIssueReportResult> {
  if (!UUID_PATTERN.test(contentVersionId)) {
    return { ok: false, error: "This content reference is invalid. Refresh the page and try again." };
  }
  if (!CLINICAL_ISSUE_CATEGORIES.includes(category)) {
    return { ok: false, error: "Choose a valid report category." };
  }
  const trimmedDescription = description.trim();
  if (trimmedDescription.length < 10 || trimmedDescription.length > 4000) {
    return { ok: false, error: "Describe the issue in 10–4,000 characters." };
  }

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { ok: false, error: "Sign in again before submitting a report." };
  }

  const { data, error } = await supabase
    .from("clinical_error_reports")
    .insert({
      reporter_id: user.id,
      content_version_id: contentVersionId,
      category,
      description: trimmedDescription,
      status: "submitted",
    })
    .select("id")
    .single();

  if (error || !data?.id) {
    return { ok: false, error: "Your report could not be submitted. Please try again." };
  }
  return { ok: true };
}
