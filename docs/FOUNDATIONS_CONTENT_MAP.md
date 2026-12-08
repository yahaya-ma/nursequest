# Foundations Realm — Content map and source register

**Status:** Draft planning and authoring package. Nothing in this document or the linked draft package is approved or published.

## First level: Purpose of Patient Assessment

- World: The Foundations Realm
- Region: Vital Signs and Patient Assessment
- Level: Purpose of Patient Assessment
- Draft package: `content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json`
- Content: one introductory lesson and seven required questions.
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
- Seven learner-visible questions are stored in the public repository without answer keys or scoring rules.
- Private answer keys must be created through the authenticated content workbench and stored only in `question_answer_keys`.
- The independent clinical review and publisher release workflow must be completed before any level or question is visible to learners.
- A passing JSON validation script is not clinical approval.
