# Foundations Realm — Clinical Case Reviewer Handover (8 cases)

**Status:** reviewer preparation only. All cases remain fictional/composite draft material. No clinical approval, submission or publication is recorded. **Jurisdiction:** Nigeria. **Source branch:** `feat/foundations-boss-battle-package`.

## Mandatory review approach

Review the complete case brief, patient context, history, findings, decision prompt, every option/distractor, rationale/explanation, declared references and protected answer key. Confirm the scenario is realistic without encouraging unsafe actions. Confirm the correct response is within RN scope and consistent with current Nigerian policy and the actual receiving facility's SOP. Verify the source passage itself; a citation key or URL is not evidence that the exact claim is supported. Record every finding against the case/decision slug in the protected review workflow. Do not place answer keys in this public handover.

Medication-related cases 07 and 08 require **two distinct qualified reviewers** with relevant medication-safety competence. If either reviewer identifies dosing, high-alert or other high-risk implications, escalate accordingly. No case is approved by this document.

## Case-by-case review

### A Change in Breathing Pattern

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-01-respiratory-change.json`
- **Region:** `vital-signs-patient-assessment`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Case summary:** A fictional adult inpatient reports worsening breathlessness. A nurse observes new increased work of breathing and a change in alertness while a displayed monitor value appears similar to an earlier observation.
- **Patient context:** Fictional adult inpatient in a general ward; no real patient, facility or date is represented.
- **Presenting concern:** Worsening breathlessness with new observable signs of deterioration.
- **History:** The patient reports that breathing feels more difficult than earlier. / The patient has a documented baseline observation plan.
- **Findings:** Respiratory effort: New visible accessory muscle use; Alertness: Less alert than during the earlier interaction; Monitor display: A displayed value appears similar to an earlier reading; signal quality has not yet been confirmed
- **Safety note:** Educational simulation only. Follow current facility escalation policy; no numeric thresholds or treatment instructions are provided.
- **Declared sources:** `OPENRN_RESPIRATORY_ASSESSMENT_2021` — Nursing Skills — Respiratory Assessment (2021)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-01-respiratory-change-decision-01` | mcq | What is the safest immediate nursing response? | `OPENRN_RESPIRATORY_ASSESSMENT_2021` | New work of breathing and altered alertness can indicate deterioration. Prompt assessment and escalation take priority; checking monitor signal quality must not delay care. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- Open RN is a US educational source. Confirm local escalation language against current Nigerian/facility deterioration policy. The case appropriately avoids numeric thresholds; preserve that unless a current local source and reviewer justify a change.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### An Unexpected Blood Pressure Reading

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-02-blood-pressure-technique.json`
- **Region:** `vital-signs-patient-assessment`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Case summary:** A fictional adult patient has a blood pressure measurement taken with an undersized cuff while the arm is unsupported and the patient is talking. The reading differs from previous measurements.
- **Patient context:** Fictional adult outpatient assessment; no real patient or facility is represented.
- **Presenting concern:** An unexpected blood pressure result obtained with potentially incorrect technique.
- **History:** The patient says the measurement was uncomfortable. / The previous measurement was taken under different conditions.
- **Findings:** Cuff: Appears too small for the measured arm circumference; Arm position: Unsupported and below heart level; Measurement conditions: Patient was talking
- **Safety note:** Educational simulation only. Does not teach thresholds, diagnosis or treatment.
- **Declared sources:** `OPENSTAX_VITAL_SIGNS_2023` — Fundamentals of Nursing — How to Perform Vital Signs (2023)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-02-blood-pressure-technique-decision-01` | mcq | What should the nurse do before interpreting the unexpected value, provided the patient is not acutely unwell? | `OPENSTAX_VITAL_SIGNS_2023` | Cuff size, arm support and positioning can affect measurement accuracy. If safe, correct technique and repeat according to policy; do not delay escalation if the patient appears acutely unwell. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- OpenStax is a US educational source. Verify cuff selection, patient preparation, contraindications (including arm restrictions) and repeat-measurement procedure against current device instructions and local policy. Avoid teaching an automatic repeat when the patient is unwell.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### A Break in Aseptic Practice

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-03-contaminated-key-part.json`
- **Region:** `infection-prevention-control`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Case summary:** During a fictional supervised care activity, a learner notices that a key part of equipment may have contacted a non-sterile surface before use.
- **Patient context:** Fictional adult care scenario in a clinical skills environment.
- **Presenting concern:** Possible contamination of a key part before patient contact.
- **History:** The learner is working under a qualified supervisor. / The equipment has not yet been used on the patient.
- **Findings:** Equipment: Potential contact between a key part and a non-sterile surface; Patient contact: Not yet occurred
- **Safety note:** Educational simulation only; not an aseptic procedure checklist.
- **Declared sources:** `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-03-contaminated-key-part-decision-01` | mcq | What is the safest response? | `NIGERIA_NCDC_IPC_2021` | Suspected contamination requires stopping and replacing or reprocessing equipment according to the approved policy. Do not improvise a decontamination method. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- The Nigerian IPC manual is 2021. Confirm its current status and the facility-approved replacement/reprocessing process; do not imply learners can independently reprocess equipment.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### Waste at the Point of Care

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-04-waste-segregation.json`
- **Region:** `infection-prevention-control`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Case summary:** A fictional ward team notices that used sharps and general waste have been placed together in an incorrectly selected container.
- **Patient context:** Fictional adult inpatient ward scenario.
- **Presenting concern:** Unsafe healthcare waste segregation and potential sharps injury.
- **History:** The container is located near the point of care. / The facility has a labelled waste segregation policy.
- **Findings:** Waste: A used sharp is present in a container not designated for sharps; Container: Not confirmed as puncture-resistant sharps container
- **Safety note:** Educational simulation only. Local waste streams and response pathways must be followed.
- **Declared sources:** `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-04-waste-segregation-decision-01` | mcq | Which response best supports safety? | `NIGERIA_NCDC_IPC_2021` | Sharps should be segregated at the point of generation into approved puncture-resistant containers. Never retrieve a sharp by hand; follow facility response procedures. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- Verify local waste stream/container colour coding and sharps/exposure response. The question avoids naming a universal colour; preserve this caution.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### Two Records, One Patient

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-05-identity-discrepancy.json`
- **Region:** `basic-nursing-procedures`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Case summary:** A fictional patient gives a different identifier from the one shown on the wristband and specimen request before a planned collection.
- **Patient context:** Fictional adult outpatient; no real identifiers are used.
- **Presenting concern:** Conflicting patient identity information before a specimen collection.
- **History:** The patient is alert and able to communicate. / The request and wristband do not match.
- **Findings:** Patient statement: Identifier differs from the request; Wristband: Does not match the specimen request
- **Safety note:** Educational simulation only; apply local approved identifiers and policy.
- **Declared sources:** `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy (2024)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-05-identity-discrepancy-decision-01` | mcq | What should the nurse do? | `NIGERIA_PATIENT_SAFETY_POLICY_2024` | A mismatch requires a pause and resolution through the approved identity process. Never guess or collect under conflicting identity information. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- The FMoH 2024 Patient Safety Policy is listed by the ministry but its linked PDF has not been inspected for exact identifier clauses. Obtain the PDF and local approved-identifier SOP before approval. Do not assume a national two-identifier rule without direct evidence.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### The Unlabelled Specimen

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-06-specimen-label.json`
- **Region:** `basic-nursing-procedures`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Case summary:** A fictional specimen container reaches the nurse's tray without a label. The team believes it probably belongs to the patient just seen.
- **Patient context:** Fictional general clinical setting; no patient or facility details are real.
- **Presenting concern:** Unlabelled specimen with uncertain identity.
- **History:** More than one patient has had specimens collected during the shift. / The receiving laboratory requires specific identifiers.
- **Findings:** Specimen: No patient label is present; Collection sequence: More than one patient was attended
- **Safety note:** Educational simulation only; local laboratory labelling and rejection rules apply.
- **Declared sources:** `WHO_PHLEBOTOMY_2010` — WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy (2010); `FMOH_NATIONAL_LAB_BIOSAFETY_2026` — National Guideline for Medical Laboratory on Biosafety and Biosecurity (2026-03)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-06-specimen-label-decision-01` | mcq | What is the safest action? | `WHO_PHLEBOTOMY_2010`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026` | Specimen identity cannot be reconstructed by guesswork. Follow laboratory policy for rejection and recollection, preserving patient safety and traceability. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- WHO phlebotomy guidance is from 2010; supplement with the 2026 FMoH laboratory biosafety guideline and current receiving-lab SOP. Verify specimen rejection/recollection rules and label/transport requirements locally.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### A Medication List Discrepancy

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-07-medication-transition.json`
- **Region:** `medication-safety-fundamentals`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **Case summary:** A fictional patient arrives for admission with a home medication list that differs from the medicines listed in the transfer note. The patient is unsure which list is current.
- **Patient context:** Fictional adult admission; no real medicine names, doses or patient identifiers are used.
- **Presenting concern:** Medication discrepancy during transition of care.
- **History:** The patient has brought an older medication list. / The transfer note contains a different list.
- **Findings:** Home list: Older list; current use not confirmed; Transfer note: Contains different medication entries; Patient report: Uncertain which entries are current
- **Safety note:** Educational simulation only. No prescribing, dosing or administration advice.
- **Declared sources:** `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief (2024-03-07); `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations (2019-06-05)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-07-medication-transition-decision-01` | mcq | What is the safest next step? | `WHO_MEDICATION_WITHOUT_HARM_2024` | Transitions of care are a known medication-risk point. Compare sources, clarify discrepancies with the authorised team and document the reconciled plan. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- WHO 2024 is systems-level, not a detailed Nigerian reconciliation procedure. Supply local admission/transfer medication-reconciliation SOP and define RN role vs prescriber/pharmacist responsibility. Two reviewers required.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

### The Incomplete Medication Order

- **Package:** `content/drafts/foundations-realm/clinical-cases/case-08-incomplete-medication-order.json`
- **Region:** `medication-safety-fundamentals`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **Case summary:** A fictional medication order contains an unclear instruction and a missing required detail. The scheduled administration time is approaching.
- **Patient context:** Fictional adult inpatient; no medicine, dose or identifying detail is included.
- **Presenting concern:** Incomplete or ambiguous medication order.
- **History:** The nurse is authorised to administer medicines within scope and local policy. / The order has not been clarified.
- **Findings:** Order: A required detail is missing and wording is ambiguous; Timing: Scheduled time is approaching
- **Safety note:** Educational simulation only. No medication dose, route, frequency or treatment direction is provided.
- **Declared sources:** `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations (2019-06-05); `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (Current web edition; date to verify)

| Decision slug | Format | Exact prompt | Declared references | Rationale to verify |
|---|---|---|---|---|
| `case-08-incomplete-medication-order-decision-01` | mcq | What should the nurse do? | `WHO_HIGH_RISK_MED_2019` | An unclear or incomplete order must be clarified before proceeding. Time pressure does not justify guessing or independently altering an order. |

**Reviewer checks**

- [ ] Confirm the scenario is fictional/composite and contains no patient-identifying details.
- [ ] Verify every clinical statement, decision point, option, private answer key and rationale against current jurisdiction-appropriate sources.
- [ ] Confirm the action is within nursing scope and follows facility escalation policy.
- [ ] Check that the case brief remains context only and each decision point is stored as a separate required question item.
- [ ] Medication-related case requires two distinct qualified reviewers; no real doses or administration instructions are included.

**Case-specific issues to resolve**

- WHO 2019 is a risk framework, not a Nigerian order-validity rule. NMCN source metadata has no publication date. Supply current NMCN scope guidance and facility medication-order policy; define exactly which missing fields make the order incomplete. Two reviewers required.

**Decision record:** [ ] Accept  [ ] Revise  [ ] Reject  [ ] Escalate  
**Findings:** record against decision slug in protected workflow.  

---

## Cross-case release blockers

1. The 2024 FMoH Patient Safety Policy PDF must be inspected directly before it is used to substantiate patient identification or documentation claims.
2. Current facility SOPs are required for escalation, BP contraindications, waste segregation, specimen rejection/transport, and medication reconciliation/order handling.
3. Confirm current status of the 2021 Nigerian IPC Manual and identify any superseding or supplementary national guidance.
4. Confirm the current NMCN Code edition and exact clauses for nursing scope/accountability.
5. The 2010 WHO phlebotomy/injection resources are older international references; use current Nigerian policy and local laboratory instructions as controlling practice sources.
6. Cases 07 and 08 require two distinct qualified medication reviewers; reviewers must verify both decision keys and the scope boundaries.
7. Case briefs are context only. Every decision point remains a separate scored question with a separately protected key.

## Sign-off record (protected review workflow only)

| Field | Required evidence |
|---|---|
| Exact package version/hash | Reviewed source version |
| Reviewer identity and qualification | Verified; no author conflict |
| Source currency/jurisdiction | Exact passages and local SOPs checked |
| Case and decision point | Every slug reviewed |
| Answer key/rationale | Independently checked in protected overlay |
| Overall decision | Accept / revise / reject |
| Corrections | Specific and testable |
| Timestamp | System generated |

**This handover does not authorise publication.**
