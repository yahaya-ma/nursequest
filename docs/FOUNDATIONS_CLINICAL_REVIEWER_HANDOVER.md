# Foundations Realm — Clinical Reviewer Handover (12 levels)

**Status:** reviewer preparation only; NOT clinically approved, NOT submitted, NOT published. **Jurisdiction:** Nigeria. **Source branch:** `feat/foundations-boss-battle-package`. **Prepared from package files fetched from GitHub.**

## Reviewer instructions and safety boundary

Review every question, option/distractor, matching pair, ordering sequence, explanation/rationale, reference, and private answer key independently. The public package intentionally excludes correct-answer maps. Do not infer or create answer keys from the wording in this handover. Record decisions in the protected review workflow only. A reviewer must not review their own authored content. Two distinct qualified medication-calculation/medication-safety reviewers are required for medication levels and medication cases. One reviewer is the default for other levels, with escalation to a second reviewer for any high-risk finding.

**This handover is not a clinical sign-off.** It does not establish that a source passage supports a particular answer. The source keys below are the package's declared mappings; exact clause/page verification remains a reviewer task unless specifically documented in `docs/FOUNDATIONS_REFERENCE_AUDIT.md`.

## Whole-catalogue findings requiring resolution

1. **Nigeria Patient Safety Policy 2024:** the FMoH policy landing page lists the document, but the linked PDF has not been inspected for exact patient-identifier, documentation, or record-correction clauses. Do not assert a national two-identifier rule until the actual text is inspected. Keep “facility-approved identifiers” wording pending local policy evidence.
2. **Nigerian IPC Manual 2021:** the manual itself anticipates updates with national/global developments; its own three-year review interval (noted in the desk audit) makes a current-authority confirmation necessary. NCDC's current public guideline catalogue still lists it, but listing is not proof of formal revalidation. Obtain NCDC/FMoH or facility IPC confirmation.
3. **NMCN Code:** the current public NMCN Code pages are accessible, but the publication/revision date is not clearly established in package metadata. Verify the current official edition and exact clause references.
4. **NICE CG50:** England/UK adult acute-care guidance with a 2007 recommendation set. Keep jurisdiction explicit; never present UK escalation thresholds or pathways as Nigerian national policy. Reviewer must determine if retaining the six-observation question is pedagogically justified and locally contextualised.
5. **US educational texts:** Open RN, OpenStax and StatPearls support general learning concepts only; they are not Nigerian regulations or local SOPs. Check local scope, equipment instructions, age groups and facility policies.
6. **WHO phlebotomy / injection toolkit (2010) and pulse oximetry manual (2011):** older technical references; confirm currentness and supplement with current Nigerian facility SOPs and device instructions.
7. **Medication policy gap:** WHO 2019/2024 documents are systems-level references, not Nigerian medication-order, administration, high-alert, independent-check, rounding, infusion or prescribing protocols. Supply current facility medication policy and NMCN scope authority for those claims.
8. **Dosage calculations:** the package has now been expanded on this branch to 15 items, including 10 explicitly simulation-only calculation-format exercises. These use generic arithmetic/training values, not clinical prescriptions. They still require independent calculation checking by two qualified reviewers. Do not convert them into real drug-dose or infusion instructions.
9. **Image identification:** no image-identification item is present in these 12 packages. Do not invent an anatomy/image item merely to satisfy a format quota; it requires a properly licensed/attributed clinical image and image-specific review.
10. **Clinical competence:** none of these knowledge questions certifies performance of a procedure. Practical skills require supervised practice and qualified assessor sign-off.

## Question-by-question handover

### basic-nursing-procedures/documentation-and-patient-comfort.json

- **Package:** `basic-nursing-procedures/documentation-and-patient-comfort.json`
- **Region:** `basic-nursing-procedures`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `NMCN_CODE` (Code of Professional Conduct for Nurses and Midwives in Nigeria; Current web edition; date to verify); `NIGERIA_PATIENT_SAFETY_POLICY_2024` (National Patient Safety and Care Quality Policy and Implementation Strategy; 2024); `NIGERIA_NATIONAL_HEALTH_ACT_2014` (National Health Act, 2014 (Act No. 8 of 2014); 2014-10-31)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `documentation-quality` | mcq | Which entry best reflects professional clinical documentation? | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014` | Professional documentation is timely, factual, attributable and distinguishes subjective from objective information. |
| 2 | `recording-principles` | multiple_select | Which practices support safe documentation? Select all that apply. | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014` | Records must remain accurate and traceable. Corrections should follow approved processes and preserve the audit trail. |
| 3 | `urgent-escalation-document` | true_false | Writing a note about a rapidly deteriorating patient is a substitute for promptly escalating the concern. | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014` | Documentation supports continuity but does not replace immediate verbal escalation or emergency response when indicated. |
| 4 | `subjective-objective` | matching | Match the information type with its example. | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024` | Separate patient-reported information, observed data, care actions and authorship in the record. |
| 5 | `comfort-cycle` | ordering | Arrange a patient-centred comfort check cycle. | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024` | Patient-centred care includes explanation, assessment, appropriate action and reassessment/documentation. |

**Package-specific reviewer checks**

- [ ] Verify exact record-keeping and correction requirements against current NMCN guidance and facility policy.
- [ ] Check that examples distinguish subjective and objective data accurately.
- [ ] Verify confidentiality examples against applicable Nigerian law and institutional policy.
- [ ] Ensure urgent escalation is not delayed by documentation.
- [ ] Confirm the package does not prescribe an unapproved charting format.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### basic-nursing-procedures/patient-identification-and-preparation.json

- **Package:** `basic-nursing-procedures/patient-identification-and-preparation.json`
- **Region:** `basic-nursing-procedures`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `NIGERIA_PATIENT_SAFETY_POLICY_2024` (National Patient Safety and Care Quality Policy and Implementation Strategy; 2024); `NMCN_CODE` (Code of Professional Conduct for Nurses and Midwives in Nigeria; Current web edition; date to verify)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `id-two-identifiers` | mcq | Which approach best supports correct patient identification before care? | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Identity verification requires approved identifiers matched to the relevant order or record; bed and room numbers are not identifiers. |
| 2 | `prep-checks` | multiple_select | Which checks belong in safe patient preparation? Select all that apply. | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Preparation includes identity, communication, the relevant order, equipment and infection-prevention checks. Conflicting information requires a pause. |
| 3 | `consent-refusal` | true_false | A patient who appears anxious should be rushed through an explanation so that the procedure is not delayed. | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | The nurse should explain in an understandable way, invite questions and respect consent or refusal; uncertainty should be escalated. |
| 4 | `patient-centred-prep` | matching | Match each preparation action with its purpose. | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Preparation protects the right patient, informed participation, dignity and equipment safety. |
| 5 | `identity-pause` | ordering | Arrange the response when a patient's stated identity conflicts with the wristband and request. | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Do not proceed while identity is uncertain. Resolve discrepancies using the approved process and document/escalate as required. |

**Package-specific reviewer checks**

- [ ] Verify approved identifiers and any exceptions against current Nigerian national policy and the target facility's policy.
- [ ] Verify consent, refusal, privacy and confidentiality wording against the current NMCN Code and applicable law.
- [ ] Ensure no instruction implies that consent can be bypassed for routine convenience.
- [ ] Check accessibility and language support examples.
- [ ] Confirm the package does not teach an invasive procedure.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### basic-nursing-procedures/specimen-collection-fundamentals.json

- **Package:** `basic-nursing-procedures/specimen-collection-fundamentals.json`
- **Region:** `basic-nursing-procedures`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `WHO_PHLEBOTOMY_2010` (WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy; 2010); `NIGERIA_PATIENT_SAFETY_POLICY_2024` (National Patient Safety and Care Quality Policy and Implementation Strategy; 2024); `NIGERIA_NCDC_IPC_2021` (The Nigerian Manual of Infection Prevention and Control; 2021-09); `FMOH_NATIONAL_LAB_BIOSAFETY_2026` (National Guideline for Medical Laboratory on Biosafety and Biosecurity; 2026-03)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `specimen-request` | mcq | Before collecting a specimen, what should the nurse verify first? | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021` | The request, identity, specimen requirements and laboratory instructions must be clear before collection. |
| 2 | `specimen-label` | multiple_select | Which elements are important in safe specimen identification and dispatch? Select all that apply. | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | Correct identification, labelling, documentation and transport are essential. Never guess unclear requests. |
| 3 | `specimen-tube-order` | true_false | Tube colours and order of draw are universal and never need confirmation with the receiving laboratory. | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021` | Tube additives and colour coding may vary; verify current laboratory instructions and local procedures. |
| 4 | `specimen-errors` | matching | Match each specimen issue with the safest response. | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | Specimen errors require a controlled response; never relabel by guesswork or send compromised material as if valid. |
| 5 | `specimen-dispatch` | ordering | Arrange the high-level checks before a specimen is dispatched. | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | The specimen must be correctly identified, labelled, contained and handled according to laboratory requirements before dispatch. |

**Package-specific reviewer checks**

- [ ] Verify the current receiving laboratory's accepted identifiers, labels, containers, transport conditions and rejection criteria.
- [ ] Do not prescribe universal tube colours or order-of-draw sequences; verify with the local laboratory.
- [ ] Review sharps and exposure statements against current IPC policy.
- [ ] Ensure no venepuncture or invasive procedure steps are taught.
- [ ] Verify consent and documentation responsibilities.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### infection-prevention-control/aseptic-practice-and-waste-management.json

- **Package:** `infection-prevention-control/aseptic-practice-and-waste-management.json`
- **Region:** `infection-prevention-control`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `NIGERIA_NCDC_IPC_2021` (The Nigerian Manual of Infection Prevention and Control; 2021-09); `WHO_INJECTION_TOOLKIT_2010` (WHO best practices for injections and related procedures toolkit; 2010-01-03)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `asepsis-purpose` | mcq | What is the central purpose of aseptic practice? | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | Aseptic practice protects susceptible sites and key parts from contamination; the required technique depends on the task and policy. |
| 2 | `asepsis-risk` | multiple_select | Which factors should inform the level of aseptic technique selected? Select all that apply. | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | Technique selection depends on procedure, patient risk, intended equipment use and local policy—not convenience. |
| 3 | `asepsis-clean-sterile` | true_false | Clean technique and sterile technique are interchangeable terms and can be selected without considering the procedure. | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | Clean and sterile techniques have different purposes and must be selected according to procedure requirements and policy. |
| 4 | `asepsis-terms` | matching | Match each term to its best description. | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | These concepts are related but distinct. Follow approved products, contact times and facility waste streams. |
| 5 | `asepsis-sharps` | ordering | Arrange the safe high-level response after using a single-use needle during an authorised procedure. | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | The sharp should be disposed of immediately without recapping; complete hand hygiene and reporting/documentation as required. This is not a procedural technique guide. |

**Package-specific reviewer checks**

- [ ] Verify clean versus sterile terminology and scope against the current Nigerian IPC manual and facility policies.
- [ ] Verify local healthcare waste colour coding; do not assume colour codes are universal.
- [ ] Verify disinfectant product, dilution and contact-time statements against approved product instructions; no chemical recipes are included.
- [ ] Review sharps and exposure statements against current national and facility policy.
- [ ] Confirm that this remains knowledge education and does not imply procedural competence.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### infection-prevention-control/level-01-principles-of-infection-prevention.json

- **Package:** `infection-prevention-control/level-01-principles-of-infection-prevention.json`
- **Region:** `infection-prevention-control`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `NCDC_NIGERIAN_IPC_MANUAL_2021` (The Nigerian Manual of Infection Prevention and Control; 2021-09); `WHO_STANDARD_PRECAUTIONS_2022` (Standard precautions for the prevention and control of infections: aide-memoire; 2022-06-20)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `chain-of-infection-ordering` | ordering | Arrange the six links of the chain of infection in the sequence shown in the Nigerian Manual. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Tests recall of the six-link sequence presented in the Nigerian IPC manual. |
| 2 | `reservoir-definition` | mcq | In the chain of infection, what is a reservoir? | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Checks understanding of the reservoir as the habitat in which an infectious agent lives and multiplies. |
| 3 | `ways-to-break-transmission-multiselect` | multiple_select | Which measures are identified in the Nigerian Manual as ways to help interrupt links in the chain of infection? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Connects practical IPC measures with interruption of the chain of transmission. |
| 4 | `standard-precautions-for-all-patients` | true_false | Standard Precautions are the minimum infection prevention measures for all patients, including when an infection has not been recognised. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Reinforces that Standard Precautions are not reserved only for patients with a known infection. |
| 5 | `standard-precautions-components-matching` | matching | Match each Standard Precautions activity with its purpose. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Checks recognition of key elements explicitly listed in the Nigerian Manual. |
| 6 | `transmission-based-precautions-additional` | true_false | Transmission-based Precautions are additional measures and should be applied together with Standard Precautions when indicated. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Prevents the misconception that transmission-based precautions replace Standard Precautions. |
| 7 | `transmission-based-categories` | multiple_select | Which categories of Transmission-based Precautions are listed in the Nigerian Manual? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Tests recognition of the three categories used in the manual without teaching pathogen-specific protocols. |
| 8 | `ipc-shared-responsibility` | mcq | According to the Nigerian Manual, who is responsible for applying infection prevention and control practices in healthcare settings? | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Reinforces the manual's position that IPC is a shared responsibility across healthcare workers. |
| 9 | `chain-infection-susceptible-host-mcq` | mcq | In the chain of infection, which term describes a person who can acquire an infection because they are susceptible to the infectious agent? | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Recognising the susceptible host as a link helps learners understand that infection prevention has multiple intervention points. |
| 10 | `standard-vs-transmission-precautions-matching` | matching | Match each description with the correct precaution category. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Distinguishing the baseline precautions from additional transmission-specific measures prevents treating them as alternatives. |
| 11 | `ipc-control-selection-multiselect` | multiple_select | Which actions are identified in the Nigerian IPC manual as examples of measures that help interrupt infection transmission? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Different infection-prevention measures interrupt different points in transmission. |

**Package-specific reviewer checks**

- [ ] Confirm the 2021 Nigerian Manual remains current or identify a superseding national reference.
- [ ] Verify the six links and their sequence against the full manual.
- [ ] Check that examples of controls are accurately associated with the relevant links and do not imply that one measure is sufficient in every situation.
- [ ] Verify the scope and distinction between Standard and Transmission-based Precautions.
- [ ] Review every answer, distractor, matching relationship and explanation independently.
- [ ] Ensure no pathogen-specific isolation or PPE instruction is introduced without current facility-appropriate guidance.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### infection-prevention-control/level-02-hand-hygiene-and-ppe.json

- **Package:** `infection-prevention-control/level-02-hand-hygiene-and-ppe.json`
- **Region:** `infection-prevention-control`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `NCDC_NIGERIAN_IPC_MANUAL_2021` (The Nigerian Manual of Infection Prevention and Control; 2021-09); `WHO_FIVE_MOMENTS_2021` (Five Moments for Hand Hygiene; 2021-03-04); `WHO_STANDARD_PRECAUTIONS_2022` (Standard precautions for the prevention and control of infections: aide-memoire; 2022-06-20)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `five-moments-before-patient-contact` | mcq | A nurse is about to begin a physical examination. Which hand hygiene moment applies immediately before touching the patient? | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | Tests recognition of the first WHO moment as presented in the Nigerian IPC manual. |
| 2 | `patient-zone-multiselect` | multiple_select | Which items are examples of the patient zone described in the Nigerian Manual of Infection Prevention and Control? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Checks understanding that the patient zone includes immediate surroundings and equipment, not only direct skin contact. |
| 3 | `five-moments-matching` | matching | Match each care activity with the applicable hand hygiene moment. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | Requires learners to connect care activities with the correct moment. |
| 4 | `gloves-do-not-replace-hand-hygiene` | true_false | Wearing gloves removes the need to perform hand hygiene at the indicated moments. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Reinforces a basic safety principle explicitly stated in the Nigerian IPC manual. |
| 5 | `routine-hand-hygiene-method` | mcq | According to the Nigerian Manual, which method is preferred for routine hand hygiene when hands are not visibly soiled? | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Tests the manual's distinction between routine alcohol-based hand rub on visibly clean hands and washing visibly soiled hands. |
| 6 | `hand-hygiene-duration-matching` | matching | Match each hand hygiene method with the procedure duration stated in the Nigerian Manual. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Checks recall of the durations stated in the Nigerian Manual for routine hand rub and handwashing. |
| 7 | `patient-surroundings-moment` | mcq | A nurse adjusts equipment on a patient's bedside table and drip stand without touching the patient. Which hand hygiene moment applies after this contact? | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | Tests recognition of Moment 5, including situations where the patient is not directly touched. |
| 8 | `standard-precautions-scope` | true_false | Standard Precautions are intended for use during the care of all patients, not only those with a confirmed infection. | `WHO_STANDARD_PRECAUTIONS_2022`, `NCDC_NIGERIAN_IPC_MANUAL_2021` | Reinforces the broad application of Standard Precautions. |
| 9 | `glove-change-between-patients` | true_false | A healthcare worker may use the same pair of disposable examination gloves for two different patients if the gloves appear clean. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Reinforces the manual's instruction to change gloves between patients. |
| 10 | `hand-hygiene-around-glove-use` | multiple_select | Which statements about hand hygiene and glove use are consistent with the Nigerian Manual? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | Tests the required hand hygiene timing around glove use. |
| 11 | `gown-selection-risk-factors` | multiple_select | According to the Nigerian Manual, which factors should be considered when choosing an appropriate gown for an activity or procedure? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Checks the factors the manual identifies for choosing an appropriate gown. |
| 12 | `glove-type-purpose-matching` | matching | Match each glove type with an example of its use described in the Nigerian Manual. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | Tests foundational recognition of glove categories and their example indications in the national manual. |
| 13 | `hand-hygiene-before-aseptic-matching` | mcq | Immediately before performing a clean or aseptic procedure, which WHO hand hygiene moment applies? | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | An aseptic procedure is a specific indication for hand hygiene before the procedure. |
| 14 | `hand-hygiene-visible-soiling-mcq` | mcq | According to the Nigerian Manual of Infection Prevention and Control, which routine method is indicated when a healthcare worker's hands are visibly soiled? | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | The Nigerian manual differentiates routine alcohol-based hand rub from handwashing when hands are visibly soiled. |
| 15 | `ppe-risk-assessment-multiselect` | multiple_select | Which factors does the Nigerian manual identify as relevant when selecting a gown for an anticipated exposure? Select all that apply. | `NCDC_NIGERIAN_IPC_MANUAL_2021` | PPE selection should be informed by the anticipated exposure rather than habit alone. |

**Package-specific reviewer checks**

- [ ] Confirm the 2021 Nigerian Manual remains the appropriate current national reference or identify a superseding policy.
- [ ] Verify the five moments, patient-zone examples, hand hygiene durations and method indications against the complete manual and current WHO guidance.
- [ ] Confirm the standard-precautions statement is accurately attributed and not conflated with transmission-based precautions.
- [ ] Review every matching relationship, distractor and explanation independently.
- [ ] Ensure the lesson does not imply that a game result establishes practical hand hygiene competency.
- [ ] Verify glove change, hand hygiene before/after glove use, gown-selection factors and glove-type examples against the full current national manual.
- [ ] Check that the questions do not imply that this short lesson is sufficient to select PPE for complex or transmission-based precautions.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### medication-safety-fundamentals/dosage-calculation-foundations.json

- **Package:** `medication-safety-fundamentals/dosage-calculation-foundations.json`
- **Region:** `medication-safety-fundamentals`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **References declared:** `WHO_MEDICATION_WITHOUT_HARM_2024` (Medication without harm: Policy brief; 2024-03-07); `WHO_HIGH_RISK_MED_2019` (Medication safety in high-risk situations; 2019-06-05); `NMCN_CODE` (Code of Professional Conduct for Nurses and Midwives in Nigeria; date not stated); `OPENRN_MATH_CALCULATIONS_2023` (Nursing Skills, 2nd edition — Chapter 5: Math Calculations; 2023)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `calc-not-enough` | mcq | Why does a mathematically correct medication calculation not automatically prove that an administration is safe? | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Calculation is only one component of medication safety; the order and product details and patient context must also be correct. |
| 2 | `calc-before` | multiple_select | Which information must be clear before a medication calculation is attempted? Select all that apply. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | A calculation must not proceed with guessed or missing prescription/product information. |
| 3 | `calc-units` | true_false | Writing units throughout a calculation helps detect dimensional errors. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Tracking units makes mismatched or incorrectly converted quantities easier to identify. |
| 4 | `calc-safety` | matching | Match each calculation safety check with its purpose. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Calculation safety depends on unit consistency, product verification, independent checking and stopping when uncertain. |
| 5 | `calc-safe-workflow` | ordering | Arrange the high-level medication calculation safety workflow. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | A safe workflow verifies the order and product before calculation and includes unit checks, reasonableness and independent verification. |
| 6 | `calc-convert-grams-mg` | calculation | A fictional calculation worksheet asks you to convert 0.75 g into mg. Enter the numerical result only; the required unit is mg. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 7 | `calc-convert-mg-mcg` | calculation | A fictional calculation worksheet asks you to convert 1.25 mg into micrograms (mcg). Enter the numerical result only; the required unit is mcg. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 8 | `calc-tablet-quantity` | calculation | Simulation only: a worksheet gives a target quantity of 375 mg and a fictional tablet strength of 125 mg per tablet. Calculate the number of tablets as a mathematics exercise. Required unit: tablets. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 9 | `calc-liquid-volume` | calculation | Simulation only: a worksheet gives a target quantity of 100 mg and a fictional liquid concentration of 250 mg in 5 mL. Calculate the corresponding volume. Required unit: mL. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 10 | `calc-concentration` | calculation | A fictional laboratory-style arithmetic exercise contains 400 mg of a substance in a total volume of 8 mL. Calculate the concentration per mL. Required unit: mg/mL. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 11 | `calc-hourly-flow-rate` | calculation | Simulation only: calculate the hourly rate for a fictional total volume of 600 mL delivered evenly over 5 hours. Required unit: mL/hour. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 12 | `calc-time-conversion` | calculation | A fictional calculation worksheet asks you to convert 1.5 hours into minutes. Required unit: minutes. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 13 | `calc-volume-total` | calculation | A fictional worksheet lists three equal measured volumes of 2.5 mL. Calculate their combined volume. Required unit: mL. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 14 | `calc-drop-rate` | calculation | Simulation only: a fictional fluid-flow exercise uses 120 mL over 2 hours and an explicitly supplied training giving-set factor of 60 drops/mL. Calculate drops per minute. Required unit: drops/min. Do not apply this value to a real infusion. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |
| 15 | `calc-microgram-to-mg` | calculation | A fictional calculation worksheet asks you to convert 2,500 micrograms (mcg) into mg. Required unit: mg. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication. |

**Package-specific reviewer checks**

- [ ] Two distinct qualified clinical reviewers with medication-calculation competence must independently review the entire level, every worked example, every question and every private answer key.
- [ ] Verify terminology, unit conventions, conversion factors and rounding requirements against current Nigerian institutional policy and appropriate authoritative sources.
- [ ] All numerical questions must be independently solved by two methods and checked for dimensional consistency before keys are authored.
- [ ] Confirm all numerical values remain fictional training-only examples and cannot be mistaken for patient-specific doses, prescriptions or administration instructions.
- [ ] Review the infusion flow-rate and drop-rate examples separately for clinical risk, local policy fit and appropriate educational scope.
- [ ] Confirm stop rules, high-alert safeguards and independent verification requirements match current local policy.
- [ ] Confirm no public package contains private answer keys or scoring rules.
- [ ] Confirm the platform clearly distinguishes theoretical quiz performance from practical medication-administration competence.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### medication-safety-fundamentals/medication-orders-and-checks.json

- **Package:** `medication-safety-fundamentals/medication-orders-and-checks.json`
- **Region:** `medication-safety-fundamentals`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **References declared:** `NMCN_CODE` (Code of Professional Conduct for Nurses and Midwives in Nigeria; Current web edition; date to verify); `WHO_MEDICATION_WITHOUT_HARM_2024` (Medication without harm: Policy brief; 2024-03-07)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `order-unclear` | mcq | A medication order is missing a required unit or contains conflicting instructions. What should the nurse do? | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Missing or conflicting order information must be clarified before administration; do not guess. |
| 2 | `order-checks` | multiple_select | Which checks are appropriate before acting on a medication order? Select all that apply. | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Identity, allergy, order completeness and discrepancy resolution are core safety checks. |
| 3 | `high-alert-check` | true_false | An independent double-check should be performed whenever required by the current facility policy for a high-alert medicine. | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Use the additional safeguards mandated by the facility's current high-alert policy; do not substitute informal memory for policy. |
| 4 | `order-problem` | matching | Match each order issue with the appropriate safety response. | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Unresolved medication discrepancies must be clarified by the appropriate authorised professional before proceeding. |
| 5 | `med-order-sequence` | ordering | Arrange a safe high-level workflow for reviewing a medication order. | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | The sequence emphasises patient identity, order completeness, allergy review, discrepancy resolution and documentation/monitoring. |

**Package-specific reviewer checks**

- [ ] Two independent qualified reviewers must verify every item and key.
- [ ] Verify required order fields and accepted abbreviations against current Nigerian/facility policy.
- [ ] Verify scope and escalation boundaries with NMCN guidance and local pharmacy/prescriber workflow.
- [ ] Do not include any real medicine dosing instructions or route-specific procedures.
- [ ] Confirm high-alert examples are not invented or inconsistent with the facility list.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### medication-safety-fundamentals/medication-safety-principles.json

- **Package:** `medication-safety-fundamentals/medication-safety-principles.json`
- **Region:** `medication-safety-fundamentals`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **References declared:** `WHO_MEDICATION_WITHOUT_HARM_2024` (Medication without harm: Policy brief; 2024-03-07); `WHO_HIGH_RISK_MED_2019` (Medication safety in high-risk situations; 2019-06-05); `NMCN_CODE` (Code of Professional Conduct for Nurses and Midwives in Nigeria; Current web edition; date to verify); `NAFDAC_ADVERSE_REACTION_REPORTING_2024` (Nigerian Guidelines for Detecting and Reporting of Adverse Reactions for Pharmaceutical Products and Medical Devices; 2024-10-14)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `med-system-stages` | mcq | Medication safety is best understood as applying to: | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Medication-related harm can arise at multiple points across the medication-use system and requires system-level safeguards. |
| 2 | `med-risk-factors` | multiple_select | Which factors can contribute to medication-related harm? Select all that apply. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | WHO describes medication risks as involving medicines, people and system/work-environment factors. |
| 3 | `med-error-report` | true_false | A medication error or suspected adverse drug reaction should be concealed if no immediate harm is noticed. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `NAFDAC_ADVERSE_REACTION_REPORTING_2024` | Do not conceal either event. Manage the patient's immediate needs and report medication errors through the facility's incident-reporting process. Report suspected adverse drug reactions through the applicable pharmacovigilance pathway, including NAFDAC's National Pharmacovigilance Centre, in line with current guidance. |
| 4 | `med-safety-domains` | matching | Match each medication-safety concept with its focus. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | These are complementary safety practices across the medication-use process. |
| 5 | `unclear-med-order` | ordering | Arrange the safest response when a medication order is incomplete or appears inconsistent. | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | An unclear or conflicting order must be resolved before proceeding. Never guess or alter a prescription independently. |

**Package-specific reviewer checks**

- [ ] Two independent qualified reviewers must verify all content and every answer key/distractor.
- [ ] Verify NAFDAC reporting pathways and current national pharmacovigilance guidance.
- [ ] Verify the current facility high-alert medication list before any examples are added.
- [ ] Review the boundary between nursing accountability and prescriber/pharmacist responsibilities.
- [ ] Ensure no drug-specific doses, routes or administration steps are included.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json

- **Package:** `vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json`
- **Region:** `vital-signs-patient-assessment`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `NMCN_CODE_OF_CONDUCT` (Code of Professional Conduct; date not stated); `STATPEARLS_NURSING_PROCESS` (Nursing Process; 2023-04-10); `NICE_CG50` (Acutely ill adults in hospital: recognising and responding to deterioration (CG50); 2007-07-25); `OPENRN_NURSING_FUNDAMENTALS_2024` (Nursing Fundamentals, 2nd edition — Chapter 4: Nursing Process; 2024)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `assessment-purpose-mcq` | mcq | What is the primary purpose of nursing assessment? | `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT` | Assessment systematically collects information about the person's health and responses so nursing care can be planned and evaluated. |
| 2 | `subjective-objective-matching` | matching | Match each assessment finding with the correct type of data. | `STATPEARLS_NURSING_PROCESS` | Correctly distinguishing reported information from observed or measured findings improves assessment accuracy and documentation. |
| 3 | `assessment-data-sources-multiselect` | multiple_select | Which are appropriate sources of nursing assessment information? Select all that apply. | `STATPEARLS_NURSING_PROCESS`, `OPENRN_NURSING_FUNDAMENTALS_2024` | Assessment draws on more than one source; the nurse must collect and validate relevant information. |
| 4 | `informed-consent-true-false` | true_false | A nurse should explain a proposed nursing intervention and obtain informed consent from an adult who can make the decision, while respecting the person's right to refuse. | `NMCN_CODE_OF_CONDUCT` | Consent, autonomy and confidentiality are central professional duties in Nigerian nursing practice. |
| 5 | `nursing-process-ordering` | ordering | Arrange the five steps of the nursing process in their usual sequence. | `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT` | The nursing process provides a systematic framework for planning, delivering and evaluating nursing care. |
| 6 | `adult-acute-observations-multiselect` | multiple_select | According to NICE CG50 for adults in acute hospital settings, which observations form the minimum set at initial assessment? Select all that apply. | `NICE_CG50` | The question checks recognition of the minimum physiological observations listed by NICE for adult acute hospital initial assessment, while distinguishing that guidance from local Nigerian policy. |
| 7 | `monitoring-plan-factors-mcq` | mcq | When planning how often to repeat physiological observations for an adult in an acute hospital, which factors should be considered according to NICE CG50? | `NICE_CG50` | Monitoring frequency and observations should be individualised rather than applied as a fixed schedule to every patient. |
| 8 | `assessment-validation-mcq` | mcq | A patient reports severe dizziness, but the initial observation chart contains no corresponding note. What is the most appropriate nursing assessment action? | `STATPEARLS_NURSING_PROCESS`, `OPENRN_NURSING_FUNDAMENTALS_2024` | Unexpected or inconsistent assessment data should be checked before they are used to guide care. |
| 9 | `ongoing-assessment-multiselect` | multiple_select | Which situations call for the nurse to reassess the patient as part of ongoing assessment? Select all that apply. | `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT`, `OPENRN_NURSING_FUNDAMENTALS_2024` | Nursing assessment is ongoing. Reassessment is needed when the patient's condition changes, after an intervention to evaluate the response, and when new relevant information becomes available. |
| 10 | `assessment-confidentiality-tf` | true_false | Patient assessment information should only be shared with people who have a legitimate care-related or other lawful need to know, in accordance with applicable policy and law. | `NMCN_CODE_OF_CONDUCT` | Confidentiality is a professional obligation when collecting, documenting and communicating patient information. |

**Package-specific reviewer checks**

- [ ] Verify that NMCN ethical statements accurately reflect the current official Code.
- [ ] Confirm that the nursing-process terminology aligns with the current NMCN-approved curriculum and local teaching standards.
- [ ] Confirm that the NICE CG50 observations are clearly labelled as UK adult acute-hospital guidance and are not presented as Nigerian national policy.
- [ ] Check that all patient-centred, consent and confidentiality statements are appropriately qualified for emergencies and applicable law.
- [ ] Verify every answer key and distractor independently before publication.
- [ ] Confirm the Open RN source is used only for general assessment principles and not as Nigerian scope-of-practice or facility policy.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### vital-signs-patient-assessment/level-02-temperature-and-pulse.json

- **Package:** `vital-signs-patient-assessment/level-02-temperature-and-pulse.json`
- **Region:** `vital-signs-patient-assessment`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `OPENRN_NURSING_SKILLS_2023` (Nursing Skills, 2nd edition — Chapter 1: General Survey; 2023); `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` (Fundamentals of Nursing — Section 7.2: How to Perform Vital Signs; 2023)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `temperature-route-documentation-mcq` | mcq | A nurse records a patient's temperature. Which additional detail is essential for interpreting the measurement correctly? | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | Different measurement routes can produce different readings, so the route is needed to interpret and compare results appropriately. |
| 2 | `temperature-method-selection-factors-multiselect` | multiple_select | Which factors should be considered when selecting a temperature measurement method? Select all that apply. | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | The safest method depends on the individual patient and local policy rather than convenience alone. |
| 3 | `temperature-route-matching` | matching | Match each temperature route with the site at which the measurement is obtained. | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | Matching route names with their measurement sites reinforces accurate documentation and communication. |
| 4 | `temperature-unit-check-truefalse` | true_false | Before documenting a digital temperature, the nurse should confirm whether the device is displaying degrees Celsius or Fahrenheit. | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | Confirming the displayed unit prevents recording a value under the wrong temperature scale. |
| 5 | `temperature-route-noninterchangeable-mcq` | mcq | A patient's temperature was measured using the axillary route yesterday and the oral route today. What is the safest documentation approach? | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | Measurements obtained from different anatomical sites are not automatically interchangeable. |
| 6 | `pulse-characteristics-multiselect` | multiple_select | Which characteristics may be included when documenting a peripheral pulse assessment? Select all that apply. | `OPENRN_NURSING_SKILLS_2023` | A pulse assessment includes more than counting beats; rhythm, force and relevant equality are also considered. |
| 7 | `radial-pulse-finger-technique-mcq` | mcq | When assessing an appropriate adult patient's radial pulse, which technique is most appropriate? | `OPENRN_NURSING_SKILLS_2023` | The finger pads provide tactile sensitivity and excessive pressure can obliterate the arterial pulsation. |
| 8 | `pulse-count-duration-truefalse` | true_false | When a pulse rhythm is irregular or uncertain, counting for a full 60 seconds is recommended. | `OPENRN_NURSING_SKILLS_2023` | A full 60-second count is recommended, especially when rhythm is irregular. |
| 9 | `pulse-rhythm-ordering` | ordering | Arrange the following actions in a safe sequence for a routine radial pulse assessment in an appropriate adult patient. | `OPENRN_NURSING_SKILLS_2023` | A systematic sequence supports accurate pulse assessment and documentation. |
| 10 | `pulse-context-case-mcq` | mcq | A stable adult patient has just walked briskly back from the bathroom. The nurse obtains a pulse reading that differs from the patient's documented resting baseline. What is the best next step when clinically appropriate? | `OPENRN_NURSING_SKILLS_2023` | Activity and emotional or physical stress can affect pulse; findings should be interpreted against the patient's baseline and condition. |
| 11 | `pulse-rate-vs-heart-rate-matching` | matching | Match each term with the description that best defines it. | `OPENRN_NURSING_SKILLS_2023` | A palpable pulse and an auscultated heart rate are related measurements but describe different observations. |
| 12 | `temperature-pulse-documentation-case-multiselect` | multiple_select | A nurse records a temperature and radial pulse during a routine assessment. Which documentation elements are appropriate? Select all that apply. | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`, `OPENRN_NURSING_SKILLS_2023` | Good documentation preserves measurement method, unit, site and clinical context for interpretation and continuity of care. |

**Package-specific reviewer checks**

- [ ] Confirm that every temperature route, device instruction and patient-selection statement is current and appropriate to Nigerian institutional practice.
- [ ] Confirm that no universal temperature range, fever definition or route correction has been implied without a jurisdiction-appropriate source.
- [ ] Verify pulse assessment technique, full 60-second count, rhythm/force terminology and age-appropriate site selection against current nursing standards and local policy.
- [ ] Ensure the CHPRBN National Standing Orders are described only as a CHEW-specific national reference, not an NMCN nursing procedure standard.
- [ ] Verify every question, distractor, explanation and private answer key independently.
- [ ] Confirm the material distinguishes knowledge testing from observed practical competency assessment.
- [ ] Check that any concerning clinical finding is directed to local escalation policy and is not managed by a game score or isolated numerical threshold.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

### vital-signs-patient-assessment/level-03-respiration-blood-pressure-oxygenation.json

- **Package:** `vital-signs-patient-assessment/level-03-respiration-blood-pressure-oxygenation.json`
- **Region:** `vital-signs-patient-assessment`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **References declared:** `OPENSTAX_VITAL_SIGNS_2023` (Fundamentals of Nursing — Section 7.2: How to Perform Vital Signs; 2023); `OPENRN_RESPIRATORY_ASSESSMENT_2021` (Nursing Skills — Chapter 10: Respiratory Assessment; 2021); `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` (Pulse Oximetry Training Manual; 2011); `FDA_PULSE_OXIMETER_ACCURACY` (Pulse Oximeters; Updated 2025-01-07)

| # | Question slug | Format | Exact prompt | Declared reference keys | Rationale / explanation to verify |
|---:|---|---|---|---|---|
| 1 | `resp-observation-multiselect` | multiple_select | Which features should be included when observing a patient's breathing? Select all that apply. | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | Respiratory assessment considers rate, rhythm, depth and effort, alongside the patient's overall condition. |
| 2 | `resp-count-truefalse` | true_false | When a respiratory rhythm is irregular or uncertain, counting for a full minute improves the completeness of the observation. | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | A full-minute count helps capture irregular patterns rather than estimating from a shorter interval. |
| 3 | `resp-distress-mcq` | mcq | During routine observations, a patient develops new marked accessory muscle use and appears increasingly confused. What is the priority? | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | New increased work of breathing and altered mental status may signal acute deterioration. Do not delay escalation for routine tasks. |
| 4 | `resp-history-matching` | matching | Match each reported symptom with the type of respiratory history information it provides. | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | A focused respiratory history includes breathlessness, cough, sputum and chest discomfort, with follow-up questions about onset and context. |
| 5 | `bp-cuff-mcq` | mcq | A blood pressure cuff is too small for the patient's arm. What is the likely effect on the reading? | `OPENSTAX_VITAL_SIGNS_2023` | An undersized cuff can produce a falsely high blood pressure measurement. Select the cuff using the appropriate size guidance. |
| 6 | `bp-position-multiselect` | multiple_select | Which actions support accurate routine blood pressure measurement? Select all that apply. | `OPENSTAX_VITAL_SIGNS_2023` | Position, appropriate cuff size and a quiet measurement environment support accuracy. Avoid measuring over clothing. |
| 7 | `bp-ordering` | ordering | Arrange these preparation steps for a routine seated blood pressure measurement in a suitable adult patient. | `OPENSTAX_VITAL_SIGNS_2023` | Prepare the patient and equipment, position the arm and cuff correctly, obtain the measurement and document the result. Follow local protocol for contraindications and exceptions. |
| 8 | `bp-manual-mcq` | mcq | During manual adult blood pressure measurement, which Korotkoff sound identifies the systolic pressure? | `OPENSTAX_VITAL_SIGNS_2023` | The first clearly heard Korotkoff sound during gradual cuff deflation is used to identify systolic pressure in the standard adult method. |
| 9 | `spo2-limit-truefalse` | true_false | A pulse oximeter reading alone is sufficient to rule out respiratory deterioration when the patient appears acutely unwell. | `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` | Pulse oximetry is an estimate and does not replace assessment of work of breathing, mental status, symptoms and overall clinical condition. |
| 10 | `spo2-artifact-multiselect` | multiple_select | Which factors may interfere with a finger pulse oximeter reading? Select all that apply. | `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011`, `FDA_PULSE_OXIMETER_ACCURACY` | Movement, poor perfusion, cold extremities, nail products, probe fit/position and skin pigmentation can affect signal quality or accuracy. FDA notes ongoing concerns about reduced accuracy in people with darker skin pigmentation. Confirm the probe and assess the patient; do not rely on the displayed value alone. |
| 11 | `spo2-vs-ventilation-mcq` | mcq | Which statement best describes what a standard pulse oximeter measures? | `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` | Pulse oximetry estimates peripheral oxygen saturation. It does not measure ventilation or carbon dioxide and cannot identify the cause of symptoms. |
| 12 | `integrated-case-multiselect` | multiple_select | A patient reports worsening breathlessness. The displayed oxygen saturation appears unchanged from an earlier reading, but the patient is now using accessory muscles and is less alert. Which responses are appropriate? Select all that apply. | `OPENRN_RESPIRATORY_ASSESSMENT_2021`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` | Clinical deterioration can occur despite an apparently unchanged monitor value. Assess the patient, escalate promptly, check measurement quality without delaying care and document. |

**Package-specific reviewer checks**

- [ ] Verify respiratory assessment and signs of deterioration against current Nigerian institutional guidance.
- [ ] Verify blood pressure cuff sizing, patient positioning, contraindications and manual measurement technique against current guidance.
- [ ] Verify pulse oximetry limitations and ensure the content does not imply that SpO2 measures ventilation or rules out deterioration.
- [ ] Do not add universal numerical thresholds or oxygen targets without current jurisdiction-appropriate sources and qualified reviewer approval.
- [ ] Verify every question, distractor, rationale and private answer key independently.
- [ ] Confirm that the content separates knowledge assessment from observed practical competency assessment.

**Reviewer outcome:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate to second reviewer  
**Reviewer identity/qualification and evidence:** record in protected workflow.  
**Question-level findings:** record against each slug; do not place answer keys in this public file.

---

## Release-blocking package findings

- The medication package's generic safety principles do not replace Nigerian institutional medication policies. Hold publication until facility-approved order requirements, high-alert list, independent-check rules, rounding conventions and scope boundaries are evidenced.
- The calculation exercises are safe to review as abstract arithmetic only. The drop-rate item includes a supplied training giving-set factor; reviewers must ensure the UI and feedback keep the “simulation only” warning visible and never imply a real infusion setting.
- The Level 1 assessment package includes NICE CG50 adult acute-hospital observations. Confirm the local teaching rationale, label jurisdiction in learner-facing content and ensure no NEWS2 score/threshold or UK response pathway is implied.
- Patient-identification and documentation packages cite the FMoH 2024 policy, but exact clauses remain unverified. Either attach exact pages/clauses from the official PDF or narrow claims to verified NMCN/law/facility evidence.
- IPC waste-colour coding, disinfectant dilution/contact time, PPE selection, and exposure response must be matched to current national/facility policy and product instructions. Avoid universal colour charts or chemical recipes without local evidence.

## Reviewer sign-off record (complete only in protected review workflow)

| Field | Required entry |
|---|---|
| Package version / content hash | Exact reviewed version |
| Reviewer identity and professional qualification | Verified by administrator |
| Conflict-of-interest / author check | Reviewer is not the author |
| Source currency and jurisdiction | Confirmed with exact source passages |
| Question-level findings | All question slugs addressed |
| Private answer key and scoring verification | Separately checked; never stored in this public handover |
| Overall decision | Accept / revise / reject |
| Conditions and required corrections | Explicit and testable |
| Reviewer timestamp | System-generated |

**No content is approved by completion of this document.** Publisher release remains a separate authorised human action after all required review decisions and corrections.
