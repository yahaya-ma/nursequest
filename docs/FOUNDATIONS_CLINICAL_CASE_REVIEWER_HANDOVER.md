# Foundations Realm — Clinical Case Reviewer Handover (8 cases)

**Status:** preparation only; all cases remain fictional/composite drafts, not clinically approved, not submitted and not published. **Jurisdiction:** Nigeria. **Source branch:** `feat/foundations-boss-battle-package`.

## Reviewer instructions

This handover reproduces the actual case brief and decision-point prompt/options. Review each finding, rationale, reference passage and protected answer key independently. Verify current Nigerian scope and facility SOPs. A URL or reference key alone is not proof that the exact claim is supported. Reviewers must not be the content author. Cases 07 and 08 require one qualified independent reviewer with medication-safety competence. No answer keys are included in this public document.

## A Change in Breathing Pattern

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-01-respiratory-change.json`
- **Required reviewers:** 1
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `OPENRN_RESPIRATORY_ASSESSMENT_2021` — Nursing Skills — Respiratory Assessment (2021)

**Case summary:** A fictional adult inpatient reports worsening breathlessness. A nurse observes new increased work of breathing and a change in alertness while a displayed monitor value appears similar to an earlier observation.

**Patient context:** Fictional adult inpatient in a general ward; no real patient, facility or date is represented.

**Presenting concern:** Worsening breathlessness with new observable signs of deterioration.

**History:** The patient reports that breathing feels more difficult than earlier.; The patient has a documented baseline observation plan.

**Assessment findings:** Respiratory effort: New visible accessory muscle use; Alertness: Less alert than during the earlier interaction; Monitor display: A displayed value appears similar to an earlier reading; signal quality has not yet been confirmed

**Safety note:** Educational simulation only. Follow current facility escalation policy; no numeric thresholds or treatment instructions are provided.

### Decision: `case-01-respiratory-change-decision-01` (mcq)

**Prompt:** What is the safest immediate nursing response?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Assess the patient promptly and activate the local escalation pathway; do not rely on the monitor alone"
    },
    {
      "id": "b",
      "text": "Wait for the next scheduled observation round"
    },
    {
      "id": "c",
      "text": "Assume the similar monitor value proves the patient is stable"
    },
    {
      "id": "d",
      "text": "Leave the patient alone while searching for a reference"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `OPENRN_RESPIRATORY_ASSESSMENT_2021`

**Rationale to verify:** New work of breathing and altered alertness can indicate deterioration. Prompt assessment and escalation take priority; checking monitor signal quality must not delay care.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** Verify current Nigerian/facility escalation pathway. Open RN is US educational material. Preserve the no-threshold design unless local primary authority and reviewer justify change.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## An Unexpected Blood Pressure Reading

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-02-blood-pressure-technique.json`
- **Required reviewers:** 1
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `OPENSTAX_VITAL_SIGNS_2023` — Fundamentals of Nursing — How to Perform Vital Signs (2023)

**Case summary:** A fictional adult patient has a blood pressure measurement taken with an undersized cuff while the arm is unsupported and the patient is talking. The reading differs from previous measurements.

**Patient context:** Fictional adult outpatient assessment; no real patient or facility is represented.

**Presenting concern:** An unexpected blood pressure result obtained with potentially incorrect technique.

**History:** The patient says the measurement was uncomfortable.; The previous measurement was taken under different conditions.

**Assessment findings:** Cuff: Appears too small for the measured arm circumference; Arm position: Unsupported and below heart level; Measurement conditions: Patient was talking

**Safety note:** Educational simulation only. Does not teach thresholds, diagnosis or treatment.

### Decision: `case-02-blood-pressure-technique-decision-01` (mcq)

**Prompt:** What should the nurse do before interpreting the unexpected value, provided the patient is not acutely unwell?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Repeat using an appropriate cuff and correct positioning in accordance with local policy"
    },
    {
      "id": "b",
      "text": "Record the value as definitive without checking technique"
    },
    {
      "id": "c",
      "text": "Use the same undersized cuff on the other arm"
    },
    {
      "id": "d",
      "text": "Ignore the result because the patient was talking"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`

**Rationale to verify:** Cuff size, arm support and positioning can affect measurement accuracy. If safe, correct technique and repeat according to policy; do not delay escalation if the patient appears acutely unwell.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** Verify cuff selection, positioning, contraindications/arm restrictions, and when repeating is appropriate against current device instructions and facility SOP. Never delay escalation in an unwell patient.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## A Break in Aseptic Practice

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-03-contaminated-key-part.json`
- **Required reviewers:** 1
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09)

**Case summary:** During a fictional supervised care activity, a learner notices that a key part of equipment may have contacted a non-sterile surface before use.

**Patient context:** Fictional adult care scenario in a clinical skills environment.

**Presenting concern:** Possible contamination of a key part before patient contact.

**History:** The learner is working under a qualified supervisor.; The equipment has not yet been used on the patient.

**Assessment findings:** Equipment: Potential contact between a key part and a non-sterile surface; Patient contact: Not yet occurred

**Safety note:** Educational simulation only; not an aseptic procedure checklist.

### Decision: `case-03-contaminated-key-part-decision-01` (mcq)

**Prompt:** What is the safest response?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Stop and replace or reprocess the item according to policy before proceeding"
    },
    {
      "id": "b",
      "text": "Continue because the contact was brief"
    },
    {
      "id": "c",
      "text": "Wipe the key part with any available cloth"
    },
    {
      "id": "d",
      "text": "Hide the incident to avoid delaying the activity"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`

**Rationale to verify:** Suspected contamination requires stopping and replacing or reprocessing equipment according to the approved policy. Do not improvise a decontamination method.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** Confirm current status of the 2021 Nigerian IPC manual and the facility-approved replacement/reprocessing pathway. Do not imply unsupervised reprocessing.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## Waste at the Point of Care

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-04-waste-segregation.json`
- **Required reviewers:** 1
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09)

**Case summary:** A fictional ward team notices that used sharps and general waste have been placed together in an incorrectly selected container.

**Patient context:** Fictional adult inpatient ward scenario.

**Presenting concern:** Unsafe healthcare waste segregation and potential sharps injury.

**History:** The container is located near the point of care.; The facility has a labelled waste segregation policy.

**Assessment findings:** Waste: A used sharp is present in a container not designated for sharps; Container: Not confirmed as puncture-resistant sharps container

**Safety note:** Educational simulation only. Local waste streams and response pathways must be followed.

### Decision: `case-04-waste-segregation-decision-01` (mcq)

**Prompt:** Which response best supports safety?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Stop unsafe disposal, avoid handling the sharp directly and follow the facility exposure/waste escalation procedure"
    },
    {
      "id": "b",
      "text": "Reach into the container and retrieve the sharp by hand"
    },
    {
      "id": "c",
      "text": "Compress the waste to make more room"
    },
    {
      "id": "d",
      "text": "Move the container without informing anyone"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`

**Rationale to verify:** Sharps should be segregated at the point of generation into approved puncture-resistant containers. Never retrieve a sharp by hand; follow facility response procedures.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** Confirm local waste stream/container coding and exposure response. Avoid universal colour claims.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## Two Records, One Patient

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-05-identity-discrepancy.json`
- **Required reviewers:** 1
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy (2024)

**Case summary:** A fictional patient gives a different identifier from the one shown on the wristband and specimen request before a planned collection.

**Patient context:** Fictional adult outpatient; no real identifiers are used.

**Presenting concern:** Conflicting patient identity information before a specimen collection.

**History:** The patient is alert and able to communicate.; The request and wristband do not match.

**Assessment findings:** Patient statement: Identifier differs from the request; Wristband: Does not match the specimen request

**Safety note:** Educational simulation only; apply local approved identifiers and policy.

### Decision: `case-05-identity-discrepancy-decision-01` (mcq)

**Prompt:** What should the nurse do?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Stop and resolve identity using the approved facility process before collection"
    },
    {
      "id": "b",
      "text": "Choose the identifier that appears most familiar"
    },
    {
      "id": "c",
      "text": "Use the bed or room number"
    },
    {
      "id": "d",
      "text": "Collect now and correct the labels later"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `NIGERIA_PATIENT_SAFETY_POLICY_2024`

**Rationale to verify:** A mismatch requires a pause and resolution through the approved identity process. Never guess or collect under conflicting identity information.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** FMoH 2024 Patient Safety Policy PDF is listed by the ministry but its text was not accessible for clause inspection. Obtain the PDF and local approved-identifier SOP; do not infer a national two-identifier rule.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## The Unlabelled Specimen

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-06-specimen-label.json`
- **Required reviewers:** 1
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `WHO_PHLEBOTOMY_2010` — WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy (2010); `FMOH_NATIONAL_LAB_BIOSAFETY_2026` — National Guideline for Medical Laboratory on Biosafety and Biosecurity (2026-03)

**Case summary:** A fictional specimen container reaches the nurse's tray without a label. The team believes it probably belongs to the patient just seen.

**Patient context:** Fictional general clinical setting; no patient or facility details are real.

**Presenting concern:** Unlabelled specimen with uncertain identity.

**History:** More than one patient has had specimens collected during the shift.; The receiving laboratory requires specific identifiers.

**Assessment findings:** Specimen: No patient label is present; Collection sequence: More than one patient was attended

**Safety note:** Educational simulation only; local laboratory labelling and rejection rules apply.

### Decision: `case-06-specimen-label-decision-01` (mcq)

**Prompt:** What is the safest action?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Do not guess or label from memory; follow laboratory rejection and recollection policy"
    },
    {
      "id": "b",
      "text": "Write the most likely patient's name on the container"
    },
    {
      "id": "c",
      "text": "Send the specimen and explain later"
    },
    {
      "id": "d",
      "text": "Ask another staff member to guess its identity"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `WHO_PHLEBOTOMY_2010`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026`

**Rationale to verify:** Specimen identity cannot be reconstructed by guesswork. Follow laboratory policy for rejection and recollection, preserving patient safety and traceability.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** WHO 2010 phlebotomy is older. Use current 2026 FMoH lab biosafety guidance and receiving-laboratory SOP for label, transport, rejection and recollection.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## A Medication List Discrepancy

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-07-medication-transition.json`
- **Required reviewers:** 2
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief (2024-03-07); `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations (2019-06-05)

**Case summary:** A fictional patient arrives for admission with a home medication list that differs from the medicines listed in the transfer note. The patient is unsure which list is current.

**Patient context:** Fictional adult admission; no real medicine names, doses or patient identifiers are used.

**Presenting concern:** Medication discrepancy during transition of care.

**History:** The patient has brought an older medication list.; The transfer note contains a different list.

**Assessment findings:** Home list: Older list; current use not confirmed; Transfer note: Contains different medication entries; Patient report: Uncertain which entries are current

**Safety note:** Educational simulation only. No prescribing, dosing or administration advice.

### Decision: `case-07-medication-transition-decision-01` (mcq)

**Prompt:** What is the safest next step?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Reconcile information from appropriate sources and clarify discrepancies with the authorised clinical team before acting"
    },
    {
      "id": "b",
      "text": "Select the newer-looking list without checking"
    },
    {
      "id": "c",
      "text": "Combine both lists and assume all entries remain active"
    },
    {
      "id": "d",
      "text": "Ask the patient to choose one list without support"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`

**Rationale to verify:** Transitions of care are a known medication-risk point. Compare sources, clarify discrepancies with the authorised team and document the reconciled plan.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** WHO 2024 is systems-level, not a local reconciliation procedure. Obtain current admission/transfer medication-reconciliation SOP and define RN vs prescriber/pharmacist duties. One qualified independent reviewer with medication-safety competence is required; the case remains draft until review and separate authorized publication.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## The Incomplete Medication Order

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-08-incomplete-medication-order.json`
- **Required reviewers:** 2
- **Declared status:** draft / not_published / not_submitted
- **Sources:** `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations (2019-06-05); `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (Current web edition; date to verify)

**Case summary:** A fictional medication order contains an unclear instruction and a missing required detail. The scheduled administration time is approaching.

**Patient context:** Fictional adult inpatient; no medicine, dose or identifying detail is included.

**Presenting concern:** Incomplete or ambiguous medication order.

**History:** The nurse is authorised to administer medicines within scope and local policy.; The order has not been clarified.

**Assessment findings:** Order: A required detail is missing and wording is ambiguous; Timing: Scheduled time is approaching

**Safety note:** Educational simulation only. No medication dose, route, frequency or treatment direction is provided.

### Decision: `case-08-incomplete-medication-order-decision-01` (mcq)

**Prompt:** What should the nurse do?

**Options / response material:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Pause and obtain clarification from the authorised prescriber or appropriate professional before proceeding"
    },
    {
      "id": "b",
      "text": "Infer the missing detail from a previous patient's chart"
    },
    {
      "id": "c",
      "text": "Administer and document the uncertainty later"
    },
    {
      "id": "d",
      "text": "Ask a colleague to guess the intended instruction"
    }
  ],
  "left_items": [],
  "right_options": [],
  "items": []
}
```

**Declared references:** `WHO_HIGH_RISK_MED_2019`

**Rationale to verify:** An unclear or incomplete order must be clarified before proceeding. Time pressure does not justify guessing or independently altering an order.

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires one qualified independent reviewer; no real doses or administration instructions are included.

**Case-specific evidence issue:** WHO 2019 is a risk framework, not a Nigerian order-validity protocol. Obtain current NMCN scope source and facility medication-order SOP; specify which fields are mandatory. One qualified independent reviewer with medication-safety competence is required; the case remains draft until review and separate authorized publication.

**Finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Reviewer comments:** record in protected workflow.

---

## Cross-case release blockers

1. Inspect the official FMoH 2024 Patient Safety Policy PDF for exact patient-identity/documentation clauses; the ministry page lists it but the Drive viewer did not expose text to this audit.
2. Supply current facility SOPs for escalation, BP measurement, aseptic equipment replacement, waste streams/exposure, specimen acceptance/transport/recollection, medication reconciliation and order clarification.
3. Confirm current national status of the 2021 IPC manual and current NMCN Code edition.
4. Verify NAFDAC 2024 ADR guideline alongside the 2025 Med Safety App directive and 2026 improved app announcement; distinguish ADR reports from medication-error incident reports.
5. One qualified independent reviewer must review both medication cases and their protected answer keys.

**No publication is authorised by this document.** Record reviewer identity, qualification, source/SOP versions, decision, findings, corrections and timestamp in the protected review workflow.

## National-source-first case audit — 2026-12-12

The complete case-by-case evidence mapping is in `docs/FOUNDATIONS_NATIONAL_SOURCE_QUESTION_AUDIT.md`.

- Case 01 respiratory change: currently relies on US educational respiratory assessment material. This is supplementary; obtain exact Nigerian national oxygen/clinical guidance for any oxygen or escalation claim. No numeric threshold is inferred.
- Case 02 unexpected BP: currently relies on US educational BP technique material. Supplementary only; confirm technique against appropriate Nigerian clinical guidance/device instructions and local policy.
- Cases 03 and 04: NCDC/FMoH 2021 IPC Manual is the Nigerian national IPC source for aseptic practice and healthcare waste, subject to confirmation of current status and exact clauses. FMoH 2026 laboratory biosafety guidance applies to laboratory waste, not all ward waste streams.
- Case 05 identity discrepancy: the uninspected FMoH 2024 Patient Safety Policy citation has been removed as direct support. NMCN professional context is retained, but does not establish the precise identifier set or operational discrepancy workflow. This decision remains blocked.
- Case 06 unlabelled specimen: FMoH 2025 laboratory QMS and 2026 laboratory biosafety are the Nigerian national source leads; exact 2025 QMS clauses remain uninspected. WHO 2010 phlebotomy is supplementary.
- Cases 07 and 08 medication transition/incomplete order: WHO medication-safety resources provide international system-risk context only. No Nigerian bedside order/administration policy is verified in the current source set. Keep any exact workflow claims blocked; one qualified reviewer remains required.

No case is approved. Case 05 has an explicit revised evidence-gap rationale. The remaining cases require reviewers to check each case finding, decision option, rationale and protected key against exact source passages and applicable scope.
