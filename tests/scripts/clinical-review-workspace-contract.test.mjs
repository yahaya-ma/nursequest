import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateReviewDecision } from "../../lib/review-decision-validation.mjs";

const page = await readFile(new URL("../../app/staff/page.tsx", import.meta.url), "utf8");
const actions = await readFile(new URL("../../app/staff/actions.ts", import.meta.url), "utf8");

test("review queue is described as eligible work, not falsely as named assignments", () => {
  assert.match(page, /Available for independent clinical review/);
  assert.match(page, /it is not a named assignment list/);
  assert.doesNotMatch(page, /Clinical reviews assigned to you/);
});

test("review submission form is rendered only when the complete review packet is available", () => {
  const packetGuard = /\{reviewPacketMap\.has\(version\.id\)\?<form action=\{recordReviewAction\}/;
  assert.match(page, packetGuard);
  assert.match(page, /This review packet is unavailable\. Submission is disabled until the complete packet can be loaded\./);
});

test("review form exposes structured clinical findings and independent decision", () => {
  for (const field of ["questionAssessment", "questionComment", "suggestedCorrection", "supportingEvidence", "calculationWorking", "decision", "reviewNotes"]) {
    assert.match(page, new RegExp('name="' + field + '"'));
  }
  assert.match(actions, /allowedAssessments/);
  assert.match(actions, /allowedDecisions/);
  assert.match(actions, /assessment==="needs_correction"&&!correction\.trim\(\)&&!comment\.trim\(\)/);
  assert.match(actions, /record_content_review_decision/);
  assert.match(actions, /get_content_review_packet/);
  assert.match(actions, /complete review packet is unavailable\. No clinical review decision was recorded/);
});

test("review decision validation rejects contradictory correction approvals", () => {
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "needs_correction", decision: "approved" }),
    /cannot receive an overall approval/
  );
  assert.equal(
    validateReviewDecision({ itemType: "question", assessment: "needs_correction", decision: "changes_requested" }),
    null
  );
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "needs_correction", decision: "rejected" }),
    /request changes and resubmission/
  );
});

test("review decision validation requires removal recommendations to reject the version", () => {
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "remove", decision: "approved" }),
    /requires an overall rejection/
  );
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "remove", decision: "changes_requested" }),
    /requires an overall rejection/
  );
  assert.equal(
    validateReviewDecision({ itemType: "question", assessment: "remove", decision: "rejected" }),
    null
  );
});

test("not-applicable assessment is required for non-question content", () => {
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "not_applicable", decision: "approved" }),
    /only be selected for non-question/
  );
  assert.match(
    validateReviewDecision({ itemType: "lesson", assessment: "correct", decision: "approved" }),
    /select not applicable/
  );
  assert.equal(
    validateReviewDecision({ itemType: "lesson", assessment: "not_applicable", decision: "approved" }),
    null
  );
  assert.equal(
    validateReviewDecision({ itemType: "lesson", assessment: "not_applicable", decision: "changes_requested" }),
    null
  );
});

test("question assessment and overall decision must agree", () => {
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "needs_correction", decision: "rejected" }),
    /request changes and resubmission/
  );
  assert.match(
    validateReviewDecision({ itemType: "question", assessment: "correct", decision: "rejected" }),
    /cannot be rejected/
  );
  assert.equal(
    validateReviewDecision({ itemType: "question", assessment: "correct", decision: "approved" }),
    null
  );
});

test("server action enforces consistency after loading the protected review packet", () => {
  assert.match(actions, /validateReviewDecision\(\{itemType:reviewPacket\.item_type,assessment,decision\}\)/);
  assert.match(actions, /if\(decisionError\) back\(decisionError\)/);
});

test("reviewer sees the complete submitted content and dated source metadata", () => {
  assert.match(page, /Inspect complete submitted content data/);
  assert.match(page, /JSON\.stringify\(reviewPacketMap\.get\(version\.id\)\?\.content_json,null,2\)/);
  assert.match(page, /Publication date not supplied/);
  assert.match(page, /reference\.updated_date/);
  assert.match(page, /reference\.notes/);
});

test("overall decision requires an explicit reviewer choice and explains consistency rules", () => {
  assert.match(page, /defaultValue=""/);
  assert.match(page, /Select your decision after assessing the evidence/);
  assert.match(page, /Decision consistency:/);
  assert.match(page, /The server checks this before recording a decision/);
});
