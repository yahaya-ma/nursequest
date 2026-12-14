# Clinical Review Packet — Foundations Guardian and Dosage Calculation Foundations

**Purpose:** Prepare qualified human reviewers to independently assess both draft packages and author/verify the private answer keys. This packet is an assignment guide, not a clinical approval.

## Release status and non-negotiable controls

- Both packages remain **Draft / Not submitted / Not published**.
- The public repository must contain no answer keys, correct-answer maps or scoring rules.
- Private answer keys belong only in the protected private overlay during authoring and, after approval, the protected Supabase answer-key store.
- Automated validation and CI prove structural/technical consistency only. They do not establish clinical correctness.
- No reviewer decision may be entered by an AI or by the package author. Reviewers must be real, appropriately qualified, independent humans.
- No production import, migration, submission or publication is authorised by this packet.

## Packages and assignment

| Package | Content | Required independent reviewers | Minimum reviewer profile |
|---|---|---:|---|
| Foundations Guardian boss battle | 10 cumulative theoretical questions across MCQ, multiple-select, true/false, matching and ordering | 1 | Currently licensed Nigerian Registered Nurse with relevant clinical practice and/or nursing education experience covering patient assessment, IPC, patient identification/specimen safety and documentation. An IPC practitioner or clinical educator with appropriate nursing credentials is preferred. |
| Dosage Calculation Foundations | 15 questions, including 10 simulation-only calculation items | 1 qualified reviewer | One currently registered professional with demonstrable medication-calculation competence and recent medication-safety practice/teaching. Prefer experienced RNs with medication-calculation teaching or clinical medication-safety experience; a currently registered clinical pharmacist may serve as one reviewer if the platform's reviewer governance permits. |

**Independence requirements:** Reviewers must not have authored the package or its keys. The reviewer must complete the calculations independently before any external comparison. Reviewers do not need to type or disclose their personal name in the review form. The authenticated NurseQuest account is retained internally for audit and independence. The reviewer selects their professional designation; the project owner verifies the reviewer's identity, current registration and relevant qualifications out of band before granting access. Do not collect registration numbers in the form or store them in public GitHub files. Record the review date, conflicts of interest, sources checked and decision in the protected workflow.

## Reviewer A — Foundations Guardian

### Review scope
Review the complete package, briefing lesson, all 10 stems/options, explanations, rationales, references and every proposed private answer/scoring rule.

### Question-by-question key authoring worksheet

For every item, the reviewer must enter the answer using the exact option/item IDs shown in the public package. Do not infer an answer from the slug or from a previous draft.

| Question slug | Format | Required private answer structure |
|---|---|---|
| boss-recognise-deterioration | mcq | `{"answer":"<one existing option id>"}` |
| boss-two-identifier-checks | multiple_select | `{"answer":["<all correct existing option ids>"]}` |
| boss-gloves-and-hand-hygiene | true_false | `{"answer":"true"}` or `{"answer":"false"}` |
| boss-standard-precautions-match | matching | `{"answer":{"<left id>":"<right id>"}}` covering every left item |
| boss-specimen-workflow | ordering | `{"answer":["<every item id in verified order>"]}` |
| boss-contaminated-field | mcq | `{"answer":"<one existing option id>"}` |
| boss-safe-documentation | multiple_select | `{"answer":["<all correct existing option ids>"]}` |
| boss-monitor-not-the-patient | mcq | `{"answer":"<one existing option id>"}` |
| boss-assessment-reassessment | true_false | `{"answer":"true"}` or `{"answer":"false"}` |
| boss-prioritise-safety | mcq | `{"answer":"<one existing option id>"}` |

The structures above are schema instructions, not completed answer keys. The reviewer must determine and justify every answer independently.

### Required clinical checks
- Confirm the deterioration/escalation language is safe, appropriately urgent and consistent with the facility escalation pathway; avoid implying one universal threshold.
- Confirm patient identification wording against current Nigerian national guidance and the facility's approved identifiers/discrepancy process. Do not treat a bed/room number as an identifier.
- Verify the IPC matching item against the current WHO standard-precautions aide-memoire and current Nigerian IPC guidance.
- Verify that glove use does not replace hand hygiene and that PPE is risk-assessed.
- Confirm the aseptic-field question does not over-specify a procedure and the response is consistent with the relevant local SOP.
- Verify specimen identification, labelling, timing and transport sequence against the receiving laboratory's current SOP. The current item deliberately leaves exact labelling timing to local procedure; reviewer must confirm that this is unambiguous enough to assess.
- Verify documentation and record-integrity claims against the National Health Act 2014 and current facility policy. Do not attribute detailed charting conventions to the Act unless the exact provision supports them.
- Confirm the pulse-oximeter question appropriately distinguishes patient assessment from device/signal troubleshooting and does not imply troubleshooting should delay escalation.
- Confirm the prioritisation item is fair and does not encourage abandoning the first patient; ensure delegation/assistance and continuity are clear.
- Confirm the challenge is theoretical only and never presented as proof of procedural competence.

### Sources to inspect directly
- WHO Standard precautions aide-memoire (2022): https://www.who.int/publications/i/item/WHO-UHL-IHS-IPC-2022.1
- WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy (2010): https://www.who.int/publications/i/item/9789241599221
- Open RN Nursing Fundamentals, Chapter 4 (2024): https://www.ncbi.nlm.nih.gov/books/NBK610818/
- Nigeria National Health Act 2014: use the official Gazette text and confirm the cited sections; package reference metadata currently links to a hosted Gazette copy.
- Current Nigerian national IPC guidance and the relevant facility IPC, specimen/laboratory, escalation and documentation SOPs. Record exact edition/version, date and page/section in the reviewer decision.

## Reviewer A and Reviewer B — Dosage Calculation Foundations

### Independent review requirement
The reviewer must independently solve all 10 numerical questions using two methods where feasible (for example, dimensional analysis and an independent formula/reasonableness check). They must not share their proposed numerical answers until both worksheets are completed. Resolve every discrepancy before a private key is created.

### Numerical question worksheet

| Question slug | Requested unit | Reviewer A calculation/method | Reviewer B calculation/method | Agreement / action |
|---|---|---|---|---|
| calc-convert-grams-mg | mg | Blank | Blank | Pending |
| calc-convert-mg-mcg | mcg | Blank | Blank | Pending |
| calc-tablet-quantity | tablets | Blank | Blank | Pending |
| calc-liquid-volume | mL | Blank | Blank | Pending |
| calc-concentration | mg/mL | Blank | Blank | Pending |
| calc-hourly-flow-rate | mL/hour | Blank | Blank | Pending |
| calc-time-conversion | minutes | Blank | Blank | Pending |
| calc-volume-total | mL | Blank | Blank | Pending |
| calc-drop-rate | drops/min | Blank | Blank | Pending |
| calc-microgram-to-mg | mg | Blank | Blank | Pending |

For each numerical item, record the full expression, cancellation of units, final value, requested unit, reasonableness check, accepted tolerance (if any), rationale and source/policy. Do not invent a tolerance or rounding rule.

Private overlay answer schema for calculation items:
`{"answer":{"value":<verified number>,"unit":"<exact unit from the question>"},"scoring_rules":{}}`

The schema example is intentionally empty; reviewers author the verified value. If an accepted tolerance is needed, specify it explicitly and justify it. Keep all values synthetic and training-only.

### Required clinical and mathematical checks
- Independently verify every conversion factor and every arithmetic result.
- Check dimensional consistency and that the final unit matches the learner-visible requested unit.
- Verify the tablet and liquid examples are clearly fictional arithmetic exercises and cannot be mistaken for an order.
- Review concentration terminology and distinguish quantity from quantity-per-volume.
- Review the flow-rate and drop-rate examples separately. A stated training drop factor is not a universal giving-set factor.
- Confirm rounding is not imposed without a current, cited local rule. If local policy cannot be established, do not teach a universal rounding rule.
- Confirm no weight-based, paediatric, reconstitution or product-specific calculations have slipped into the package.
- Confirm the stop rules and independent-check language reflect current Nigerian institutional policy.
- If the local SOP does not support a question's context or the reviewers cannot establish a safe, authoritative basis, mark the item **revise/remove** rather than guessing.
- Confirm that these exercises test arithmetic only; they do not assess order appropriateness, safe dose ranges, administration competence or authorise patient care.

### Sources to inspect directly
- Open RN Nursing Skills, 2nd edition, Chapter 5: Math Calculations (2023): https://www.ncbi.nlm.nih.gov/books/NBK596732/
- WHO Medication without harm: Policy brief (2024): https://www.who.int/publications/i/item/9789240062764
- WHO Medication safety in high-risk situations (2019): https://www.who.int/publications/i/item/medication-safety-in-high-risk-situations
- Current Nigerian facility medication-administration, medication-calculation, infusion-device and high-alert medication SOPs. International learning resources are not substitutes for local rules.

## Decision form — complete separately for each package

- Professional designation (selected in the NurseQuest review form):
- Qualification and relevant experience (verified by the project owner before access; no name or registration number entry required):
- Package reviewed and version/commit:
- Conflict of interest declared:
- Sources and local SOPs inspected (include edition/date/page/section):
- All questions, explanations and rationales checked: Yes / No
- All private keys independently authored/verified: Yes / No
- Issues requiring correction (include question slug and evidence):
- Decision: **Approve / Revise and resubmit / Reject**
- Reviewer comments and rationale:
- Date and signature/approved digital attestation:

For dosage, Reviewer A and Reviewer B must each submit a separate completed decision. Any disagreement means the affected question/key remains blocked until resolved and documented.

## Known source and policy gates identified during the pre-review desk audit

1. The boss package's former WHO hand-hygiene reference key was misleadingly labelled as 2022 while pointing to the 2009 comprehensive hand-hygiene guideline. It has been corrected to the 2022 WHO Standard Precautions aide-memoire, whose scope better supports the glove/PPE/standard-precautions questions.
2. The dosage package previously cited only broad medication-safety policy sources for numerical calculation content. Open RN Chapter 5 has now been added for general dimensional analysis and calculation method only. It is a US educational resource, not Nigerian clinical policy.
3. Current local SOP evidence is still required for infusion/drop-rate context, rounding, medication checks and escalation. The reviewer must attach or identify the current approved facility source; otherwise the relevant item must be revised or removed.
4. The boss specimen-order item intentionally avoids prescribing an exact universal labelling time. The reviewer must check the local laboratory procedure and confirm the item remains assessable and safe.
5. Source desk review is preliminary. It is not a substitute for the named reviewers' independent clinical assessment.

## Exit criteria before the next stage

- [ ] One qualified independent reviewer completes and signs off Foundations Guardian.
- [ ] Every boss answer key and scoring rule is independently verified and stored only in the private overlay.
- [ ] One qualified reviewer independently completes Dosage Calculation Foundations.
- [ ] Both dosage reviewers independently solve every numerical item; discrepancies are resolved and documented.
- [ ] Every private key passes the overlay validator and a second human review.
- [ ] Every source and local-policy gap is closed or the affected item is removed/revised.
- [ ] Clinical review decisions are recorded through the protected NurseQuest review workflow; no author self-review.
- [ ] Updated package versions pass all automated validators and CI.
- [ ] Content remains draft until the separate publisher approval and release gates are completed.

## National evidence source sheet — inspected 2026-12-12

This source sheet replaces earlier blanket statements that the FMoH October 2025 laboratory QMS guideline was not text-accessible. The official PDF has now been opened and the following clauses inspected.

| Nigerian primary source | Exact support | Do not infer |
|---|---|---|
| FMoH National Guideline for Implementation of Medical Laboratory QMS, First Edition October 2025, Ch. 6 §6.2, printed p. 32 | Laboratory procedures must cover request forms, sample collection/handling, transport, storage, and sample rejection/acceptance criteria. | A universal bedside collection sequence, nurse scope, or specific ABUTH workflow. The laboratory must have its own controlled procedure. |
| Same guideline, Ch. 7 §§7.2.1–7.2.2, printed p. 33 | Authorised/reviewed/controlled laboratory documents and protected laboratory records. | Detailed ward nursing charting format or correction conventions. |
| Same guideline, Ch. 8 §8.2, printed p. 34; Ch. 9 §9.2, printed p. 35 | Laboratory information management, confidentiality/backup, non-conforming event identification, documentation, investigation, correction and prevention. | General hospital medication-error procedure or patient incident reporting pathway. |
| NCDC/FMoH Nigerian IPC Manual, September 2021, printed p. 3 and relevant policies | Written facility IPC SOPs; national minimum IPC; review every three years; generic/prescriptive versus facility-specific elements. | That the manual was formally revalidated after its stated review interval; a local ward workflow. |
| NAFDAC Nigerian Guidelines for Detecting & Reporting Adverse Reactions, effective 14 Oct 2024, review 13 Oct 2029, printed pp. 3, 13–20, 29 | Healthcare professionals should report suspected ADRs; criteria and process for pharmacovigilance; medical-device adverse incidents. | Internal medication-error reporting, prescribing/administration rules, dose calculations or bedside medication checks. |
| NMCN Code of Professional Conduct, current public Council page | Personal accountability, protection of public, ethical collaboration and delegation according to competence with supervision. | Detailed procedural standards; edition date is not clear on public page. |
| FMoH Hospital Services Policy catalogue | Officially lists 2024 Patient Safety policy and National Clinical Guidelines on Oxygen Use. | Any exact clause, patient identifier count or oxygen threshold until the actual PDF is inspected. |

### Updated reviewer instructions
1. Read the exact package JSON and current private overlay together. This handover may contain older reference lists; the package JSON at the review version is authoritative for current stems, options and reference keys.
2. For each item, record: item slug; claim under review; exact source/version; printed page and section; population/setting; whether it directly supports the stem, correct answer and rationale; reviewer decision; correction or removal required.
3. Mark source fit separately from clinical correctness. A technically accurate statement can still be unsupported by the declared Nigerian source or inapplicable to the Nigerian setting.
4. Where a national document requires a laboratory/facility SOP but does not prescribe its content, mark any proposed exact sequence as facility-dependent. Do not reconstruct the SOP from textbooks or personal memory.
5. For NCDC IPC content, record that the manual's three-year review interval is due for confirmation. Review the official NCDC catalogue for replacement/revision, but do not interpret catalogue presence as formal revalidation.
6. For NAFDAC ADR questions, ensure learners understand that suspected ADR pharmacovigilance is distinct from internal medication-error reporting. Do not present a single reporting form or route as the only available pathway without checking current NAFDAC instructions.
7. For medication calculation, the qualified reviewer must solve every calculation item independently, before comparing; document units, dimensional cancellation, result, tolerance and any rounding rule. If no Nigerian/facility source supports rounding or administration context, retain arithmetic-only framing and remove clinical administration implication.

### Reviewer recruitment and qualification checks (owner-only, not stored in public repository)
- Verify each reviewer identity and current Nigerian professional registration/licence status through the appropriate official professional register or Council verification channel before granting reviewer access. Record the verification date and evidence location in a restricted owner record, not in Git or the learner-facing database.
- Verify relevant recent practice/teaching competence in the assigned content area. For dosage reviewers, verify medication-calculation competence and medication-safety experience. One qualified independent reviewer is required; publication remains a separate publisher-controlled action.
- Obtain a conflict-of-interest declaration: not an author of the package/key; no financial or personal conflict affecting independent judgment; no shared answer-key discussion before each dosage reviewer completes their independent worksheet.
- Do not ask reviewers to publish their registration number, home address, personal phone or other unnecessary sensitive data in GitHub. Use an authenticated reviewer account and restricted access; designation self-selection alone is not credential verification.
- Reviewer decisions must be made by the reviewers themselves through the protected workflow. The owner may verify identity/credentials and manage access but must not submit decisions on their behalf.

### Current assignment matrix
| Content group | Required independent reviewers | Release condition |
|---|---:|---|
| Levels 1–9 (general assessment, IPC, basic procedures) | 1 qualified Nigerian RN reviewer, with IPC/laboratory input for specialist claims as needed | Every item reviewed; unsupported items revised/removed; exact source clauses recorded. |
| Levels 10–12 (medication safety, medication orders, dosage calculations) | 1 qualified independent medication-calculation/medication-safety reviewer | Reviewer independently reviews all 15 questions and solves all 10 calculation items; document any external check separately. |
| Cases 01–06 | 1 qualified Nigerian RN reviewer; specialist consultation where needed | Every case decision, finding and rationale reviewed; Case 05 remains blocked until direct evidence for its identifier workflow exists or the scenario is reframed. |
| Cases 07–08 | 1 qualified independent medication-safety reviewer | Reviewer assesses the medication transition/order safety decision and evidence. |
| Foundations Guardian boss battle | 1 independent qualified Nigerian RN reviewer | All 10 questions and private keys reviewed; specimen ordering item held unless a direct national/facility source supports the exact sequence. |

### Readiness status
- Reviewer packet and evidence worksheet are prepared; reviewers have not been identified, credentials have not been verified, and no reviewer assignment has been issued.
- No human clinical decisions or private-key approvals are recorded.
- Package remains draft, not submitted and not published. This packet does not authorise import, review submission or publication.

## Directly inspected Nigerian laboratory sources — exact clause map

The official FMoH October 2025 National Laboratory QMS PDF is now text-inspected; earlier notes saying it was inaccessible are superseded.

- FMoH National Guideline for Implementation of Medical Laboratory QMS, October 2025, Chapter 6 §6.2, printed p. 32: laboratory pre-analytical procedures must cover patient/user information, request forms, sample collection/handling, transportation, storage and sample rejection/acceptance criteria.
- Same guideline, Chapter 7 §§7.2.1–7.2.2, printed p. 33: laboratory documents are authorised/controlled and records protected from damage and unauthorised access.
- Same guideline, Chapter 8 §8.2, printed p. 34: laboratory information management includes collection/storage, assigned authority, backup and confidentiality.
- Same guideline, Chapter 9 §9.2, printed p. 35: non-conforming events are identified/documented, analysed, investigated and corrected, with recurrence prevention.
- FMoH National Guideline for Medical Laboratory on Biosafety and Biosecurity, March 2026, scope printed p. xiii and Executive Summary printed pp. iv–v: applies to medical laboratories and related entities; covers specimen collection, testing, storage, transport, waste and disposal. Chapter 6, printed pp. 20–22, addresses laboratory waste; Chapter 7 §§7.4–7.5, printed p. 27, addresses biological-material transport/packaging.
- NCDC/FMoH IPC Manual, September 2021, printed p. 3: facility IPC written SOPs are required; its policies/guidelines should be reviewed every three years. Formal revalidation after September 2024 remains unconfirmed.
- NAFDAC 2024 ADR guideline: effective 14 October 2024, review 13 October 2029; printed p. 3 encourages healthcare professionals to report suspected adverse reactions; printed pp. 13–20 sets reporting criteria/principles; printed p. 29 addresses medical-device adverse incidents.

**Critical distinction:** The FMoH laboratory QMS guideline requires the laboratory to create its own pre-analytical procedures. It does not tell a nurse one universal collection/label/dispatch sequence. Reviewer must reject or rewrite any item that invents that sequence without the applicable receiving-laboratory SOP.
