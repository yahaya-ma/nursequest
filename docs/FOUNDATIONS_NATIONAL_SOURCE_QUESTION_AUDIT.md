# NurseQuest Foundations — National-source-first question-by-question audit

**Audit date:** 2026-12-12  
**Branch:** `feat/foundations-boss-battle-package`  
**Scope:** 12 level packages, eight clinical cases and Foundations Guardian boss battle.  
**Inventory:** 105 level questions + 8 case decisions + 10 boss questions = 123 scored items.  
**Status:** Desk evidence audit and remediation plan only. NOT clinical approval, not answer-key validation, not publication approval.

## Evidence rules applied

- FMoH/NCDC Nigerian Manual of Infection Prevention and Control (September 2021) is the national IPC baseline, but its own review interval was three years; NCDC catalogue listing does not prove revalidation. Facility-specific IPC details remain facility-adapted.
- FMoH National Guideline for Medical Laboratory on Biosafety and Biosecurity (First Edition, March 2026) is a national source for medical laboratory biosafety, specimen transport/packaging and laboratory waste. It is not a general ward procedure or medication administration manual.
- MLSCN Guideline on Sample Management (effective March 2018; review date March 2020) is historical national regulatory guidance. Do not label it current without confirmation.
- FMoH 2024 Patient Safety and Care Quality Policy is listed by the Ministry, but exact PDF text was not accessible for clause verification. All question-level claims relying on it are blocked pending direct inspection.
- National Health Act 2014 supports health-record existence, confidentiality/lawful disclosure and integrity provisions; it does not define detailed nursing charting conventions.
- NMCN Code supports professional accountability, consent, confidentiality and professional practice, but current edition and exact clauses require confirmation.
- WHO and US educational references are supplementary technical sources, not Nigerian policy. UK NICE CG50 is England-specific and dates from 2007.
- Each question is audited against its declared references. A source key is not proof that every distractor, answer, rationale or scoring rule is correct.

## Question-by-question audit


### Level 1: purpose-of-patient-assessment

**Package:** `content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json`  
**Items:** 10

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `assessment-purpose-mcq` | mcq | `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: What is the primary purpose of nursing assessment? |
| `subjective-objective-matching` | matching | `STATPEARLS_NURSING_PROCESS` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Match each assessment finding with the correct type of data. |
| `assessment-data-sources-multiselect` | multiple_select | `STATPEARLS_NURSING_PROCESS`, `OPENRN_NURSING_FUNDAMENTALS_2024` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which are appropriate sources of nursing assessment information? Select all that apply. |
| `informed-consent-true-false` | true_false | `NMCN_CODE_OF_CONDUCT` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: A nurse should explain a proposed nursing intervention and obtain informed consent from an adult who can make the decision, while respecting the person's right to refuse. |
| `nursing-process-ordering` | ordering | `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Arrange the five steps of the nursing process in their usual sequence. |
| `adult-acute-observations-multiselect` | multiple_select | `NICE_CG50` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: According to NICE CG50 for adults in acute hospital settings, which observations form the minimum set at initial assessment? Select all that apply. |
| `monitoring-plan-factors-mcq` | mcq | `NICE_CG50` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: When planning how often to repeat physiological observations for an adult in an acute hospital, which factors should be considered according to NICE CG50? |
| `assessment-validation-mcq` | mcq | `STATPEARLS_NURSING_PROCESS`, `OPENRN_NURSING_FUNDAMENTALS_2024` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A patient reports severe dizziness, but the initial observation chart contains no corresponding note. What is the most appropriate nursing assessment action? |
| `ongoing-assessment-multiselect` | multiple_select | `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT`, `OPENRN_NURSING_FUNDAMENTALS_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Which situations call for the nurse to reassess the patient as part of ongoing assessment? Select all that apply. |
| `assessment-confidentiality-tf` | true_false | `NMCN_CODE_OF_CONDUCT` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Patient assessment information should only be shared with people who have a legitimate care-related or other lawful need to know, in accordance with applicable policy and law. |

**Package source inventory:**
- `NMCN_CODE_OF_CONDUCT` — Code of Professional Conduct; Nigeria; https://mail.nmcn.gov.ng/codec.html. 
- `STATPEARLS_NURSING_PROCESS` — Nursing Process; United States / general nursing education reference; https://www.ncbi.nlm.nih.gov/books/NBK499937/. 
- `NICE_CG50` — Acutely ill adults in hospital: recognising and responding to deterioration (CG50); England, United Kingdom; https://www.nice.org.uk/guidance/cg50/chapter/recommendations. This is UK guidance. It is used as an international evidence reference only. Do not present NEWS2 thresholds or UK response pathways as Nigerian national policy; local Nigerian institutional protocols take precedence.
- `OPENRN_NURSING_FUNDAMENTALS_2024` — Nursing Fundamentals, 2nd edition — Chapter 4: Nursing Process; United States (Wisconsin); general nursing education reference; https://www.ncbi.nlm.nih.gov/books/NBK610818/. This is a United States educational resource based on a Wisconsin curriculum. Use only its general assessment and data-collection principles; do not present US/Wisconsin scope-of-practice rules or facility procedures as Nigerian standards.

### Level 2: temperature-and-pulse

**Package:** `content/drafts/foundations-realm/vital-signs-patient-assessment/level-02-temperature-and-pulse.json`  
**Items:** 12

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `temperature-route-documentation-mcq` | mcq | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A nurse records a patient's temperature. Which additional detail is essential for interpreting the measurement correctly? |
| `temperature-method-selection-factors-multiselect` | multiple_select | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which factors should be considered when selecting a temperature measurement method? Select all that apply. |
| `temperature-route-matching` | matching | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Match each temperature route with the site at which the measurement is obtained. |
| `temperature-unit-check-truefalse` | true_false | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Before documenting a digital temperature, the nurse should confirm whether the device is displaying degrees Celsius or Fahrenheit. |
| `temperature-route-noninterchangeable-mcq` | mcq | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A patient's temperature was measured using the axillary route yesterday and the oral route today. What is the safest documentation approach? |
| `pulse-characteristics-multiselect` | multiple_select | `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which characteristics may be included when documenting a peripheral pulse assessment? Select all that apply. |
| `radial-pulse-finger-technique-mcq` | mcq | `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: When assessing an appropriate adult patient's radial pulse, which technique is most appropriate? |
| `pulse-count-duration-truefalse` | true_false | `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: When a pulse rhythm is irregular or uncertain, counting for a full 60 seconds is recommended. |
| `pulse-rhythm-ordering` | ordering | `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Arrange the following actions in a safe sequence for a routine radial pulse assessment in an appropriate adult patient. |
| `pulse-context-case-mcq` | mcq | `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A stable adult patient has just walked briskly back from the bathroom. The nurse obtains a pulse reading that differs from the patient's documented resting baseline. What is the best next step when clinically appropriate? |
| `pulse-rate-vs-heart-rate-matching` | matching | `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Match each term with the description that best defines it. |
| `temperature-pulse-documentation-case-multiselect` | multiple_select | `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`, `OPENRN_NURSING_SKILLS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A nurse records a temperature and radial pulse during a routine assessment. Which documentation elements are appropriate? Select all that apply. |

**Package source inventory:**
- `OPENRN_NURSING_SKILLS_2023` — Nursing Skills, 2nd edition — Chapter 1: General Survey; United States / general nursing education reference; https://www.ncbi.nlm.nih.gov/books/NBK596717/. General nursing education reference, not Nigerian regulation or a substitute for local clinical policy.
- `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` — Fundamentals of Nursing — Section 7.2: How to Perform Vital Signs; United States / general nursing education reference; https://openstax.org/books/fundamentals-nursing/pages/7-2-how-to-perform-vital-signs. General nursing education reference. Specific age-based route recommendations and device instructions must be checked against current local paediatric and institutional protocols before teaching as practice.

### Level 3: respiration-blood-pressure-and-oxygenation

**Package:** `content/drafts/foundations-realm/vital-signs-patient-assessment/level-03-respiration-blood-pressure-oxygenation.json`  
**Items:** 12

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `resp-observation-multiselect` | multiple_select | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which features should be included when observing a patient's breathing? Select all that apply. |
| `resp-count-truefalse` | true_false | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: When a respiratory rhythm is irregular or uncertain, counting for a full minute improves the completeness of the observation. |
| `resp-distress-mcq` | mcq | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: During routine observations, a patient develops new marked accessory muscle use and appears increasingly confused. What is the priority? |
| `resp-history-matching` | matching | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Match each reported symptom with the type of respiratory history information it provides. |
| `bp-cuff-mcq` | mcq | `OPENSTAX_VITAL_SIGNS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A blood pressure cuff is too small for the patient's arm. What is the likely effect on the reading? |
| `bp-position-multiselect` | multiple_select | `OPENSTAX_VITAL_SIGNS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which actions support accurate routine blood pressure measurement? Select all that apply. |
| `bp-ordering` | ordering | `OPENSTAX_VITAL_SIGNS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Arrange these preparation steps for a routine seated blood pressure measurement in a suitable adult patient. |
| `bp-manual-mcq` | mcq | `OPENSTAX_VITAL_SIGNS_2023` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: During manual adult blood pressure measurement, which Korotkoff sound identifies the systolic pressure? |
| `spo2-limit-truefalse` | true_false | `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A pulse oximeter reading alone is sufficient to rule out respiratory deterioration when the patient appears acutely unwell. |
| `spo2-artifact-multiselect` | multiple_select | `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011`, `FDA_PULSE_OXIMETER_ACCURACY` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which factors may interfere with a finger pulse oximeter reading? Select all that apply. |
| `spo2-vs-ventilation-mcq` | mcq | `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: Which statement best describes what a standard pulse oximeter measures? |
| `integrated-case-multiselect` | multiple_select | `OPENRN_RESPIRATORY_ASSESSMENT_2021`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` | SUPPLEMENTARY ONLY: source is international/US educational material, not Nigerian national policy; verify technical claim and retain jurisdiction label. Prompt: A patient reports worsening breathlessness. The displayed oxygen saturation appears unchanged from an earlier reading, but the patient is now using accessory muscles and is less alert. Which responses are appropriate? Select all that apply. |

**Package source inventory:**
- `OPENSTAX_VITAL_SIGNS_2023` — Fundamentals of Nursing — Section 7.2: How to Perform Vital Signs; United States; general nursing education reference; https://openstax.org/books/fundamentals-nursing/pages/7-2-how-to-perform-vital-signs. General educational reference, not Nigerian regulation or a substitute for current local protocols.
- `OPENRN_RESPIRATORY_ASSESSMENT_2021` — Nursing Skills — Chapter 10: Respiratory Assessment; United States; general nursing education reference; https://www.ncbi.nlm.nih.gov/books/NBK593192/. General educational reference, not Nigerian national policy.
- `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` — Pulse Oximetry Training Manual; International; anesthesia-focused educational manual; https://cdn.who.int/media/docs/default-source/patient-safety/pulse-oximetry/who-ps-pulse-oxymetry-training-manual-en.pdf. 
- `FDA_PULSE_OXIMETER_ACCURACY` — Pulse Oximeters; United States; device-safety evidence, not Nigerian policy; https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters. 

### Level 4: principles-of-infection-prevention

**Package:** `content/drafts/foundations-realm/infection-prevention-control/level-01-principles-of-infection-prevention.json`  
**Items:** 11

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `chain-of-infection-ordering` | ordering | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Arrange the six links of the chain of infection in the sequence shown in the Nigerian Manual. |
| `reservoir-definition` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: In the chain of infection, what is a reservoir? |
| `ways-to-break-transmission-multiselect` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which measures are identified in the Nigerian Manual as ways to help interrupt links in the chain of infection? Select all that apply. |
| `standard-precautions-for-all-patients` | true_false | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Standard Precautions are the minimum infection prevention measures for all patients, including when an infection has not been recognised. |
| `standard-precautions-components-matching` | matching | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each Standard Precautions activity with its purpose. |
| `transmission-based-precautions-additional` | true_false | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Transmission-based Precautions are additional measures and should be applied together with Standard Precautions when indicated. |
| `transmission-based-categories` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which categories of Transmission-based Precautions are listed in the Nigerian Manual? Select all that apply. |
| `ipc-shared-responsibility` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: According to the Nigerian Manual, who is responsible for applying infection prevention and control practices in healthcare settings? |
| `chain-infection-susceptible-host-mcq` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: In the chain of infection, which term describes a person who can acquire an infection because they are susceptible to the infectious agent? |
| `standard-vs-transmission-precautions-matching` | matching | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each description with the correct precaution category. |
| `ipc-control-selection-multiselect` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which actions are identified in the Nigerian IPC manual as examples of measures that help interrupt infection transmission? Select all that apply. |

**Package source inventory:**
- `NCDC_NIGERIAN_IPC_MANUAL_2021` — The Nigerian Manual of Infection Prevention and Control; Nigeria; https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf. 
- `WHO_STANDARD_PRECAUTIONS_2022` — Standard precautions for the prevention and control of infections: aide-memoire; International; https://www.who.int/publications/i/item/WHO-UHL-IHS-IPC-2022.1. 

### Level 5: hand-hygiene-and-ppe

**Package:** `content/drafts/foundations-realm/infection-prevention-control/level-02-hand-hygiene-and-ppe.json`  
**Items:** 15

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `five-moments-before-patient-contact` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: A nurse is about to begin a physical examination. Which hand hygiene moment applies immediately before touching the patient? |
| `patient-zone-multiselect` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which items are examples of the patient zone described in the Nigerian Manual of Infection Prevention and Control? Select all that apply. |
| `five-moments-matching` | matching | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each care activity with the applicable hand hygiene moment. |
| `gloves-do-not-replace-hand-hygiene` | true_false | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Wearing gloves removes the need to perform hand hygiene at the indicated moments. |
| `routine-hand-hygiene-method` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: According to the Nigerian Manual, which method is preferred for routine hand hygiene when hands are not visibly soiled? |
| `hand-hygiene-duration-matching` | matching | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each hand hygiene method with the procedure duration stated in the Nigerian Manual. |
| `patient-surroundings-moment` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: A nurse adjusts equipment on a patient's bedside table and drip stand without touching the patient. Which hand hygiene moment applies after this contact? |
| `standard-precautions-scope` | true_false | `WHO_STANDARD_PRECAUTIONS_2022`, `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Standard Precautions are intended for use during the care of all patients, not only those with a confirmed infection. |
| `glove-change-between-patients` | true_false | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: A healthcare worker may use the same pair of disposable examination gloves for two different patients if the gloves appear clean. |
| `hand-hygiene-around-glove-use` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which statements about hand hygiene and glove use are consistent with the Nigerian Manual? Select all that apply. |
| `gown-selection-risk-factors` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: According to the Nigerian Manual, which factors should be considered when choosing an appropriate gown for an activity or procedure? Select all that apply. |
| `glove-type-purpose-matching` | matching | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each glove type with an example of its use described in the Nigerian Manual. |
| `hand-hygiene-before-aseptic-matching` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Immediately before performing a clean or aseptic procedure, which WHO hand hygiene moment applies? |
| `hand-hygiene-visible-soiling-mcq` | mcq | `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: According to the Nigerian Manual of Infection Prevention and Control, which routine method is indicated when a healthcare worker's hands are visibly soiled? |
| `ppe-risk-assessment-multiselect` | multiple_select | `NCDC_NIGERIAN_IPC_MANUAL_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which factors does the Nigerian manual identify as relevant when selecting a gown for an anticipated exposure? Select all that apply. |

**Package source inventory:**
- `NCDC_NIGERIAN_IPC_MANUAL_2021` — The Nigerian Manual of Infection Prevention and Control; Nigeria; https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf. 
- `WHO_FIVE_MOMENTS_2021` — Five Moments for Hand Hygiene; International; https://www.who.int/publications/m/item/five-moments-for-hand-hygiene. 
- `WHO_STANDARD_PRECAUTIONS_2022` — Standard precautions for the prevention and control of infections: aide-memoire; International; https://www.who.int/publications/i/item/WHO-UHL-IHS-IPC-2022.1. 

### Level 6: aseptic-practice-and-waste-management

**Package:** `content/drafts/foundations-realm/infection-prevention-control/aseptic-practice-and-waste-management.json`  
**Items:** 5

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `asepsis-purpose` | mcq | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: What is the central purpose of aseptic practice? |
| `asepsis-risk` | multiple_select | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which factors should inform the level of aseptic technique selected? Select all that apply. |
| `asepsis-clean-sterile` | true_false | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Clean technique and sterile technique are interchangeable terms and can be selected without considering the procedure. |
| `asepsis-terms` | matching | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each term to its best description. |
| `asepsis-sharps` | ordering | `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Arrange the safe high-level response after using a single-use needle during an authorised procedure. |

**Package source inventory:**
- `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control; Nigeria; https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf. National Nigerian IPC reference; confirm whether a superseding version or facility policy applies.
- `WHO_INJECTION_TOOLKIT_2010` — WHO best practices for injections and related procedures toolkit; International; https://www.who.int/publications/i/item/9789241599252. International reference; follow current Nigerian institutional policy and product instructions.

### Level 7: patient-identification-and-preparation

**Package:** `content/drafts/foundations-realm/basic-nursing-procedures/patient-identification-and-preparation.json`  
**Items:** 5

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `id-two-identifiers` | mcq | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Which approach best supports correct patient identification before care? |
| `prep-checks` | multiple_select | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Which checks belong in safe patient preparation? Select all that apply. |
| `consent-refusal` | true_false | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: A patient who appears anxious should be rushed through an explanation so that the procedure is not delayed. |
| `patient-centred-prep` | matching | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Match each preparation action with its purpose. |
| `identity-pause` | ordering | `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Arrange the response when a patient's stated identity conflicts with the wristband and request. |

**Package source inventory:**
- `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy; Nigeria; https://health.gov.ng/hospital-services-policy/. Verify the linked final policy document and applicable institutional implementation requirements during clinical review.
- `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria; Nigeria; https://mail.nmcn.gov.ng/codec.html. Reviewer must verify that this remains the current official Code and the exact wording used.

### Level 8: specimen-collection-fundamentals

**Package:** `content/drafts/foundations-realm/basic-nursing-procedures/specimen-collection-fundamentals.json`  
**Items:** 5

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `specimen-request` | mcq | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Before collecting a specimen, what should the nurse verify first? |
| `specimen-label` | multiple_select | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Which elements are important in safe specimen identification and dispatch? Select all that apply. |
| `specimen-tube-order` | true_false | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Tube colours and order of draw are universal and never need confirmation with the receiving laboratory. |
| `specimen-errors` | matching | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Match each specimen issue with the safest response. |
| `specimen-dispatch` | ordering | `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | National IPC source mapped; confirm exact printed clause and 2021 manual currency; WHO supplementary only. Prompt: Arrange the high-level checks before a specimen is dispatched. |

**Package source inventory:**
- `WHO_PHLEBOTOMY_2010` — WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy; International; https://www.ncbi.nlm.nih.gov/books/NBK138665/. Tube selection, order of draw, specimen transport and acceptance criteria must be confirmed with the receiving Nigerian laboratory.
- `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy; Nigeria; https://health.gov.ng/hospital-services-policy/. Verify the linked final policy document and applicable institutional implementation requirements during clinical review.
- `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control; Nigeria; https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf. National Nigerian IPC reference; confirm whether a superseding version or facility policy applies.
- `FMOH_NATIONAL_LAB_BIOSAFETY_2026` — National Guideline for Medical Laboratory on Biosafety and Biosecurity; Nigeria; https://www.health.gov.ng/wp-content/uploads/2026/10/National-Guideline-for-Integration-of-Medical-Laboratory-On-Biosafety-and-Biosecurity.pdf. 

### Level 9: documentation-and-patient-comfort

**Package:** `content/drafts/foundations-realm/basic-nursing-procedures/documentation-and-patient-comfort.json`  
**Items:** 5

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `documentation-quality` | mcq | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014` | Nigerian statute mapped for records/confidentiality/integrity only; it does not establish detailed charting conventions. Prompt: Which entry best reflects professional clinical documentation? |
| `recording-principles` | multiple_select | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014` | Nigerian statute mapped for records/confidentiality/integrity only; it does not establish detailed charting conventions. Prompt: Which practices support safe documentation? Select all that apply. |
| `urgent-escalation-document` | true_false | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014` | Nigerian statute mapped for records/confidentiality/integrity only; it does not establish detailed charting conventions. Prompt: Writing a note about a rapidly deteriorating patient is a substitute for promptly escalating the concern. |
| `subjective-objective` | matching | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Match the information type with its example. |
| `comfort-cycle` | ordering | `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Arrange a patient-centred comfort check cycle. |

**Package source inventory:**
- `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria; Nigeria; https://mail.nmcn.gov.ng/codec.html. Reviewer must verify that this remains the current official Code and the exact wording used.
- `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy; Nigeria; https://health.gov.ng/hospital-services-policy/. Verify the linked final policy document and applicable institutional implementation requirements during clinical review.
- `NIGERIA_NATIONAL_HEALTH_ACT_2014` — National Health Act, 2014 (Act No. 8 of 2014); Nigeria; https://faolex.fao.org/docs/pdf/nig162642.pdf. 

### Level 10: medication-safety-principles

**Package:** `content/drafts/foundations-realm/medication-safety-fundamentals/medication-safety-principles.json`  
**Items:** 5

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `med-system-stages` | mcq | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Medication safety is best understood as applying to: |
| `med-risk-factors` | multiple_select | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Which factors can contribute to medication-related harm? Select all that apply. |
| `med-error-report` | true_false | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `NAFDAC_ADVERSE_REACTION_REPORTING_2024` | Nigerian pharmacovigilance source mapped; distinguish suspected ADR reporting from medication-error incident reporting. Prompt: A medication error or suspected adverse drug reaction should be concealed if no immediate harm is noticed. |
| `med-safety-domains` | matching | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Match each medication-safety concept with its focus. |
| `unclear-med-order` | ordering | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure/SOP. Prompt: Arrange the safest response when a medication order is incomplete or appears inconsistent. |

**Package source inventory:**
- `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief; International; https://www.who.int/publications/i/item/9789240062764/. International policy resource; not a Nigerian prescribing or administration protocol.
- `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations; International; https://www.who.int/publications/i/item/medication-safety-in-high-risk-situations. International resource; local high-alert lists and safeguards must be verified.
- `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria; Nigeria; https://mail.nmcn.gov.ng/codec.html. Reviewer must verify that this remains the current official Code and the exact wording used.
- `NAFDAC_ADVERSE_REACTION_REPORTING_2024` — Nigerian Guidelines for Detecting and Reporting of Adverse Reactions for Pharmaceutical Products and Medical Devices; Nigeria; https://www.nafdac.gov.ng/wp-content/uploads/Files/Resources/Guidelines/PVG_GUIDELINES/Nigerian-Guidelines-for-Detecting-and-Reporting-of-Adverse-Reactions-for-Pharmaceutical-Products-and-Medical-Devices.pdf. 
