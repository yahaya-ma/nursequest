# AI-assisted clinical pre-review — Foundations Guardian and Dosage Calculation Foundations
**Date:** 2026-12-12  
**Scope:** Read-only review of the exact public draft packages and supplied references on the integration branch.  
**Status:** Preliminary editorial, evidence-traceability and arithmetic screen only. This is not an independent clinical review, professional sign-off, answer-key approval or publication decision.

## 1. Package inventory

| Package | Contents | Required human review |
|---|---:|---|
| Foundations Guardian | 1 briefing + 10 required questions across MCQ, multiple-select, true/false, matching and ordering | 1 independent, currently registered Nigerian RN |
| Dosage Calculation Foundations | 15 required questions, including 10 simulation-only calculation items | 2 distinct independent reviewers with medication-calculation competence |

Both packages remain `draft`, `not_submitted` and `not_published`. Public package JSON contains no answer keys or scoring rules. Private answer-key candidate overlays are generated separately and must remain outside Git.

## 2. Evidence checked

- WHO Standard Precautions aide-memoire (2022): standard precautions are minimum IPC practices; risk-based PPE, hand hygiene, sharps safety and respiratory hygiene are relevant. Gloves do not replace hand hygiene.
- WHO Guidelines on Drawing Blood (2010): patient/request matching, specimen quality, written SOPs for each step, safe collection and transport. WHO explicitly expects institutions to establish SOPs; this source does not justify guessing a facility-specific sequence.
- Nigeria Federal Ministry of Health and Social Welfare, National Guideline for the Implementation of Medical Laboratory Quality Management System (October 2025): requires documented pre-analytical procedures for sample collection/handling, transportation, storage and sample acceptance/rejection.
- Current official NMCN Code of Professional Conduct page: professional accountability, confidentiality and evidence-based practice. The current official page does not display a clear revision date; reviewers must confirm the applicable edition.
- WHO Medication without Harm (2024) and Medication Safety in High-risk Situations (2019): systems-based medication safety and high-risk situations; these are not Nigerian prescribing, dosing, administration, rounding or facility SOPs.
- OpenRN/NCBI Nursing Skills (2023) math-calculation chapter: general dimensional analysis and calculation method only, not Nigerian medication policy.

## 3. Foundations Guardian — preliminary item screen

| Item | Preliminary screen | Human reviewer focus |
|---|---|---|
| Deterioration | Safe direction: assess the patient, seek urgent assistance and use the facility escalation pathway; no universal numeric trigger is invented. | Confirm wording fits Nigerian scope and escalation systems without implying one named track. |
| Patient identification | Rejects bed number and requires matching patient, band and request. | **Clarify the title/slug “two identifier checks”: the learner-facing stem does not explicitly say “two identifiers”.** Confirm the approved identifiers and wording against facility policy; revise the stem or title if needed. |
| Gloves/hand hygiene | Consistent with WHO: gloves do not replace hand hygiene. | Confirm hand-hygiene moments are not overgeneralised as “before and after every patient contact” where the actual WHO five-moments wording is intended. |
| Standard precautions matching | The four conceptual matches are coherent. | Check the exact learner-visible IDs and ensure the explanation does not imply PPE alone prevents transmission. |
| Specimen workflow | High-level order is plausible, and the stem already defers to local procedure. | **Conditional hold:** the fixed ordering key must be checked against the receiving facility's current laboratory SOP. Nigeria's 2025 guideline requires documented local pre-analytical procedures; it does not supply a universal bedside sequence. Do not approve by inference. |
| Contaminated key part/field | Stop and restore aseptic conditions is the safe principle. | Ensure “replace/re-establish” remains procedure-specific and does not imply wiping a contaminated item with an unspecified product. |
| Documentation | Accurate, objective, timely records and transparent corrections are appropriate principles. | Confirm the NMCN Code and National Health Act references are mapped to the exact claims; do not imply the Act prescribes a specific charting format. |
| Pulse oximeter | Correctly prioritises patient assessment and escalation over an isolated device display. | Ensure no numeric threshold or device-specific troubleshooting is implied. |
| Reassessment | Ongoing assessment is correctly emphasised. | Confirm the explanation remains tied to patient condition, care plan and policy. |
| Prioritisation | Correctly prioritises immediate risk and obtaining help while maintaining safety for the other patient. | Check wording does not imply abandoning the other patient or exceeding scope. |

### Package changes made during this pre-review

- Added the current official NMCN Code URL to the documentation question's source set.
- Added the Nigerian Federal Ministry of Health 2025 laboratory quality guideline to the specimen workflow question's source set, with a caution that the local SOP controls the exact sequence.
- Updated the Dosage Calculation package's NMCN Code link to the current official Council domain.
- The public package files remain draft-only and contain no private scoring data.

## 4. Dosage Calculation Foundations — arithmetic screen

A separate AI arithmetic pass was performed on the ten fictional calculation prompts using dimensional analysis. Candidate results are held only in the local private overlay bundle, not in this public report. The checks cover:
- g to mg;
- mg to mcg;
- target quantity / tablet strength;
- target quantity / liquid concentration;
- amount / volume concentration;
- volume / time flow rate;
- hours to minutes;
- repeated-volume total;
- supplied drop factor / time;
- mcg to mg.

All values remain fictional worksheet arithmetic, not a medication order or administration instruction.

### Mandatory human checks before approval

1. One qualified independent reviewer with medication-calculation competence must independently solve every numerical item, document the method, units, tolerance and rounding, then compare the result with the private key.
2. Verify every unit, conversion factor, dimensional cancellation, answer unit and tolerance.
3. Confirm no tolerance or rounding rule silently accepts a clinically meaningful error. The drop-rate example yields an exact integer; do not generalise that to other products.
4. Confirm no universal rounding rule is stated. Rounding depends on the actual device/product, order and local policy.
5. Confirm the 60 drops/mL factor is explicitly supplied as a fictional training value and never presented as a universal giving-set factor.
6. Confirm the fictional tablet/liquid examples cannot be mistaken for real prescriptions or administration instructions.
7. Confirm “independent verification” is described as required when policy/risk requires it, not as a universal substitute for sound systems or a blanket requirement for every calculation.
8. Do not add paediatric, weight-based, reconstitution, high-alert drug or product-specific calculations without a new risk review and specialist evidence; one qualified independent reviewer with medication-calculation competence must review each item.

## 5. AI-prepared private answer-key candidates

A separate ZIP bundle has been prepared for the content owner:
- `foundations-boss-battle.private-overlay.json` — 10 proposed keys.
- `dosage-calculation-foundations.private-overlay.json` — 15 proposed keys.
- README with placement and validation instructions.

These are proposals, not approved keys. The validators can only establish schema/slug/ID/unit structure. They cannot establish clinical correctness. The specimen ordering key is specifically conditional on local SOP verification. Do not import, submit or publish until the actual reviewers have independently verified every key and recorded their decisions in NurseQuest.

## 6. Reviewer decision gates

### Foundations Guardian
- One independent, currently registered Nigerian RN.
- Verify registration and independence privately, outside GitHub.
- Review all 10 stems, options, matching/ordering IDs, explanations, rationales and source claims.
- Provide facility SOP evidence for specimen sequence and escalation/documentation claims where applicable.
- Record actual reviewer decision and question-level findings in Staff → Clinical review after the content and private keys have been safely imported to an approved isolated environment.

### Dosage Calculation Foundations
- One qualified independent reviewer with demonstrated medication-calculation competence.
- Verify credentials privately.
- Each reviewer solves all 10 numerical questions independently, documents method/units/rounding and reviews all five non-numerical safety questions.
- Resolve every discrepancy before a final key is accepted.
- Both reviewers must record their own decisions in the protected reviewer workflow. The author must not submit reviews on their behalf.

## 7. Release decision

**NOT APPROVED FOR IMPORT, REVIEW SUBMISSION OR PUBLICATION YET.**

The content has passed only this preliminary AI/editorial/arithmetic screen. Human clinical review, local SOP reconciliation, private key verification, live production backup/restore, live cross-user RLS verification and explicit owner approval remain separate mandatory gates. The platform must continue to distinguish theoretical quiz performance from formally assessed clinical competence.

## 2026-12-12 — Follow-up national source inspection and reviewer readiness

The official FMoH October 2025 National Laboratory QMS PDF was directly opened and inspected after the initial pre-review. Its Chapter 6 §6.2 (printed p. 32) requires laboratory procedures for request forms, sample collection/handling, transport, storage and rejection/acceptance criteria. Chapters 7–9 (printed pp. 33–35) address document/record control, information management and non-conforming events. This is direct Nigerian national support for laboratory process governance, but not a universal bedside sequence.

The FMoH March 2026 National Laboratory Biosafety and Biosecurity guideline was also opened. Its scope (printed p. xiii) is medical laboratories and related entities; it covers specimen collection, storage, transport, waste and disposal. Chapters 6–7 (printed pp. 20–22 and 27) provide laboratory waste and biological-material transport/packaging guidance. Do not apply this as a general ward nursing or medication protocol.

The NCDC/FMoH 2021 IPC manual's printed page 3 states that facility IPC policies/guidelines should be reviewed every three years and that facilities should maintain written IPC SOPs. The stated review interval fell due around September 2024; formal revalidation is still unconfirmed.

The NAFDAC 2024 ADR guideline is effective 14 October 2024 and review-dated 13 October 2029. It encourages healthcare professionals to report suspected ADRs (printed p. 3), sets reporting criteria/principles (pp. 13–20), and separately covers medical-device incidents (p. 29). It must not be conflated with internal medication-error reporting.

**Reviewer readiness:** Source sheets and item-level handovers are prepared. No independent reviewers have yet been identified, credential-verified or assigned. No human clinical review decision or private-key approval is recorded. All packages remain draft/not submitted/not published.
