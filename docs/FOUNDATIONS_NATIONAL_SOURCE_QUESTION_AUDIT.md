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


## Levels 11–12 and clinical cases

### Level 11: medication-orders-and-checks

**Package:** `content/drafts/foundations-realm/medication-safety-fundamentals/medication-orders-and-checks.json`  
**Items:** 5

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `order-unclear` | mcq | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A medication order is missing a required unit or contains conflicting instructions. What should the nurse do? |
| `order-checks` | multiple_select | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Which checks are appropriate before acting on a medication order? Select all that apply. |
| `high-alert-check` | true_false | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: An independent double-check should be performed whenever required by the current facility policy for a high-alert medicine. |
| `order-problem` | matching | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Match each order issue with the appropriate safety response. |
| `med-order-sequence` | ordering | `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Arrange a safe high-level workflow for reviewing a medication order. |

**Package sources:**
- `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria; Nigeria; https://mail.nmcn.gov.ng/codec.html. Reviewer must verify that this remains the current official Code and the exact wording used.
- `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief; International; https://www.who.int/publications/i/item/9789240062764/. International policy resource; not a Nigerian prescribing or administration protocol.

### Level 12: dosage-calculation-foundations

**Package:** `content/drafts/foundations-realm/medication-safety-fundamentals/dosage-calculation-foundations.json`  
**Items:** 15

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `calc-not-enough` | mcq | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Why does a mathematically correct medication calculation not automatically prove that an administration is safe? |
| `calc-before` | multiple_select | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Which information must be clear before a medication calculation is attempted? Select all that apply. |
| `calc-units` | true_false | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Writing units throughout a calculation helps detect dimensional errors. |
| `calc-safety` | matching | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Match each calculation safety check with its purpose. |
| `calc-safe-workflow` | ordering | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Arrange the high-level medication calculation safety workflow. |
| `calc-convert-grams-mg` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A fictional calculation worksheet asks you to convert 0.75 g into mg. Enter the numerical result only; the required unit is mg. |
| `calc-convert-mg-mcg` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A fictional calculation worksheet asks you to convert 1.25 mg into micrograms (mcg). Enter the numerical result only; the required unit is mcg. |
| `calc-tablet-quantity` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Simulation only: a worksheet gives a target quantity of 375 mg and a fictional tablet strength of 125 mg per tablet. Calculate the number of tablets as a mathematics exercise. Required unit: tablets. |
| `calc-liquid-volume` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Simulation only: a worksheet gives a target quantity of 100 mg and a fictional liquid concentration of 250 mg in 5 mL. Calculate the corresponding volume. Required unit: mL. |
| `calc-concentration` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A fictional laboratory-style arithmetic exercise contains 400 mg of a substance in a total volume of 8 mL. Calculate the concentration per mL. Required unit: mg/mL. |
| `calc-hourly-flow-rate` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Simulation only: calculate the hourly rate for a fictional total volume of 600 mL delivered evenly over 5 hours. Required unit: mL/hour. |
| `calc-time-conversion` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A fictional calculation worksheet asks you to convert 1.5 hours into minutes. Required unit: minutes. |
| `calc-volume-total` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A fictional worksheet lists three equal measured volumes of 2.5 mL. Calculate their combined volume. Required unit: mL. |
| `calc-drop-rate` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: Simulation only: a fictional fluid-flow exercise uses 120 mL over 2 hours and an explicitly supplied training giving-set factor of 60 drops/mL. Calculate drops per minute. Required unit: drops/min. Do not apply this value to a real infusion. |
| `calc-microgram-to-mg` | calculation | `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023` | Nigerian professional source mapped; confirm current Code edition and exact clause; not a detailed procedure. Prompt: A fictional calculation worksheet asks you to convert 2,500 micrograms (mcg) into mg. Required unit: mg. |

**Package sources:**
- `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief; International; https://www.who.int/publications/i/item/9789240062764/. International policy resource; not a Nigerian prescribing or administration protocol.
- `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations; International; https://www.who.int/publications/i/item/medication-safety-in-high-risk-situations. International resource; local high-alert lists and safeguards must be verified.
- `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria; Nigeria; https://nmcn.gov.ng/codec.html. Reviewer must verify that this remains the current official Code and the exact wording used.
- `OPENRN_MATH_CALCULATIONS_2023` — Nursing Skills, 2nd edition — Chapter 5: Math Calculations; United States; general nursing education reference; https://www.ncbi.nlm.nih.gov/books/NBK596732/. Use only for general mathematical method and unit reasoning. It is not Nigerian prescribing, administration, rounding or infusion policy; current Nigerian facility SOPs and qualified clinical review take precedence.

### Clinical case 1: A Change in Breathing Pattern

**Package:** `content/drafts/foundations-realm/clinical-cases/case-01-respiratory-change.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-01-respiratory-change-decision-01` | mcq | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | SUPPLEMENTARY ONLY: international/US educational source, not Nigerian national policy; retain jurisdiction label and qualified review. Prompt: What is the safest immediate nursing response? |

**Package sources:**
- `OPENRN_RESPIRATORY_ASSESSMENT_2021` — Nursing Skills — Respiratory Assessment; United States; general nursing education; https://www.ncbi.nlm.nih.gov/books/NBK593192/. 

### Clinical case 2: An Unexpected Blood Pressure Reading

**Package:** `content/drafts/foundations-realm/clinical-cases/case-02-blood-pressure-technique.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-02-blood-pressure-technique-decision-01` | mcq | `OPENSTAX_VITAL_SIGNS_2023` | SUPPLEMENTARY ONLY: international/US educational source, not Nigerian national policy; retain jurisdiction label and qualified review. Prompt: What should the nurse do before interpreting the unexpected value, provided the patient is not acutely unwell? |

**Package sources:**
- `OPENSTAX_VITAL_SIGNS_2023` — Fundamentals of Nursing — How to Perform Vital Signs; United States; general nursing education; https://openstax.org/books/fundamentals-nursing/pages/7-2-how-to-perform-vital-signs. 

### Clinical case 3: A Break in Aseptic Practice

**Package:** `content/drafts/foundations-realm/clinical-cases/case-03-contaminated-key-part.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-03-contaminated-key-part-decision-01` | mcq | `NIGERIA_NCDC_IPC_2021` | National IPC source mapped; verify exact clause and manual currency; WHO supplementary only. Prompt: What is the safest response? |

**Package sources:**
- `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control; Nigeria; https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf. 

### Clinical case 4: Waste at the Point of Care

**Package:** `content/drafts/foundations-realm/clinical-cases/case-04-waste-segregation.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-04-waste-segregation-decision-01` | mcq | `NIGERIA_NCDC_IPC_2021` | National IPC source mapped; verify exact clause and manual currency; WHO supplementary only. Prompt: Which response best supports safety? |

**Package sources:**
- `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control; Nigeria; https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf. 

### Clinical case 5: Two Records, One Patient

**Package:** `content/drafts/foundations-realm/clinical-cases/case-05-identity-discrepancy.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-05-identity-discrepancy-decision-01` | mcq | `NIGERIA_PATIENT_SAFETY_POLICY_2024` | BLOCKED: FMoH 2024 policy is listed but exact PDF text/clause has not been inspected; cannot substantiate claim yet. Prompt: What should the nurse do? |

**Package sources:**
- `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy; Nigeria; https://health.gov.ng/hospital-services-policy/. 

### Clinical case 6: The Unlabelled Specimen

**Package:** `content/drafts/foundations-realm/clinical-cases/case-06-specimen-label.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-06-specimen-label-decision-01` | mcq | `WHO_PHLEBOTOMY_2010`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | National laboratory source mapped; restrict to laboratory/specimen scope; local lab procedures still apply. Prompt: What is the safest action? |

**Package sources:**
- `WHO_PHLEBOTOMY_2010` — WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy; International; https://www.ncbi.nlm.nih.gov/books/NBK138665/. 
- `FMOH_NATIONAL_LAB_BIOSAFETY_2026` — National Guideline for Medical Laboratory on Biosafety and Biosecurity; Nigeria; https://www.health.gov.ng/wp-content/uploads/2026/10/National-Guideline-for-Integration-of-Medical-Laboratory-On-Biosafety-and-Biosecurity.pdf. 

### Clinical case 7: A Medication List Discrepancy

**Package:** `content/drafts/foundations-realm/clinical-cases/case-07-medication-transition.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-07-medication-transition-decision-01` | mcq | `WHO_MEDICATION_WITHOUT_HARM_2024` | SUPPLEMENTARY ONLY: international/US educational source, not Nigerian national policy; retain jurisdiction label and qualified review. Prompt: What is the safest next step? |

**Package sources:**
- `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief; International; https://www.who.int/publications/i/item/9789240062764/. 
- `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations; International; https://www.who.int/publications/i/item/medication-safety-in-high-risk-situations. 

### Clinical case 8: The Incomplete Medication Order

**Package:** `content/drafts/foundations-realm/clinical-cases/case-08-incomplete-medication-order.json`  
**Items:** 1

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `case-08-incomplete-medication-order-decision-01` | mcq | `WHO_HIGH_RISK_MED_2019` | SUPPLEMENTARY ONLY: international/US educational source, not Nigerian national policy; retain jurisdiction label and qualified review. Prompt: What should the nurse do? |

**Package sources:**
- `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations; International; https://www.who.int/publications/i/item/medication-safety-in-high-risk-situations. 
- `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria; Nigeria; https://www.nmcn.gov.ng/codec.html. 


## Foundations Guardian boss battle

**Package:** `content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json`  
**Items:** 10

| Item slug | Format | Declared source keys | National-source finding / required action |
|---|---|---|---|
| `boss-recognise-deterioration` | mcq | `OPENRN_NURSING_PROCESS_2024` | SUPPLEMENTARY ONLY: US educational source, not Nigerian national policy; seek a Nigerian source for the assessment/escalation claim or hold/reframe. Prompt: A patient who was previously conversing comfortably now has visibly increased work of breathing and is less alert. A monitor display appears unchanged. What is the safest immediate nursing response? |
| `boss-two-identifier-checks` | multiple_select | `WHO_PHLEBOTOMY_2010` | WHO supplementary phlebotomy reference; add Nigerian IPC manual and laboratory biosafety/QMS sources where the prompt concerns sample workflow. Local lab procedure governs sequence. Prompt: Which actions support safe patient identification before collecting a requested specimen? Select all that apply. |
| `boss-gloves-and-hand-hygiene` | true_false | `WHO_STANDARD_PRECAUTIONS_2022` | WHO international IPC baseline; cross-check against NCDC/FMoH IPC Manual and its currency caveat. Facility-specific implementation remains local. Prompt: Wearing gloves removes the need for hand hygiene before and after patient contact. |
| `boss-standard-precautions-match` | matching | `WHO_STANDARD_PRECAUTIONS_2022` | WHO international IPC baseline; cross-check against NCDC/FMoH IPC Manual and its currency caveat. Facility-specific implementation remains local. Prompt: Match each infection-prevention measure with its primary purpose. |
| `boss-specimen-workflow` | ordering | `WHO_PHLEBOTOMY_2010`, `FMOH_NIGERIA_LAB_QMS_2025` | WHO supplementary phlebotomy reference; add Nigerian IPC manual and laboratory biosafety/QMS sources where the prompt concerns sample workflow. Local lab procedure governs sequence. Prompt: Arrange these high-level safety checks for a requested specimen in a safe sequence. Follow the exact local procedure in practice. |
| `boss-contaminated-field` | mcq | `WHO_STANDARD_PRECAUTIONS_2022` | WHO international IPC baseline; cross-check against NCDC/FMoH IPC Manual and its currency caveat. Facility-specific implementation remains local. Prompt: During an aseptic task, you recognise that a key part has contacted a non-sterile surface. What should you do? |
| `boss-safe-documentation` | multiple_select | `NATIONAL_HEALTH_ACT_2014`, `OPENRN_NURSING_PROCESS_2024`, `NMCN_CODE_CURRENT` | National Health Act supports record confidentiality/integrity, not detailed charting conventions. Prompt: Which documentation practices support safe and professional records? Select all that apply. |
| `boss-monitor-not-the-patient` | mcq | `OPENRN_NURSING_PROCESS_2024` | SUPPLEMENTARY ONLY: US educational source, not Nigerian national policy; seek a Nigerian source for the assessment/escalation claim or hold/reframe. Prompt: A pulse-oximeter reading is fluctuating and the patient looks unwell. Which approach is safest? |
| `boss-assessment-reassessment` | true_false | `OPENRN_NURSING_PROCESS_2024` | SUPPLEMENTARY ONLY: US educational source, not Nigerian national policy; seek a Nigerian source for the assessment/escalation claim or hold/reframe. Prompt: Once an initial nursing assessment has been documented, reassessment is unnecessary unless the patient requests it. |
| `boss-prioritise-safety` | mcq | `OPENRN_NURSING_PROCESS_2024`, `WHO_STANDARD_PRECAUTIONS_2022` | WHO international IPC baseline; cross-check against NCDC/FMoH IPC Manual and its currency caveat. Facility-specific implementation remains local. Prompt: You are interrupted during routine care because another patient develops a new concerning change. What principle should guide your next action? |

**Boss package source inventory:**
- `OPENRN_NURSING_PROCESS_2024` — Nursing Fundamentals, 2nd edition — Chapter 4: Nursing Process; United States; general nursing education reference; https://www.ncbi.nlm.nih.gov/books/NBK610818/. Use general nursing-process principles only; Nigerian scope and institutional policies take precedence.
- `WHO_STANDARD_PRECAUTIONS_2022` — Standard precautions for the prevention and control of infections: aide-memoire; International; https://www.who.int/publications/i/item/WHO-UHL-IHS-IPC-2022.1. International baseline; apply current Nigerian national IPC guidance and facility policy.
- `WHO_PHLEBOTOMY_2010` — WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy; International; https://www.who.int/publications/i/item/9789241599221. Use as general reference; local laboratory and institutional procedures govern.
- `NATIONAL_HEALTH_ACT_2014` — National Health Act 2014; Nigeria; https://gazettes.africa/archive/ng/2014/ng-government-gazette-dated-2014-10-31-no-145.pdf. Do not infer detailed facility charting conventions beyond the Act; follow institutional record-management policy.
- `NMCN_CODE_CURRENT` — Code of Professional Conduct; Nigeria; https://nmcn.gov.ng/codec.html. Reviewer must confirm the currently applicable Council edition and avoid inferring detailed facility charting procedures from the Code.
- `FMOH_NIGERIA_LAB_QMS_2025` — National Guideline for the Implementation of Medical Laboratory Quality Management System; Nigeria; https://health.gov.ng/wp-content/uploads/2026/10/National-Guideline-for-the-Implementation-of-Medical-Laboratory-Quality-Management-System.pdf. The source identifies October 2025 as the publication month; the exact publication day is not stated. This guideline requires facility laboratory procedures but does not prescribe one universal bedside sequence for every specimen. Verify the exact sequence against the receiving facility's current laboratory SOP.

## Cross-catalogue disposition and remediation

### National-source mappings retained
- **IPC Levels 4–6, Case 03 and Case 04, and boss IPC questions:** NCDC/FMoH 2021 IPC Manual is the Nigerian national baseline for chain of infection, Standard Precautions, hand hygiene, PPE, aseptic practice and waste management. WHO 2022 Standard Precautions is supplementary. Because the manual's stated review cycle fell due in 2024, reviewers must verify current status before approval.
- **Specimen Level 8, Case 06 and boss specimen workflow:** use FMoH 2026 laboratory biosafety/biosecurity and FMoH 2025 laboratory QMS as Nigerian national sources within laboratory scope. MLSCN's sample-management guideline (2018, review due 2020) is historical only. WHO 2010 phlebotomy remains supplementary. Laboratory-specific acceptance/rejection and transport workflows must be confirmed with the receiving laboratory; do not generalise them to all bedside procedures.
- **Medication Level 10 and Case 07:** retain NAFDAC 2024 adverse-reaction reporting guidance for suspected ADR reporting. WHO 2019/2024 is supplementary system-risk evidence. Medication-error reporting remains a separate facility incident process.
- **Documentation Level 9:** National Health Act 2014 is the national legal basis for record existence, confidentiality/lawful disclosure and integrity. It does not support exact charting conventions or prove timeliness/attribution requirements by itself. NMCN Code provides professional context subject to edition verification.
- **Professional accountability/consent items:** NMCN Code is the relevant Nigerian professional source; verify current edition and clauses before sign-off.

### Content to hold, narrow or reframe before clinical review
1. **Patient identification:** Level 7 `id-two-identifiers`, related prep/identity-pause items and Case 05 currently cite the FMoH 2024 Patient Safety Policy without an inspected clause. Remove that policy as a claim-supporting citation until its PDF is read. Do not teach a universal two-identifier rule based on that uninspected source. The MLSCN two-identifier rule is expressly for matching laboratory sample and request, and its 2018 guideline review date is overdue; it cannot establish universal bedside identification policy.
2. **Vital signs and escalation:** Levels 1–3, Case 01/02 and boss deterioration/monitor questions rely largely on US educational texts, old UK NICE CG50 or international technical material. FMoH lists National Clinical Guidelines on Oxygen Use and National Strategy for Scale-Up of Medical Oxygen (2023–2027), but these do not automatically support every vital-sign technique or escalation sequence. Keep NICE clearly labelled England/UK; do not present its thresholds/pathways as Nigerian national policy. Do not teach oxygen targets or SpO2 treatment thresholds until exact current Nigerian source clauses and patient-specific scope are mapped.
3. **Medication orders and calculations:** Levels 10–12, Cases 07–08 and related boss/general safety claims have no verified Nigerian bedside medication-order, high-alert list, infusion, rounding or RN administration SOP in the current source set. Keep generic stop-and-clarify principles only where directly supported by professional safety evidence; remove or hold any claimed exact local workflow. Dosage arithmetic is mathematical training only, not a safe prescription or administration instruction. One qualified independent medication-calculation reviewer with specialist competence remains mandatory.
4. **Documentation:** retain only claims directly supported by the National Health Act/NMCN. Hold detailed charting conventions, correction sequence and attribution/timing specifics unless exact Nigerian or facility policy supports them.
5. **Specimen acceptance/rejection:** FMoH 2025 lab QMS and FMoH 2026 lab biosafety are stronger Nigerian references than WHO alone. The MLSCN 2018 guide itself requires laboratories to establish written sample-management policies and has an overdue review date; use only as historical background pending current confirmation.
6. **Image identification:** no image-identification item exists in the 12 levels. Do not fabricate one; image content needs a licensed asset and separate image-specific review.

**Important:** this report audits the declared source mapping and prompt scope. It does not validate private answer keys, distractors, numerical tolerances, case findings, boss scoring, or clinical correctness. Unsupported items are held for revision/review, not silently treated as passed.


## Post-audit draft corrections — 2026-12-12

The following source and wording corrections were committed after inspecting the full package JSON:

| Package | Change made | What remains blocked |
|---|---|---|
| Patient Identification and Preparation (Level 7) | Removed the uninspected FMoH 2024 Patient Safety Policy from the question-level references. Rewrote the lesson's identifier wording to defer to current facility-approved policy and explicitly state that no universal national identifier count is asserted. | The operational bedside identifier set and discrepancy workflow still lack a directly inspected Nigerian primary source. Related questions remain draft and require clinical reviewer decision; do not treat NMCN professional context as a procedural identifier standard. |
| Documentation and Patient Comfort (Level 9) | Removed the uninspected FMoH 2024 policy from question references. Narrowed the lesson to the National Health Act's record existence, confidentiality/lawful access and integrity scope; detailed timing, attribution, charting and correction conventions now explicitly defer to current facility policy. | Reviewers must verify NMCN clauses and determine whether each item overstates statutory/professional support. Detailed charting and escalation workflows remain facility-dependent. |
| Specimen Collection Fundamentals (Level 8) | Removed the uninspected FMoH 2024 policy from question references. Added the FMoH 2025 National Laboratory Quality Management System guideline as a Nigerian laboratory source, and expanded the specimen lesson to distinguish lab identifiers from universal bedside identification. | FMoH 2025 PDF text was not directly inspected in this audit; exact clauses/pages are required before approval. The MLSCN sample-management guide is historical (review date March 2020), not current policy. |
| Case 05 — Two Records, One Patient | Removed the uninspected FMoH 2024 citation as direct support and replaced it with NMCN professional context plus an explicit evidence-gap rationale. | The scored identity-discrepancy decision remains blocked pending a directly applicable Nigerian primary source or current facility policy. |
| Foundations Guardian boss battle | Added FMoH 2025 laboratory QMS as a Nigerian source for specimen workflow/two-sample-request matching context, and FMoH 2026 laboratory biosafety as a national source for the specimen workflow. | FMoH 2025 PDF exact clauses still need retrieval; no general bedside identifier rule is inferred. |

These edits narrow claims and source mapping; they do not change private answer keys or scoring. Any altered public prompt/rationale must be reconciled with the protected private overlay before any future import.

## Evidence source register — inspected or officially listed

1. FMoH Hospital Services Policy catalogue: lists the 2024 Patient Safety and Care Quality Policy, National Clinical Guidelines on Oxygen Use, National Strategy for Scale-Up of Medical Oxygen (2023–2027), and the 2025/2026 laboratory guidelines. The Patient Safety and Oxygen documents open a Google Drive viewer and were not clause-inspected in this review. URL: https://health.gov.ng/hospital-services-policy/
2. NCDC Guidelines & Protocols catalogue: currently lists the Nigerian IPC Manual and newer 2026 disease-specific guidance, including the second edition of Lassa fever case-management guidance. A disease-specific guideline does not replace the general IPC manual. URL: https://ncdc.gov.ng/diseases/guidelines
3. NCDC/FMoH IPC Manual: the foreword distinguishes mandatory generic/prescriptive national elements from facility-specific policies that must be adapted to each facility's services. Exact source text: https://ncdc.gov.ng/themes/common/docs/protocols/296_1649340294.pdf
4. MLSCN Guideline on Sample Management: effective March 2018, review date March 2020; it directs medical laboratories to maintain written sample-management policies and includes matching two personal identifiers between sample and request. It is overdue for review and is historical context only until MLSCN confirms current status. URL: https://admin.mlscn.gov.ng/storage/resources/seeded/mlscn-guideline-on-sample-management.pdf
5. FMoH National Guideline for Implementation of Medical Laboratory Quality Management System: officially listed as First Edition, October 2025. The PDF was not text-accessible during this audit; use as a source lead, not verified clause-level support. URL: https://health.gov.ng/wp-content/uploads/2026/07/National-Guideline-for-the-implementation-of-medical-laboratory-quality-management-system.pdf
6. FMoH National Guideline for Medical Laboratory on Biosafety and Biosecurity: First Edition, March 2026. National laboratory scope only. URL: https://health.gov.ng/wp-content/uploads/2026/10/National-Guideline-for-Integration-of-Medical-Laboratory-On-Biosafety-and-Biosecurity.pdf
7. Nigeria Essential Medicines List for Adults, 8th Edition 2024: supports national medicines selection/rational-use context, not bedside administration, prescription verification or nurse calculation policy. URL: https://www.health.gov.ng/wp-content/uploads/2025/08/Final-NEML-Adult-8th-Edition.pdf


## 2026-12-13 — Repository reconciliation after reviewer-workflow verification

This addendum supersedes stale package-reference statements in earlier rows where the current package JSON has since been corrected. For review, the exact current JSON package and its commit/version/hash control; static handover copies must be reconciled before sign-off.

### Verified package-state corrections

- **Level 7 — Patient Identification and Preparation:** current package JSON now cites only the NMCN Code. The previously listed FMoH 2024 Patient Safety Policy citation has been removed from the package. The NMCN Code supports professional accountability, consent, confidentiality and patient rights; it is not an operational patient-identifier standard. The lesson explicitly defers the identifier set and discrepancy process to current facility policy. Do not infer a universal national two-identifier count from this package.
- **Level 8 — Specimen Collection Fundamentals:** current package JSON includes WHO phlebotomy (supplementary), the Nigerian IPC manual, FMoH 2026 laboratory biosafety/biosecurity and FMoH October 2025 laboratory QMS. The FMoH QMS guideline was directly inspected: Chapter 6 §6.2 (printed p. 32) requires documented laboratory procedures for request forms, collection/handling, transport, storage and acceptance/rejection; Chapters 7–9 (printed pp. 33–35) cover document/record control, information management and non-conforming events. This is laboratory governance evidence, not a universal bedside collection/dispatch sequence. Current receiving-laboratory SOP remains required for exact identifiers, labels, specimen-specific handling and rejection criteria.
- **Foundations Guardian:** removed a duplicate FMoH National Laboratory QMS reference entry. The remaining canonical entry uses the FMoH catalogue URL and the directly inspected page/section scope above. The boss specimen workflow still defers exact order to local laboratory procedure.
- **Level 9 — Documentation and Patient Comfort:** current package JSON cites the NMCN Code and National Health Act 2014. The old FMoH 2024 Patient Safety Policy citation was removed. National Health Act sections 25–29 support health-record creation, confidentiality/lawful access and record integrity; they do not specify detailed charting timing, attribution, late-entry format or correction sequence. These remain facility-policy dependent.

### Evidence gaps that remain open

1. **FMoH Patient Safety and Care Quality Policy 2024:** the official Ministry catalogue lists the policy, but its download redirects to a Google Drive viewer that did not expose readable policy text in this audit. No exact clause is claimed. Patient-identification and detailed documentation claims must not rely on it until the primary document is inspected.
2. **NMCN Code edition:** the current official Council Code page is accessible and contains professional-accountability, consent, confidentiality and patient-rights text, but the page does not state a clear publication/revision date. Record the current official URL and accessed date; do not invent an edition date.
3. **Nigerian IPC Manual (September 2021):** the NCDC guidelines catalogue still lists the manual. The manual itself states a three-year review interval, which fell due around September 2024. Current listing does not prove formal revalidation; obtain confirmation from NCDC/FMoH or an authorised facility IPC lead before publication.
4. **ABUTH facility SOPs:** the owner request to CMAC with CMD copied was sent 12 December 2026 (Gmail thread 1a26b6910addecb3). A live thread check on 13 December shows only the sent request and no reply. Do not substitute generic references for ABUTH's current approved SOPs.
5. **Patient identification:** Case 05 remains evidence-blocked for a Nigeria-specific operational identifier/discrepancy rule. Level 7 is deliberately narrowed to facility-approved identifiers and pause/clarify principles; a qualified reviewer must confirm the wording and relevant facility process. WHO patient-safety material may be supplementary but is not Nigerian national policy.
6. **Private answer keys:** production inventory remains zero private answer-key rows. AI-proposed candidate overlays were previously prepared outside Git but are not present in the repository branch and were not available in this repository inspection. They are not approved keys. Do not import or submit review until the exact overlay bundle is recovered, reconciled with current package slugs/options, validated, and independently checked.
7. **Medication reviewers and local policy:** the medication packages require two distinct qualified reviewers. Current reviewer accounts are role-bearing only; identities, active registration, competence, independence and consent remain unverified. Current Nigerian/facility medication-order, high-alert, infusion and rounding procedures are not in the source set.
8. **Dosage calculation inventory:** the current Dosage Calculation Foundations package contains 15 required questions, including 10 fictional simulation-only calculation exercises and five conceptual/safety questions. Any older inventory row that says there are zero calculation questions is superseded by the current package JSON; arithmetic correctness and clinical safety still require two independent medication-calculation reviewers.

**Status:** evidence reconciliation only. No human clinical decision, private-key approval, production import, migration or publication is recorded. All Foundations packages remain draft/not submitted/not published.
