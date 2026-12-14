export type ReviewDecisionInput = {
  itemType: unknown;
  assessment: string;
  decision: string;
};
export function validateReviewDecision(input: ReviewDecisionInput): string | null;
