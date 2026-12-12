# Foundations Realm — Clinical Reviewer Readiness Tracker

**Updated:** 2026-12-12  
**Scope:** 12 levels, eight clinical cases, Foundations Guardian boss battle  
**Status:** Review preparation; no human clinical approval recorded.

## 1. Reviewer inventory and assignment status

| Review stream | Required reviewers | Current status | Gate |
|---|---:|---|---|
| Levels 1–9 (general assessment, IPC, basic procedures) | At least 1 independent, currently registered Nigerian RN with relevant practice/education experience; specialist IPC/laboratory consultation where indicated | Live production has two active `clinical_reviewer` role rows for two distinct Auth accounts; neither account holder's identity, current registration, competence, independence or consent to review is established in the project record | Do not assign or accept a review until owner verifies the person and qualifications out of band |
| Cases 01–06 | 1 qualified Nigerian RN reviewer; specialist input as needed | Not assigned | Case 05 remains evidence-blocked unless revised to avoid an unsupported bedside identifier rule or direct evidence is obtained |
| Foundations Guardian | 1 independent, currently registered Nigerian RN with assessment, IPC, specimen-safety and documentation competence | Not assigned; two role-bearing accounts exist, but neither holder is credential-verified or confirmed independent | Review all 10 questions and private keys; hold exact specimen ordering unless an exact source supports it |
| Levels 10–12 (medication safety/orders/dosage) | 2 distinct independent reviewers with current professional registration and medication-calculation competence | Two distinct role-bearing accounts exist, but neither is credential-verified; do not count them as the two qualified independent medication reviewers until verified | Both independently review all 15 questions; independently solve all 10 calculation items before comparison |
| Cases 07–08 | 2 distinct medication reviewers | Not assigned | Both review medication-transition/order decision and evidence |
| Reviewer credentials/independence | Owner verifies identity, active registration, expertise, conflict-of-interest and consent | Not complete | Never rely on self-selected designation alone |

**Important:** an existing role-bearing account is not proof of the account holder's professional qualification, current licence, independence or willingness. Do not grant additional access or record a clinical decision until these are verified.

## 2. Evidence package prepared

- `docs/FOUNDATIONS_NATIONAL_SOURCE_QUESTION_AUDIT.md` — 123 question-level evidence rows (105 level questions, eight case decisions, ten boss questions).
- `docs/FOUNDATIONS_REFERENCE_AUDIT.md` — source jurisdiction, currency, exact-source findings and remaining blockers.
- `docs/FOUNDATIONS_CLINICAL_REVIEWER_HANDOVER.md` — all 12 levels, prompts/options, rationale and source keys.
- `docs/FOUNDATIONS_CLINICAL_CASE_REVIEWER_HANDOVER.md` — all eight cases and decision points.
- `docs/CLINICAL_REVIEW_PACKET_FOUNDATIONS_BOSS_AND_DOSAGE.md` — reviewer criteria, question/key worksheet, two-person calculation worksheet and exit criteria.
- `docs/CLINICAL_PRE_REVIEW_2026-12-12.md` — AI/editorial screen only; not clinical approval.

At review time, the reviewer must open the exact package version and private overlay under review. If a handover's static reference list differs from the current package JSON, the current package JSON and its declared version/hash control; the handover must be corrected before reviewer sign-off.

## 3. Source evidence disposition

| Source | Verified scope | Current reviewer handling |
|---|---|---|
| NCDC/FMoH IPC Manual, September 2021 | National IPC minimums; written facility IPC SOPs; Standard Precautions, hand hygiene, PPE, asepsis and waste | Use exact printed pages recorded in reference audit. Its own three-year review cycle fell due around September 2024; formal revalidation remains unconfirmed. |
| FMoH National Laboratory QMS Guideline, October 2025 | Chapter 6 §6.2 p.32 requires lab procedures for request forms, sample collection/handling, transport, storage and rejection/acceptance; Ch.7–9 pp.33–35 document/record control, information management and non-conforming events | Directly inspected. Supports laboratory process governance, not a universal bedside sequence. |
| FMoH National Laboratory Biosafety/Biosecurity Guideline, March 2026 | Laboratory scope; specimen collection, testing, storage, transport, waste and disposal; lab waste and biological-material packaging/transport | Directly inspected. Not a ward nursing or medication-administration manual. |
| NAFDAC ADR Guideline, 2024 | Suspected ADR pharmacovigilance and medical-device incident reporting | Effective 14 Oct 2024, review 13 Oct 2029. Keep ADR reporting separate from internal medication-error incident reporting. |
| National Health Act 2014 | Health-record existence, confidentiality/lawful access and integrity provisions | Does not prescribe detailed nursing charting format, correction sequence or escalation chain. |
| NMCN Code | Broad professional accountability, ethical collaboration, delegation/supervision and public protection | Public page has no clear edition/revision date. Confirm current edition; do not treat as procedural SOP. |
| FMoH Patient Safety Policy 2024 and National Clinical Guidelines on Oxygen Use | Officially listed by FMoH | Exact linked PDF clauses not yet inspected; no question may claim a specific clause/threshold from these documents yet. |

## 4. Item-level review protocol

For every item, reviewers must record:

1. Item slug and exact content-version/hash.
2. Claim being tested (separate stem, correct answer, distractor logic, explanation and rationale).
3. Source title, issuing body, jurisdiction, edition/date.
4. Exact printed page, section or clause.
5. Population, setting and scope fit.
6. Whether the source directly supports the claim or is only supplementary.
7. Clinical correctness and scope-of-practice fit.
8. Private answer-key correctness, evaluator compatibility and scoring behaviour.
9. Decision: supported / revise / remove / escalate.
10. Exact correction and evidence needed if not supported.

A URL in the reference list alone is not evidence. A national document requiring a facility SOP does not establish the facility's actual sequence.

## 5. Special reviewer gates

### Patient identification
- Do not assert a universal Nigerian bedside two-identifier rule on the basis of the uninspected FMoH 2024 Patient Safety PDF or the MLSCN 2018 sample-management guideline.
- The MLSCN historical guidance concerns matching a laboratory sample to its request and has a March 2020 review date.
- Review Level 7 and Case 05; either obtain direct applicable evidence or rewrite to assess stopping and following current approved policy without specifying an unsupported identifier count or sequence.

### Specimen workflow
- FMoH 2025 QMS requires documented laboratory pre-analytical procedures; it does not prescribe a universal bedside collection/label/dispatch order.
- Review Level 8, Case 06 and boss specimen ordering. Exact sequence/timing/rejection criteria must be directly supported or deferred to the receiving laboratory's approved SOP. If the item remains a fixed-order question without evidence, revise/remove it.

### Vital signs, oxygenation and deterioration
- Do not add numeric SpO2, oxygen initiation/titration or escalation thresholds from US textbooks, old UK NICE guidance or an unrelated disease-specific guideline.
- FMoH lists National Clinical Guidelines on Oxygen Use, but exact PDF clauses are not yet inspected. Hold threshold/target questions until direct national evidence is obtained and patient population is specified.
- The patient assessment and escalation principle may be reviewed without inventing a universal numeric trigger or escalation pathway.

### Medication safety and calculations
- WHO resources are systems-risk context, not Nigerian bedside medication orders or dosing rules.
- NAFDAC ADR reporting is not internal medication-error reporting.
- Two reviewers independently solve every calculation, documenting full dimensional analysis, units, answer units, reasonableness, accepted tolerance and any rounding rule. If no current source supports a rounding or administration rule, remove the rule and keep the exercise arithmetic-only.
- No high-alert list, product-specific dose, paediatric/weight-based calculation, reconstitution instruction or universal infusion factor is permitted without new authoritative evidence and specialist review.

### Documentation
- Keep National Health Act claims within record existence, confidentiality/lawful access and integrity.
- Detailed timing, attribution, charting formats, late entries and correction workflows need a directly applicable Nigerian/facility source or must be removed/narrowed.

## 6. Secure reviewer onboarding

Owner-only checklist (do not store personal identifiers or registration numbers in public GitHub):
- [ ] Obtain explicit agreement to review.
- [ ] Verify identity and current professional registration/licence using the appropriate official Council/register route.
- [ ] Verify recent practice/teaching competence for the assigned specialty.
- [ ] Obtain conflict-of-interest declaration and confirm reviewer did not author the content or keys.
- [ ] For dosage, verify two different people; require independent calculations before any comparison.
- [ ] Grant only the required reviewer access after verification.
- [ ] Reviewer personally completes the review in the protected workflow; owner must not submit on their behalf.
- [ ] Record verification date/evidence location and assignment in a restricted owner record.

Do not collect registration numbers, home addresses, personal phone numbers or unnecessary sensitive data in GitHub, public issue comments or learner-facing records. A designation dropdown is self-declaration, not credential verification.

## 7. Release gate

No content is approved until all required human reviews are completed and recorded. No answer key is accepted solely because it was generated by AI or passes a structural validator. No review submission, import, migration or publication is authorised by this tracker.

**Current status:** reviewer packet prepared; reviewer identities/credentials/consent and assignments outstanding; all Foundations content remains draft, not submitted and not published.

## 8. Evidence and live-role refresh — 2026-12-12

- The official NMCN Code pages are accessible, but the pages do not state a clear publication or revision date. Copyright footer years are not sufficient to establish the current edition. Confirm with NMCN before treating it as a dated edition.
- The current NCDC guideline catalogue still lists the September 2021 general Nigerian IPC Manual. The catalogue also lists newer disease-specific IPC guidance for viral haemorrhagic fevers; that is not a replacement general manual. The 2021 manual's three-year review interval remains due, and formal revalidation is unconfirmed.
- The FMoH Hospital Services Policy page lists the 2024 National Patient Safety and Care Quality Policy and Implementation Strategy. Its linked Google Drive PDF remains inaccessible for direct clause/page inspection; do not use it to support a specific identifier count, documentation workflow or correction sequence until the primary text is reviewed.
- NAFDAC's 2024 adverse-reaction reporting guideline remains the mapped national ADR source. NAFDAC's improved Med Safety App was officially announced on 2 June 2026 for suspected ADR and substandard/falsified medical-product reports. ADR pharmacovigilance remains distinct from internal medication-error incident reporting.
- The owner request for current approved ABUTH nursing and clinical SOPs was sent to CMAC with CMD copied (Gmail thread ID `1a26b6910addecb3`). No response was present in the connected mailbox at this checkpoint.
- Live production currently contains two active `clinical_reviewer` role rows belonging to two distinct Auth accounts. Their identities, current registrations, competence, independence and consent remain unverified; role assignment alone is not credential verification.
- No human review decision, private answer-key approval, submission, import or publication is recorded. All content remains draft/unpublished.
