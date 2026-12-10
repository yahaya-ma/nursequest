# Foundations Realm — Content map and source register

**Status:** Draft planning and authoring package. Nothing in this document or the linked draft package is approved or published.

## Current inventory snapshot — 10 December 2026

- Planned curriculum: 12 levels across four regions.
- Draft packages present: 5 of 12 (Purpose of Patient Assessment; Temperature and Pulse; Respiration, Blood Pressure and Oxygenation; Principles of Infection Prevention; Hand Hygiene and Personal Protective Equipment).
- Current learner-visible draft questions: 60 (10 + 12 + 12 + 11 + 15).
- Current format distribution: 20 MCQ, 15 multiple-select, 11 true/false, 9 matching and 5 ordering.
- No calculation or image-identification questions are currently present in the packages.
- No structured clinical case briefs are currently present.
- All packages remain draft, not submitted for clinical review and not published. These counts describe repository content only; they do not represent clinically reviewed or approved material.

## First level: Purpose of Patient Assessment

- World: The Foundations Realm
- Region: Vital Signs and Patient Assessment
- Level: Purpose of Patient Assessment
- Draft package: `content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json`
- Content: one introductory lesson and ten required questions.
- Formats represented: MCQ, matching, multiple-select, true/false and ordering.
- Target audience: all four approved learner pathways, with language kept at foundational level.

### Learning objectives

After completing this level, the learner should be able to:

1. Explain why nursing assessment is systematic and ongoing.
2. Distinguish subjective from objective assessment data.
3. Identify appropriate sources of assessment information.
4. Explain core patient-centred responsibilities involving consent, autonomy and confidentiality.
5. Recall the usual sequence of the nursing process.
6. Identify the minimum adult acute-hospital physiological observations described by NICE CG50.
7. Explain why an observation plan should reflect the patient's diagnosis, comorbidities and agreed treatment plan.

### Source register

| Key | Source | Use in this level | Localisation |
|---|---|---|---|
| `NMCN_CODE_OF_CONDUCT` | [Nursing and Midwifery Council of Nigeria — Code of Professional Conduct](https://www.nmcn.gov.ng/codec.html) | Patient-centred care, informed consent, autonomy, confidentiality and evidence-based nursing practice | Primary Nigerian professional reference |
| `STATPEARLS_NURSING_PROCESS` | [NCBI Bookshelf — Nursing Process](https://www.ncbi.nlm.nih.gov/books/NBK499937/) | Assessment as the first nursing-process step; subjective and objective information | General nursing education reference; not Nigerian regulation |
| `NICE_CG50` | [NICE CG50 — Acutely ill adults in hospital](https://www.nice.org.uk/guidance/cg50/chapter/recommendations) | Initial adult acute-care physiological observations and written monitoring plans | England/UK guidance. Do not represent UK track-and-trigger thresholds or pathways as Nigerian national policy |

Sources accessed 8 December 2026. The draft package stores source metadata and links for the review workflow.

## Clinical review notes

1. Verify that the NMCN Code page remains the current official Code and that the wording used in the lesson is faithful to it.
2. Verify the nursing-process terminology against the current NMCN-approved curriculum and relevant local teaching materials.
3. NICE CG50 is a UK guideline published in 2007. The draft explicitly limits its use to an international evidence example for adult acute hospital observation planning. A qualified Nigerian reviewer must decide whether the teaching requires an additional current Nigerian institutional or national reference.
4. Do not add normal ranges, NEWS2 cut-offs, treatment thresholds or escalation actions from memory. These require current, jurisdiction-appropriate sources and local protocol review.
5. Check that the question about consent does not imply that emergency care or other lawful exceptions are ignored.
6. Review every distractor, rationale and private answer key independently.

## Release gate

- Draft only.
- Ten learner-visible questions are stored in the public repository without answer keys or scoring rules.
- Private answer keys must be created through the authenticated content workbench and stored only in `question_answer_keys`.
- The independent clinical review and publisher release workflow must be completed before any level or question is visible to learners.
- A passing JSON validation script is not clinical approval.


## Second draft package: Hand Hygiene and Personal Protective Equipment

- World: The Foundations Realm
- Region: Infection Prevention and Control
- Level: Hand Hygiene and Personal Protective Equipment
- Draft package: `content/drafts/foundations-realm/infection-prevention-control/level-02-hand-hygiene-and-ppe.json`
- Content: one introductory lesson and fifteen required questions.
- Formats represented: MCQ, multiple-select, matching and true/false.
- Primary Nigerian source: The Nigerian Manual of Infection Prevention and Control (Federal Ministry of Health / NCDC, September 2021).
- Supporting sources: WHO Five Moments for Hand Hygiene (2021) and WHO Standard Precautions aide-memoire (2022).
- Scope includes foundational hand hygiene, patient-zone awareness, the Five Moments, routine method selection, stated procedure durations, glove use, basic glove categories and gown-selection factors. It does not replace facility PPE risk assessment.
- Draft only. The level also includes PPE in its curriculum title; PPE coverage is introductory only; more advanced PPE and transmission-based precautions remain to be authored and reviewed separately.

### Clinical review notes

1. Verify that the Nigerian Manual remains current or identify any superseding national policy.
2. Independently verify the Five Moments, patient-zone examples, stated hand hygiene durations and method indications against the full manual and current WHO guidance.
3. Confirm the scope does not imply that hand hygiene alone replaces risk assessment, PPE selection or transmission-based precautions.
4. Review every answer, distractor and explanation independently.
5. Practical hand hygiene performance must be assessed by a qualified clinical assessor; quiz completion is not procedural competence.


## First draft package: Principles of Infection Prevention

- World: The Foundations Realm
- Region: Infection Prevention and Control
- Level: Principles of Infection Prevention
- Draft package: `content/drafts/foundations-realm/infection-prevention-control/level-01-principles-of-infection-prevention.json`
- Content: one introductory lesson and eleven required questions.
- Formats represented: MCQ, multiple-select, matching, ordering and true/false across this package and the Hand Hygiene package.
- Primary source: The Nigerian Manual of Infection Prevention and Control (Federal Ministry of Health / NCDC, September 2021).
- Supporting source: WHO Standard Precautions aide-memoire (2022).
- Scope: chain of infection, six links, interruption of transmission, Standard Precautions, and how Transmission-based Precautions supplement Standard Precautions.
- Draft only. No pathogen-specific isolation protocols, medication guidance or clinical procedures are taught.

### Clinical review notes

1. Confirm that the 2021 Nigerian Manual remains current or identify a superseding national policy.
2. Verify the six links and sequence, examples of control measures, and the distinction between Standard and Transmission-based Precautions.
3. Review all question answer keys, distractors, matching pairs and rationales independently.
4. Ensure that examples are not interpreted as a complete infection-control protocol.

## Second level: Temperature and Pulse — draft package added 10 December 2026

- World: The Foundations Realm
- Region: Vital Signs and Patient Assessment
- Level: Temperature and Pulse
- Draft package: `content/drafts/foundations-realm/vital-signs-patient-assessment/level-02-temperature-and-pulse.json`
- Content: one lesson and twelve required questions.
- Formats represented: MCQ, multiple-select, matching, true/false and ordering.
- Scope: temperature routes and method-selection factors; recording site and unit; pulse rate, rhythm, force and equality; radial pulse principles; 60-second count; context and documentation.
- Explicit exclusions: no universal Nigerian temperature range, fever threshold, pulse escalation threshold, treatment instruction or route-conversion correction is asserted. Follow current local policy and device instructions.
- References: Open RN Nursing Skills (2023); OpenStax Fundamentals of Nursing section 7.2 (2023); CHPRBN/NPHCDA National Standing Orders for CHEWs (2024), explicitly identified as CHEW-specific rather than an NMCN nursing procedure standard.
- Draft only; not submitted for clinical review and not published.

### Learning objectives

After completing this level, the learner should be able to:

1. Explain why temperature route and measurement unit must be documented.
2. Identify patient and policy factors relevant to selecting a temperature method.
3. Distinguish common temperature measurement sites.
4. Describe the components of a pulse assessment beyond rate alone.
5. Identify safe foundational principles for radial pulse palpation and counting.
6. Explain why baseline, activity and clinical context matter when interpreting observations.
7. Identify appropriate documentation elements and the need to use local escalation pathways.

### Clinical review notes

1. Verify all temperature route and method-selection statements against current Nigerian institutional and age-specific policy.
2. Confirm that the CHEW standing orders are not misrepresented as an NMCN nursing procedure standard.
3. Review pulse assessment technique and terminology against current nursing standards and local policy.
4. No normal ranges or escalation thresholds should be added without current jurisdiction-appropriate sources and explicit reviewer approval.
5. Verify every question, distractor, explanation and private answer key independently.
6. Practical measurement must be observed and assessed by a qualified clinical assessor; quiz performance is not proof of competence.


## Third level: Respiration, Blood Pressure and Oxygenation — draft package added 10 December 2026

- World: The Foundations Realm
- Region: Vital Signs and Patient Assessment
- Level: Respiration, Blood Pressure and Oxygenation
- Draft package: `content/drafts/foundations-realm/vital-signs-patient-assessment/level-03-respiration-blood-pressure-and-oxygenation.json`
- Content: one lesson and twelve required questions.
- Formats represented: MCQ, multiple-select, true/false, ordering and matching.
- Scope: respiratory rate, rhythm, depth and work of breathing; visible distress cues; blood pressure positioning, cuff size and site restrictions; pulse oximetry limitations; integrated interpretation.
- Explicit exclusions: no universal Nigerian normal ranges, diagnostic thresholds, oxygen targets, treatment instructions or emergency algorithms.
- References: OpenStax Fundamentals of Nursing sections 7.1 and 7.2 (2023), clearly identified as general nursing education references rather than Nigerian national policy.
- Draft only; not submitted for clinical review and not published.

### Learning objectives

After completing this level, the learner should be able to:

1. Describe respiratory rate, rhythm, depth, symmetry and work of breathing.
2. Recognise visible signs that require prompt assessment and escalation.
3. Identify factors that support accurate blood pressure measurement.
4. Explain why cuff size and patient-specific site restrictions matter.
5. Explain what pulse oximetry estimates and identify factors that can affect readings.
6. Interpret vital signs as related observations in the context of the whole patient.
7. Identify appropriate documentation and escalation boundaries.

### Clinical review notes

1. Verify respiratory observation technique and distress cues against current Nigerian nursing education and institutional policy.
2. Confirm blood pressure positioning, cuff sizing and site restriction advice against current practice guidance.
3. Verify pulse oximeter limitations and device instructions; ensure SpO2 alone is not represented as proof of respiratory stability.
4. Do not add foreign diagnostic cut-offs or oxygen targets as Nigerian standards.
5. Review every question, distractor, explanation and private answer key independently.
6. Ensure practical skills are assessed by qualified clinical assessors, not quiz scores.
