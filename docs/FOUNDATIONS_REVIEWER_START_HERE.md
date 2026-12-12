# Foundations Realm — Reviewer Start Here

**Prepared:** 2026-12-12  
**Review scope:** 12 levels, eight clinical cases, Foundations Guardian boss battle, and the separate dosage-calculation package.  
**Purpose:** Give an appointed independent reviewer a single entry point, an exact review sequence, the required evidence standard, and clear decision outputs. This guide does not approve content.

## 1. What is ready and what is not

The review materials have been prepared in the repository. The reviewer should not need to write code, edit JSON, create answer keys in the public repository, run scripts, or make production changes.

The following are ready for review:
- All 12 level packages and their question-by-question handover.
- Eight clinical case briefs and decision prompts.
- Ten Foundations Guardian boss-battle questions and the separate boss review worksheet.
- Fifteen Dosage Calculation Foundations questions: five conceptual questions and ten simulation-only arithmetic questions.
- A 123-row national-source question audit.
- A reference audit and a reviewer-readiness tracker.

**Important distinction:** preparation, automated validation and CI do not establish clinical correctness. The packages remain Draft / Not submitted / Not published. No answer key, approval, import or publication is authorised by this guide.

## 2. Open these documents first

Read in this order:

1. `docs/FOUNDATIONS_REVIEWER_START_HERE.md` — this guide.
2. `docs/FOUNDATIONS_REVIEWER_READINESS_TRACKER.md` — reviewer roles, evidence limitations and release gates.
3. `docs/FOUNDATIONS_REFERENCE_AUDIT.md` — source currency, jurisdiction and exact-source limitations.
4. `docs/FOUNDATIONS_NATIONAL_SOURCE_QUESTION_AUDIT.md` — item-level evidence audit (123 rows).
5. `docs/FOUNDATIONS_CLINICAL_REVIEWER_HANDOVER.md` — all 12 levels, question stems, options, formats, explanations and source keys.
6. `docs/FOUNDATIONS_CLINICAL_CASE_REVIEWER_HANDOVER.md` — all eight case briefs and decision points.
7. `docs/CLINICAL_REVIEW_PACKET_FOUNDATIONS_BOSS_AND_DOSAGE.md` — boss-battle and dosage-specific worksheets and key requirements.

The exact package JSON at the assigned commit is authoritative for the current question text, options, item IDs, reference keys and version. If a handover differs from the package JSON, stop and report the mismatch; do not silently choose one.

## 3. Assignment boundaries

### General RN reviewer
The independent Nigerian RN reviewer may review:
- Levels 1–9: patient assessment, IPC and basic nursing procedures.
- Cases 01–06, subject to the specialist evidence gates in the handovers.
- All ten Foundations Guardian boss-battle questions.

The reviewer must only approve claims within their verified competence. Refer specialist laboratory, IPC or other claims for appropriate specialist input where needed.

### Medication-calculation review
Levels 10–12, Cases 07–08 and Dosage Calculation Foundations have a separate two-person requirement. Two distinct qualified medication-safety/calculation reviewers must independently review the relevant content. Each must solve all ten calculation questions before comparing results. One person's review cannot satisfy both independent reviews.

A qualified clinical pharmacist may be considered for one medication-review seat where the project's reviewer-governance rules permit; the second reviewer must still be a different person with relevant competence.

## 4. Required review method — every item, not just the lesson

For each question and case decision point, inspect all of the following:

1. Exact stem and clinical scenario.
2. Every option, matching pair, ordering element, image or other stimulus.
3. Intended learning objective and learner population.
4. Correct answer and every distractor.
5. Explanation and rationale.
6. Every declared reference key and the actual source.
7. Population, care setting, jurisdiction and scope-of-practice fit.
8. Whether the wording could cause unsafe action, delay escalation or imply unsupported certainty.
9. The private answer key and scoring/evaluator behaviour, in the protected review environment only.
10. Whether the item is fair, unambiguous and assesses the stated learning objective.

For each item, record:
- Item slug and exact package version/commit.
- Claim being assessed.
- Source title, issuing body, edition/date and jurisdiction.
- Exact printed page, section or clause.
- Whether that source directly supports the stem, answer and rationale.
- Decision: **Supported / Revise / Remove / Escalate**.
- Specific correction and evidence required, if applicable.

A source URL alone is not evidence. A broad policy statement must not be used to justify a detailed bedside sequence, dosage rule or facility workflow that the source does not actually specify.

## 5. Known evidence gates — do not guess

The question-level audit and reference audit identify these known limitations. Reviewers must apply them rather than fill gaps from memory:

- **Patient identification:** Do not claim a universal Nigerian bedside two-identifier count or discrepancy sequence unless the exact applicable source or current facility policy supports it. If unsupported, revise the item to test stopping and following approved policy without inventing a count or sequence.
- **Specimen workflow:** FMoH laboratory QMS guidance requires documented laboratory procedures but does not create one universal bedside collection/label/dispatch sequence. Check the receiving laboratory's current approved SOP. Revise or remove unsupported fixed-order questions.
- **IPC currency:** The NCDC/FMoH IPC Manual is September 2021 and states a three-year review interval. Formal revalidation after that interval is unconfirmed. Use its relevant national baseline cautiously and identify any newer authoritative replacement.
- **Vital signs, oxygen and escalation:** Do not import thresholds, oxygen targets or escalation algorithms from unrelated jurisdictions or uninspected documents. Confirm population, setting and exact current Nigerian/facility authority; otherwise revise or hold.
- **Documentation:** The National Health Act 2014 supports only the claims actually present in its provisions. Detailed charting formats, late-entry rules and correction sequences need directly applicable policy.
- **Medication safety and orders:** WHO resources provide systems-level context, not Nigerian bedside medication orders or local administration rules. Check current approved facility policy for medication checks, high-alert medicines, abbreviations, independent checks and escalation.
- **ADR versus medication error:** NAFDAC suspected adverse-reaction reporting is not the same as a facility's internal medication-error/incident process.
- **Calculations:** Do not invent a rounding rule, tolerance, infusion factor or administration instruction. Keep synthetic examples explicitly training-only. If local policy does not support an administration context, retain arithmetic-only framing or remove the item.

If the necessary local SOP is unavailable, mark the affected item **Revise / Remove / Escalate** and state exactly what document or clause is missing. Do not approve by assumption.

## 6. Boss battle — required checks

Review all ten questions and the briefing lesson, including all formats: MCQ, multiple-select, true/false, matching and ordering.

Pay particular attention to:
- Deterioration and escalation language.
- Patient identification and discrepancy wording.
- Hand hygiene and glove/PPE claims.
- Standard Precautions matching.
- Aseptic-field wording and procedure scope.
- Specimen identification, labelling and transport.
- Documentation and record-integrity claims.
- Pulse-oximeter signal troubleshooting versus assessment of the patient.
- Prioritisation, delegation and continuity of care.

The boss battle is theoretical learning only. It must never be represented as proof of procedural competence.

The reviewer must independently author or verify every private answer and scoring rule using the exact item IDs in the package. The public package must not contain keys or scoring rules.

## 7. Dosage calculations — two independent worksheets

The ten numerical items are:
- `calc-convert-grams-mg`
- `calc-convert-mg-mcg`
- `calc-tablet-quantity`
- `calc-liquid-volume`
- `calc-concentration`
- `calc-hourly-flow-rate`
- `calc-time-conversion`
- `calc-volume-total`
- `calc-drop-rate`
- `calc-microgram-to-mg`

Each of two reviewers must independently record the full calculation, dimensional cancellation, final value, requested unit, reasonableness check, accepted tolerance (if any), rationale and supporting source/policy. Use a second calculation method where feasible. Do not compare answers until both independent worksheets are complete.

The examples are synthetic arithmetic exercises, not prescriptions, patient-specific doses or instructions to administer medicines or fluids. No universal rounding rule or giving-set drop factor may be inferred.

## 8. Secure review and private answer keys

- Review decisions must be entered by the reviewer personally through the protected NurseQuest review workflow.
- The reviewer must inspect the exact version assigned and record the version/commit.
- Correct answers, scoring rules and private overlays must never be placed in public GitHub files, handovers, issue comments or learner-facing content.
- The project owner verifies identity, current professional registration, relevant competence, independence and consent out of band before granting access. Do not put registration numbers or unnecessary personal data in GitHub.
- Do not share dosage reviewers' proposed answers until both have completed their independent work.
- If the protected review packet or decision form is incomplete/unavailable, stop and report the blocker. Do not improvise an approval or use an author account to submit a review.

For each assigned package, the reviewer must submit a separate decision: **Approve / Revise and resubmit / Reject**, with comments, evidence and date/attestation. An overall approval must not conceal individual items marked revise, remove or escalate.

## 9. Completion checklist

### General RN review
- [ ] Assigned package versions and commit recorded.
- [ ] All questions in Levels 1–9 reviewed item by item.
- [ ] Cases 01–06 reviewed within competence and evidence limits.
- [ ] All ten boss-battle questions and briefing lesson reviewed.
- [ ] Each claim mapped to an exact source page/section or explicitly marked unsupported.
- [ ] Every private boss answer/scoring rule independently checked in the protected workflow.
- [ ] Corrections and removals identified precisely by item slug.
- [ ] Separate decision submitted for each assigned package.

### Medication review
- [ ] Two distinct reviewers credential-verified and assigned.
- [ ] Both independently reviewed Levels 10–12, Cases 07–08 and all 15 dosage questions.
- [ ] Both independently solved all ten numerical items before comparison.
- [ ] Discrepancies resolved and documented.
- [ ] Private keys and evaluator/tolerance behaviour checked in the protected workflow.
- [ ] Unsupported clinical-administration implications revised or removed.
- [ ] Separate decisions recorded from both reviewers.

### After review
- [ ] Content author addresses each finding without changing the reviewer's decision.
- [ ] Revised package versions are returned for re-review where required.
- [ ] Private overlays pass validation and receive the required human check.
- [ ] Updated content passes exact-head CI and applicable tests.
- [ ] Content remains draft until the separate publisher approval and release gates are satisfied.

## 10. What the reviewer is not being asked to do

The reviewer is not being asked to:
- Write or debug application code.
- Edit repository JSON or run command-line scripts.
- Create or approve production database migrations.
- Import or publish content.
- Accept AI-generated answers without independent verification.
- Certify a learner's practical competence from a game score.
- Approve a question whose source or local-policy basis is missing.

**Review outcome standard:** A careful “Revise,” “Remove” or “Escalate” is a successful review outcome when evidence is insufficient. Do not approve to help the project meet a deadline.
