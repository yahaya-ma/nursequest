/**
 * Prevent contradictory item-level assessments and overall clinical decisions.
 * Returns a user-facing validation error, or null when the decision is consistent.
 * @param {{itemType: unknown, assessment: string, decision: string}} input
 */
export function validateReviewDecision({ itemType, assessment, decision }) {
  const isQuestion = itemType === "question";
  if (isQuestion && assessment === "not_applicable") {
    return "Not applicable can only be selected for non-question content.";
  }
  if (!isQuestion && assessment !== "not_applicable") {
    return "For lesson or non-question content, select not applicable for the question assessment and explain any content-level concern in the overall note.";
  }
  if (assessment === "needs_correction" && decision !== "changes_requested") {
    return "A question marked as needing correction cannot receive an overall approval or rejection; request changes and resubmission.";
  }
  if (assessment === "remove" && decision !== "rejected") {
    return "A question marked for removal requires an overall rejection.";
  }
  if (assessment === "correct" && decision === "rejected") {
    return "A question assessed as correct cannot be rejected without identifying a removal or correction concern.";
  }
  return null;
}
