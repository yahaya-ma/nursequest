# Foundations Realm Content Audit — 10 December 2026

**Repository snapshot:** `main` at `ca1dbe1e4545b16ad9475580d8d50eb67b83978f`  
**Audit branch:** `audit/foundations-realm-content-2026-12-10`  
**Scope:** Repository curriculum outline, learner-visible draft packages, content standards and question/case contracts.  
**Important:** This is a structural/content-inventory audit, not a clinical review. No answer keys were inspected, no live database was queried, and no clinical item was approved or published.

## Executive result

The Foundations Realm has **12 planned levels across four regions**. Only **3 of 12 levels (25%)** have draft content packages. Those three packages contain **36 learner-visible draft questions** and one lesson each. All three packages are marked draft, not submitted for clinical review and not published.

There are **zero clinical case briefs** in the draft package directory. There are no calculation or image-identification questions in the current 36-question bank. No question is clinically reviewed or published.

## Level-by-level inventory

| Region | Planned level | Draft package | Questions | Current state |
|---|---|---:|---:|---|
| Vital Signs and Patient Assessment | Purpose of Patient Assessment | Yes | 10 | Draft; not submitted |
| Vital Signs and Patient Assessment | Temperature and Pulse | No | 0 | Outline only |
| Vital Signs and Patient Assessment | Respiration, Blood Pressure and Oxygenation | No | 0 | Outline only |
| Infection Prevention and Control | Principles of Infection Prevention | Yes | 11 | Draft; not submitted |
| Infection Prevention and Control | Hand Hygiene and Personal Protective Equipment | Yes | 15 | Draft; not submitted |
| Infection Prevention and Control | Aseptic Practice and Waste Management | No | 0 | Outline only |
| Basic Nursing Procedures | Patient Identification and Preparation | No | 0 | Outline only |
| Basic Nursing Procedures | Specimen Collection Fundamentals | No | 0 | Outline only |
| Basic Nursing Procedures | Documentation and Patient Comfort | No | 0 | Outline only |
| Medication Safety Fundamentals | Principles of Medication Safety | No | 0 | Outline only |
| Medication Safety Fundamentals | Medication Orders and Safety Checks | No | 0 | Outline only |
| Medication Safety Fundamentals | Dosage Calculation Foundations | No | 0 | Outline only |

### Coverage by region

| Region | Planned levels | Packaged levels | Draft questions |
|---|---:|---:|---:|
| Vital Signs and Patient Assessment | 3 | 1 | 10 |
| Infection Prevention and Control | 3 | 2 | 26 |
| Basic Nursing Procedures | 3 | 0 | 0 |
| Medication Safety Fundamentals | 3 | 0 | 0 |
| **Total** | **12** | **3** | **36** |

## Question-format inventory

| Format | Current questions |
|---|---:|
| MCQ | 11 |
| Multiple-select | 9 |
| True/false | 7 |
| Matching | 6 |
| Ordering | 3 |
| Calculation | 0 |
| Image identification | 0 |
| **Total** | **36** |

The current set covers five of the seven scored formats in the content contract. The absence of calculations and image identification is a content gap, not evidence that the platform cannot support them: the repository contract and player/evaluator work describe support for these formats. Each new item still needs format-specific content validation, reference checks and qualified clinical review.

## Lessons, cases and review state

- Draft packages: 3.
- Introductory lessons: 3.
- Learner-visible questions: 36.
- Structured clinical case briefs: 0.
- Case decision-point bundles: 0.
- Clinical review submissions: 0.
- Clinically reviewed questions: 0.
- Published questions: 0.
- Private answer keys are intentionally absent from the public JSON packages and must remain in the protected database workbench.

The 60–100 question MVP target therefore requires **24–64 additional questions**, before accounting for any questions that reviewers reject or require substantial revision. The 8–10 clinical-case target is entirely outstanding.

## Quality and coverage observations

### Positive findings

1. Each existing package has one lesson, learning content, question rationales, learner-facing explanations and source metadata.
2. The packages identify Nigeria as the primary jurisdiction and include Nigerian professional or infection-prevention references, with international sources clearly identified.
3. The patient-assessment package explicitly warns against treating UK NICE guidance as Nigerian national policy.
4. The content standards clearly separate learner-visible material from private answer keys and scoring rules.
5. The case contract requires fictional/composite cases, de-identification, separate scored decision-point questions and existing evaluators only.
6. The public draft validator checks required fields, references, supported formats and accidental exposure of private answer/scoring fields.

### Issues to resolve

1. **Stale inventory documentation:** `docs/FOUNDATIONS_CONTENT_MAP.md` describes the existing packages using older question counts (7, 8 and 12). The current JSON files contain 10, 11 and 15 respectively. The map must be synchronized to the actual package files.
2. **Uneven curriculum coverage:** Infection Prevention has 26 of the 36 questions (72.2%); Vital Signs has 10; Basic Nursing Procedures and Medication Safety have none.
3. **Medication safety is a critical content gap:** all three medication levels are outline-only. Any dosage calculation content requires independently verified calculations and one qualified independent clinical reviewer with medication-calculation competence under the current content governance rules.
4. **No case-based learning content exists yet:** the MVP target is 8–10 structured case briefs. Each case will need its own required decision questions and references; the case brief itself is not scored.
5. **Format diversity is incomplete:** calculations and image identification are absent. Images must have explicit redistribution rights, creator/source attribution, licence and accessible alt text; generated or unlicensed images must not be treated as authoritative clinical evidence.
6. **Potential repetition should be reviewed:** the current questions revisit nursing-process sequencing, chain-of-infection control measures, Standard Precautions scope, the WHO Five Moments and PPE risk factors from more than one angle. This is not proof of exact duplicates, but a clinical editor should check whether each repeated concept tests a distinct level of understanding rather than merely rephrasing recall.
7. **Review evidence is not equivalent to source metadata:** URLs and rationales are present, but reviewers must verify source currency, exact claims, distractors, private keys, local applicability and every explanation against the complete source documents.

## Recommended production sequence

1. **Complete Vital Signs and Patient Assessment** with the two missing levels: Temperature and Pulse; Respiration, Blood Pressure and Oxygenation. Keep vital-sign ranges and escalation thresholds out of drafts until current Nigerian/local references and review are secured.
2. **Complete Infection Prevention and Control** with Aseptic Practice and Waste Management. Reassess the existing 26 questions for concept overlap before adding more.
3. **Build Basic Nursing Procedures** across all three outlined levels. Use clear boundaries between knowledge questions and procedures requiring direct competency assessment.
4. **Build Medication Safety Fundamentals** only with current jurisdiction-appropriate medication-safety references, explicit high-risk controls and one qualified independent reviewer with relevant specialist competence for medication calculations and high/critical-risk content.
5. Develop 8–10 fictional/composite case briefs and linked decision questions across suitable regions.
6. Add calculation and image-identification items only after checking the implemented learner interaction, evaluator, image provenance and validation requirements.
7. Run automated validation, then independent clinical review, then publisher release. Never skip or simulate the human review step.

## Suggested next content milestone

Start with **Temperature and Pulse** (Vital Signs and Patient Assessment, Level 2). It is the next outlined level in sequence and can extend the first region without introducing medication dosing or emergency protocols. Before drafting, assemble current Nigerian and institutional references for measurement technique, age-specific interpretation and escalation boundaries. Keep any material requiring local thresholds explicitly out of scope until supported by approved sources.

## Verification limits

- The audit inspected the repository's main-branch curriculum migration, content JSON packages, content standards and question/case contracts.
- It did not run the repository's Node validation scripts in a checked-out environment.
- It did not test the production database, learner application, answer-key evaluator, live publication workflow or PWA.
- It did not clinically validate any statement, question, distractor, answer key or reference.
- No application code, database migration, live database record or published clinical content was changed by this audit.


## Addendum — Repository content expansion, 10 December 2026

The earlier audit snapshot above predates PR #59 and the follow-on authoring branch. It is retained as historical evidence; the following is the updated repository inventory, not a clinical review.

- All 12 planned level outlines now have a corresponding learner-visible draft package.
- There are 12 draft lessons and 95 standalone draft questions.
- Eight fictional/composite clinical case briefs were added, each with one separate required decision-point question. Counting case decision points, the total is 103 draft question items.
- New level packages: Aseptic Practice and Waste Management (5 questions); Patient Identification and Preparation (5); Specimen Collection Fundamentals (5); Documentation and Patient Comfort (5); Principles of Medication Safety (5); Medication Orders and Safety Checks (5); Dosage Calculation Foundations (5).
- The eight case themes are respiratory deterioration, blood pressure measurement technique, contamination of a key part, healthcare waste segregation, patient identity discrepancy, unlabelled specimen, medication reconciliation discrepancy and incomplete medication order.
- Medication lessons and medication-related cases require one qualified independent reviewer with relevant medication-safety competence. The dosage calculation lesson is a safety-foundations lesson only; no medication arithmetic or dose instructions were added.
- All packages remain draft, not submitted for clinical review and unpublished. No clinical approval is inferred from source links, automated checks or AI-assisted authoring.
- The case packages are draft authoring bundles; they still need to be entered as a case brief plus separate question items through the authenticated staff workbench and validated against the live case workflow.
- The repository content validator has not been run in a checked-out environment in this session. The files have been created through GitHub's contents API; a CI run is required to establish automated repository validation.
