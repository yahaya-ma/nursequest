export type ReviewDecisionInput = {
  itemType: unknown;
  assessment: string;
  decision: string;
};

/**
 * Prevents an overall approval from contradicting the reviewer's item-level
 * assessment. Returns a user-facing validation error, or null when consistent.
 */
export function validateReviewDecision(input: ReviewDecisionInput): string | null {
  const { itemType, assessment, decision } = input;

  if (assessment === "needs_correction" && decision === "approved") {
    return "A question marked as needing correction cannot receive an overall approval. Request changes or reject the version.";
  }
  if (assessment === "remove" && decision !== "rejected") {
    return "A question marked for removal requires an overall rejection.";
  }
  if (assessment === "not_applicable" && itemType === "question") {
    return "Not applicable can only be selected for non-question content.";
  }
  if (assessment === "not_applicable" && decision === "approved" && itemType === "question") {
    return "A question cannot be approved with a not-applicable assessment.";
  }

  return null;
}
