import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateReviewDecision } from "../../lib/review-decision-validation.mjs";

const page = await readFile(new URL("../../app/staff/page.tsx", import.meta.url), "utf8");
const form = await readFile(new URL("../../app/staff/LevelReviewForm.tsx", import.meta.url), "utf8");
const actions = await readFile(new URL("../../app/staff/actions.ts", import.meta.url), "utf8");
const migration = await readFile(new URL("../../supabase/migrations/20261214010028_level_review_batch.sql", import.meta.url), "utf8");

test("review queue groups all eligible content into its curriculum level", () => {
  assert.match(page, /Review content by level/);
  assert.match(page, /levelReviewGroups/);
  assert.match(page, /group\.items\.sort\(\(a,b\)=>a\.questSortOrder-b\.questSortOrder\|\|a\.itemSortOrder-b\.itemSortOrder/);
  assert.match(page, /levels\(id,slug,title,regions\(title\)\)/);
  assert.match(page, /No partial level submission is allowed/);
  assert.doesNotMatch(page, /Clinical reviews assigned to you/);
});

test("reviewer completes a level through one consolidated form", () => {
  assert.match(form, /action=\{recordLevelReviewAction\}/);
  assert.match(form, /Submit review for this entire level/);
  assert.match(form, /name="versionId"/);
  assert.match(form, /name=\{"assessment_" \+ item\.versionId\}/);
  assert.match(form, /name=\{"comment_" \+ item\.versionId\}/);
  assert.match(form, /name=\{"correction_" \+ item\.versionId\}/);
  assert.match(form, /Overall level comment/);
  assert.match(form, /View complete submitted content and protected answer/);
  assert.doesNotMatch(page, /action=\{recordReviewAction\}/);
});

test("content authors receive every structured reviewer comment against the exact item", () => {
  assert.match(page, /Comments from clinical reviewers/);
  assert.match(page, /content_review_decisions/);
  assert.match(page, /question_comment/);
  assert.match(page, /suggested_correction/);
  assert.match(page, /supporting_evidence/);
  assert.match(page, /independent_calculation_working/);
  assert.match(page, /overall_comment/);
});

test("level submission validates every item and its protected packet before one atomic RPC", () => {
  assert.match(actions, /recordLevelReviewAction/);
  assert.match(actions, /Choose an assessment for every question in this level/);
  assert.match(actions, /For every requested change or rejection, add a short comment/);
  assert.match(actions, /Show your independent calculation working for every calculation question/);
  assert.match(actions, /get_content_review_packet/);
  assert.match(actions, /record_level_content_review/);
  assert.match(actions, /No decisions were submitted/);
});

test("database RPC rejects incomplete, duplicate, cross-level and ineligible review bundles", () => {
  assert.match(migration, /expected_count <> submitted_count/);
  assert.match(migration, /count\(DISTINCT value->>'content_version_id'\)/);
  assert.match(migration, /q\.level_id = p_level_id/);
  assert.match(migration, /cv\.status = 'in_review'/);
  assert.match(migration, /public\.record_content_review_decision/);
  assert.match(migration, /GRANT EXECUTE ON FUNCTION public\.record_level_content_review\(uuid,jsonb\) TO authenticated/);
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
