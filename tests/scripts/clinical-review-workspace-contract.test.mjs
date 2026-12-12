import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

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
