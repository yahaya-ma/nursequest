# Foundations Realm — Clinical Reviewer Handover (12 levels)

**Status:** reviewer preparation only; NOT clinically approved, NOT submitted, NOT published. **Jurisdiction:** Nigeria. **Source branch:** `feat/foundations-boss-battle-package`.



> **2026-12-12 evidence update:** Use `docs/FOUNDATIONS_NATIONAL_SOURCE_QUESTION_AUDIT.md`, `docs/FOUNDATIONS_REFERENCE_AUDIT.md` and `docs/FOUNDATIONS_REVIEWER_READINESS_TRACKER.md` as the current evidence disposition. This handover reproduces assessment content and some historical reference metadata; it may contain stale declared-reference lists for Levels 7–9 after source corrections. The exact package JSON at the review version/hash is authoritative for current stems and declared references. Do not rely on the older static source lists in this handover. The October 2025 FMoH laboratory QMS PDF has now been text-inspected (Chapter 6 §6.2 p.32; Chapters 7–9 pp.33–35); the earlier statement that its PDF was inaccessible is superseded. No clinical approval is implied.

## How to use this handover

This version reproduces the full learner-facing assessment material (prompts, options, matching pairs, ordering steps and calculation instructions) so a reviewer can assess the actual item rather than a summary. It intentionally excludes private correct-answer keys and scoring maps. Verify those separately in the protected overlay workflow. Review the complete source passage and local SOP for each claim; a citation key/URL alone is not evidence of support. Reviewers must be independent of the content author.

Medication and dosage calculation levels require one qualified independent reviewer with relevant medication-safety/calculation competence. Other levels require one independent reviewer, with escalation to a second where a high-risk issue is found. Knowledge questions do not certify practical competence.

## Cross-catalogue evidence gaps / required actions

- **FMoH Patient Safety Policy 2024:** official ministry page lists it, but its Google Drive download did not expose PDF text for clause-level review. Patient identifier, documentation and record-correction claims remain unverified until the primary PDF is inspected. Do not claim a universal national two-identifier rule without direct evidence.
- **NMCN Code:** current official public pages exist, but package metadata does not establish the edition/revision date. Verify current edition and exact clauses.
- **Nigerian IPC Manual 2021:** NCDC's current catalogue still lists it, but formal revalidation is unconfirmed. Obtain confirmation from NCDC/FMoH or facility IPC lead. Local waste streams, exposure response, PPE matrix, disinfectant product/contact time require facility SOPs.
- **NICE CG50:** England/UK adult acute-hospital guidance, recommendation set from 2007. Label UK context; no UK thresholds/response pathways as Nigerian policy.
- **Open RN/OpenStax/StatPearls:** US/general education resources only; not Nigerian regulation or facility policy.
- **WHO phlebotomy/injection toolkit 2010 and pulse-oximetry manual 2011:** older technical references; supplement with current Nigerian policy, device instructions and local SOPs.
- **Medication safety:** WHO 2019/2024 materials are system/risk frameworks, not Nigerian bedside medication-order, high-alert, rounding, infusion or administration policy. Obtain current facility medication SOP, high-alert list, independent-check requirements, rounding rules and RN/prescriber/pharmacist boundaries.
- **NAFDAC reporting:** reviewer must account for 2024 ADR guideline and the 2025 Med Safety App directive/2026 improved app. Do not imply the paper Yellow Form is the only reporting route. Keep medication-error incident reporting separate from suspected ADR pharmacovigilance reporting.
- **Calculation gap:** dosage level on this branch has 15 questions: five conceptual items plus ten simulation-only calculation-format exercises. All numeric values are training-only, not real prescriptions. The reviewer must independently recompute each, verify dimensional consistency, units, scoring tolerance and warnings. Private answers remain outside Git.
- **Image identification:** no image-identification question is present in these 12 packages. Do not fabricate an item to meet a format quota; any future item needs appropriately licensed/attributed image assets and image-specific review.

## Question-by-question handover

### Documentation and Patient Comfort

- **Package:** `content/drafts/foundations-realm/basic-nursing-procedures/documentation-and-patient-comfort.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (Current web edition; date to verify); `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy (2024); `NIGERIA_NATIONAL_HEALTH_ACT_2014` — National Health Act, 2014 (Act No. 8 of 2014) (2014-10-31)

#### 1. `documentation-quality` — mcq

**Prompt:** Which entry best reflects professional clinical documentation?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "A timely, factual, attributable entry that distinguishes reported symptoms from observed findings"
    },
    {
      "id": "b",
      "text": "A judgement about the patient's attitude without supporting observations"
    },
    {
      "id": "c",
      "text": "A copied entry from another patient's chart"
    },
    {
      "id": "d",
      "text": "An undocumented verbal assumption"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014`

**Rationale to verify:** Professional documentation is timely, factual, attributable and distinguishes subjective from objective information.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `recording-principles` — multiple_select

**Prompt:** Which practices support safe documentation? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Use approved terminology and units"
    },
    {
      "id": "b",
      "text": "Record relevant findings and actions promptly"
    },
    {
      "id": "c",
      "text": "Protect confidentiality and access records only for authorised duties"
    },
    {
      "id": "d",
      "text": "Follow the approved correction process"
    },
    {
      "id": "e",
      "text": "Erase an earlier entry to hide a mistake"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014`

**Rationale to verify:** Records must remain accurate and traceable. Corrections should follow approved processes and preserve the audit trail.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `urgent-escalation-document` — true_false

**Prompt:** Writing a note about a rapidly deteriorating patient is a substitute for promptly escalating the concern.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NATIONAL_HEALTH_ACT_2014`

**Rationale to verify:** Documentation supports continuity but does not replace immediate verbal escalation or emergency response when indicated.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `subjective-objective` — matching

**Prompt:** Match the information type with its example.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Subjective information"
    },
    {
      "id": "l2",
      "text": "Objective information"
    },
    {
      "id": "l3",
      "text": "Action record"
    },
    {
      "id": "l4",
      "text": "Attribution"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Patient reports feeling dizzy"
    },
    {
      "id": "r2",
      "text": "Observed finding or measured value"
    },
    {
      "id": "r3",
      "text": "Care provided and response documented"
    },
    {
      "id": "r4",
      "text": "Identification of the person making the entry"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`

**Rationale to verify:** Separate patient-reported information, observed data, care actions and authorship in the record.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `comfort-cycle` — ordering

**Prompt:** Arrange a patient-centred comfort check cycle.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Explain the intended care and seek consent"
    },
    {
      "id": "s2",
      "text": "Assess comfort, privacy and relevant needs"
    },
    {
      "id": "s3",
      "text": "Provide appropriate support within scope"
    },
    {
      "id": "s4",
      "text": "Reassess and document the response"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`

**Rationale to verify:** Patient-centred care includes explanation, assessment, appropriate action and reassessment/documentation.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Verify exact record-keeping and correction requirements against current NMCN guidance and facility policy.
- [ ] Check that examples distinguish subjective and objective data accurately.
- [ ] Verify confidentiality examples against applicable Nigerian law and institutional policy.
- [ ] Ensure urgent escalation is not delayed by documentation.
- [ ] Confirm the package does not prescribe an unapproved charting format.

---

### Patient Identification and Preparation

- **Package:** `content/drafts/foundations-realm/basic-nursing-procedures/patient-identification-and-preparation.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy (2024); `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (Current web edition; date to verify)

#### 1. `id-two-identifiers` — mcq

**Prompt:** Which approach best supports correct patient identification before care?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Use the facility-approved identifiers and compare them with the care order or record"
    },
    {
      "id": "b",
      "text": "Ask another patient to confirm the bed number"
    },
    {
      "id": "c",
      "text": "Use the room number alone"
    },
    {
      "id": "d",
      "text": "Assume the wristband is correct without checking"
    }
  ]
}
```

**Declared references:** `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE`

**Rationale to verify:** Identity verification requires approved identifiers matched to the relevant order or record; bed and room numbers are not identifiers.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `prep-checks` — multiple_select

**Prompt:** Which checks belong in safe patient preparation? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Confirm identity using approved identifiers"
    },
    {
      "id": "b",
      "text": "Explain the planned activity and address questions"
    },
    {
      "id": "c",
      "text": "Check the relevant order or request"
    },
    {
      "id": "d",
      "text": "Check equipment condition and required infection-prevention measures"
    },
    {
      "id": "e",
      "text": "Proceed despite conflicting identity information"
    }
  ]
}
```

**Declared references:** `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE`

**Rationale to verify:** Preparation includes identity, communication, the relevant order, equipment and infection-prevention checks. Conflicting information requires a pause.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `consent-refusal` — true_false

**Prompt:** A patient who appears anxious should be rushed through an explanation so that the procedure is not delayed.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE`

**Rationale to verify:** The nurse should explain in an understandable way, invite questions and respect consent or refusal; uncertainty should be escalated.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `patient-centred-prep` — matching

**Prompt:** Match each preparation action with its purpose.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Identity verification"
    },
    {
      "id": "l2",
      "text": "Explanation and consent"
    },
    {
      "id": "l3",
      "text": "Privacy measures"
    },
    {
      "id": "l4",
      "text": "Equipment check"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Ensure care is intended for the correct person"
    },
    {
      "id": "r2",
      "text": "Support informed participation and respect autonomy"
    },
    {
      "id": "r3",
      "text": "Protect dignity and confidentiality"
    },
    {
      "id": "r4",
      "text": "Confirm items are suitable and ready for intended use"
    }
  ]
}
```

**Declared references:** `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE`

**Rationale to verify:** Preparation protects the right patient, informed participation, dignity and equipment safety.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `identity-pause` — ordering

**Prompt:** Arrange the response when a patient's stated identity conflicts with the wristband and request.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Stop before proceeding"
    },
    {
      "id": "s2",
      "text": "Recheck using the facility-approved identity process"
    },
    {
      "id": "s3",
      "text": "Seek clarification and escalate the discrepancy"
    },
    {
      "id": "s4",
      "text": "Proceed only after identity is resolved and documented as required"
    }
  ]
}
```

**Declared references:** `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NMCN_CODE`

**Rationale to verify:** Do not proceed while identity is uncertain. Resolve discrepancies using the approved process and document/escalate as required.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Verify approved identifiers and any exceptions against current Nigerian national policy and the target facility's policy.
- [ ] Verify consent, refusal, privacy and confidentiality wording against the current NMCN Code and applicable law.
- [ ] Ensure no instruction implies that consent can be bypassed for routine convenience.
- [ ] Check accessibility and language support examples.
- [ ] Confirm the package does not teach an invasive procedure.

---

### Specimen Collection Fundamentals

- **Package:** `content/drafts/foundations-realm/basic-nursing-procedures/specimen-collection-fundamentals.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `WHO_PHLEBOTOMY_2010` — WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy (2010); `NIGERIA_PATIENT_SAFETY_POLICY_2024` — National Patient Safety and Care Quality Policy and Implementation Strategy (2024); `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09); `FMOH_NATIONAL_LAB_BIOSAFETY_2026` — National Guideline for Medical Laboratory on Biosafety and Biosecurity (2026-03)

#### 1. `specimen-request` — mcq

**Prompt:** Before collecting a specimen, what should the nurse verify first?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The authorised request, patient identity and receiving laboratory requirements"
    },
    {
      "id": "b",
      "text": "Only the colour of the container"
    },
    {
      "id": "c",
      "text": "Whether the patient is in a familiar bed"
    },
    {
      "id": "d",
      "text": "The previous patient's collection method"
    }
  ]
}
```

**Declared references:** `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`

**Rationale to verify:** The request, identity, specimen requirements and laboratory instructions must be clear before collection.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `specimen-label` — multiple_select

**Prompt:** Which elements are important in safe specimen identification and dispatch? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Match the specimen label to the patient and request"
    },
    {
      "id": "b",
      "text": "Label at the point of collection using local requirements"
    },
    {
      "id": "c",
      "text": "Use required date/time and collector details"
    },
    {
      "id": "d",
      "text": "Use leak-proof transport packaging when required"
    },
    {
      "id": "e",
      "text": "Guess the specimen type if the request is unclear"
    }
  ]
}
```

**Declared references:** `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026`

**Rationale to verify:** Correct identification, labelling, documentation and transport are essential. Never guess unclear requests.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `specimen-tube-order` — true_false

**Prompt:** Tube colours and order of draw are universal and never need confirmation with the receiving laboratory.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`

**Rationale to verify:** Tube additives and colour coding may vary; verify current laboratory instructions and local procedures.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `specimen-errors` — matching

**Prompt:** Match each specimen issue with the safest response.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Identity mismatch"
    },
    {
      "id": "l2",
      "text": "Unlabelled specimen"
    },
    {
      "id": "l3",
      "text": "Leaking transport container"
    },
    {
      "id": "l4",
      "text": "Unclear collection request"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Stop dispatch and resolve identity through policy"
    },
    {
      "id": "r2",
      "text": "Follow laboratory rejection and recollection policy; never guess identity"
    },
    {
      "id": "r3",
      "text": "Isolate/manage the leak using exposure and spill policy"
    },
    {
      "id": "r4",
      "text": "Clarify with the authorised requester or laboratory before collection"
    }
  ]
}
```

**Declared references:** `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026`

**Rationale to verify:** Specimen errors require a controlled response; never relabel by guesswork or send compromised material as if valid.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `specimen-dispatch` — ordering

**Prompt:** Arrange the high-level checks before a specimen is dispatched.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Confirm the specimen and patient identifiers match the request"
    },
    {
      "id": "s2",
      "text": "Verify required label details and container integrity"
    },
    {
      "id": "s3",
      "text": "Apply required storage and transport conditions"
    },
    {
      "id": "s4",
      "text": "Send using the approved laboratory pathway and document dispatch"
    }
  ]
}
```

**Declared references:** `WHO_PHLEBOTOMY_2010`, `NIGERIA_PATIENT_SAFETY_POLICY_2024`, `NIGERIA_NCDC_IPC_2021`, `FMOH_NATIONAL_LAB_BIOSAFETY_2026`

**Rationale to verify:** The specimen must be correctly identified, labelled, contained and handled according to laboratory requirements before dispatch.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Verify the current receiving laboratory's accepted identifiers, labels, containers, transport conditions and rejection criteria.
- [ ] Do not prescribe universal tube colours or order-of-draw sequences; verify with the local laboratory.
- [ ] Review sharps and exposure statements against current IPC policy.
- [ ] Ensure no venepuncture or invasive procedure steps are taught.
- [ ] Verify consent and documentation responsibilities.

---

### Aseptic Practice and Waste Management

- **Package:** `content/drafts/foundations-realm/infection-prevention-control/aseptic-practice-and-waste-management.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `NIGERIA_NCDC_IPC_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09); `WHO_INJECTION_TOOLKIT_2010` — WHO best practices for injections and related procedures toolkit (2010-01-03)

#### 1. `asepsis-purpose` — mcq

**Prompt:** What is the central purpose of aseptic practice?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "To reduce the risk of introducing microorganisms into susceptible sites or key parts"
    },
    {
      "id": "b",
      "text": "To make every item sterile regardless of use"
    },
    {
      "id": "c",
      "text": "To replace hand hygiene"
    },
    {
      "id": "d",
      "text": "To eliminate the need for risk assessment"
    }
  ]
}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010`

**Rationale to verify:** Aseptic practice protects susceptible sites and key parts from contamination; the required technique depends on the task and policy.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `asepsis-risk` — multiple_select

**Prompt:** Which factors should inform the level of aseptic technique selected? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The procedure and whether key parts or key sites are involved"
    },
    {
      "id": "b",
      "text": "Patient-specific infection risk"
    },
    {
      "id": "c",
      "text": "Manufacturer instructions and facility policy"
    },
    {
      "id": "d",
      "text": "The staff member's preferred shortcut"
    },
    {
      "id": "e",
      "text": "The intended use of the equipment"
    }
  ]
}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010`

**Rationale to verify:** Technique selection depends on procedure, patient risk, intended equipment use and local policy—not convenience.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `asepsis-clean-sterile` — true_false

**Prompt:** Clean technique and sterile technique are interchangeable terms and can be selected without considering the procedure.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010`

**Rationale to verify:** Clean and sterile techniques have different purposes and must be selected according to procedure requirements and policy.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `asepsis-terms` — matching

**Prompt:** Match each term to its best description.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Cleaning"
    },
    {
      "id": "l2",
      "text": "Disinfection"
    },
    {
      "id": "l3",
      "text": "Sterile field"
    },
    {
      "id": "l4",
      "text": "Point-of-generation segregation"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Removal of visible soil and organic material"
    },
    {
      "id": "r2",
      "text": "Use of an approved process/product to reduce microorganisms on an appropriate surface"
    },
    {
      "id": "r3",
      "text": "A designated area maintained to protect sterile items from contamination"
    },
    {
      "id": "r4",
      "text": "Separating waste into the correct stream where it is produced"
    }
  ]
}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010`

**Rationale to verify:** These concepts are related but distinct. Follow approved products, contact times and facility waste streams.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `asepsis-sharps` — ordering

**Prompt:** Arrange the safe high-level response after using a single-use needle during an authorised procedure.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Keep the sharp under control and do not recap it"
    },
    {
      "id": "s2",
      "text": "Dispose of it immediately into the approved sharps container"
    },
    {
      "id": "s3",
      "text": "Perform hand hygiene and complete required documentation or reporting"
    }
  ]
}
```

**Declared references:** `NIGERIA_NCDC_IPC_2021`, `WHO_INJECTION_TOOLKIT_2010`

**Rationale to verify:** The sharp should be disposed of immediately without recapping; complete hand hygiene and reporting/documentation as required. This is not a procedural technique guide.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Verify clean versus sterile terminology and scope against the current Nigerian IPC manual and facility policies.
- [ ] Verify local healthcare waste colour coding; do not assume colour codes are universal.
- [ ] Verify disinfectant product, dilution and contact-time statements against approved product instructions; no chemical recipes are included.
- [ ] Review sharps and exposure statements against current national and facility policy.
- [ ] Confirm that this remains knowledge education and does not imply procedural competence.

---

### Principles of Infection Prevention

- **Package:** `content/drafts/foundations-realm/infection-prevention-control/level-01-principles-of-infection-prevention.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `NCDC_NIGERIAN_IPC_MANUAL_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09); `WHO_STANDARD_PRECAUTIONS_2022` — Standard precautions for the prevention and control of infections: aide-memoire (2022-06-20)

#### 1. `chain-of-infection-ordering` — ordering

**Prompt:** Arrange the six links of the chain of infection in the sequence shown in the Nigerian Manual.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "infectious-agent",
      "text": "Infectious agent"
    },
    {
      "id": "reservoir",
      "text": "Reservoir"
    },
    {
      "id": "portal-exit",
      "text": "Portal of exit"
    },
    {
      "id": "mode-transmission",
      "text": "Mode of transmission"
    },
    {
      "id": "portal-entry",
      "text": "Portal of entry"
    },
    {
      "id": "susceptible-host",
      "text": "Susceptible host"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Tests recall of the six-link sequence presented in the Nigerian IPC manual.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `reservoir-definition` — mcq

**Prompt:** In the chain of infection, what is a reservoir?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The principal habitat in which an infectious agent lives, grows and multiplies"
    },
    {
      "id": "b",
      "text": "The route by which a person receives a vaccine"
    },
    {
      "id": "c",
      "text": "The protective equipment worn by a healthcare worker"
    },
    {
      "id": "d",
      "text": "The point at which a patient recovers"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Checks understanding of the reservoir as the habitat in which an infectious agent lives and multiplies.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `ways-to-break-transmission-multiselect` — multiple_select

**Prompt:** Which measures are identified in the Nigerian Manual as ways to help interrupt links in the chain of infection? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Appropriate hand hygiene"
    },
    {
      "id": "b",
      "text": "Appropriate use of personal protective equipment"
    },
    {
      "id": "c",
      "text": "Cleaning and disinfecting contaminated surfaces"
    },
    {
      "id": "d",
      "text": "Sterilising surgical instruments"
    },
    {
      "id": "e",
      "text": "Reusing contaminated equipment without reprocessing"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Connects practical IPC measures with interruption of the chain of transmission.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `standard-precautions-for-all-patients` — true_false

**Prompt:** Standard Precautions are the minimum infection prevention measures for all patients, including when an infection has not been recognised.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Reinforces that Standard Precautions are not reserved only for patients with a known infection.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `standard-precautions-components-matching` — matching

**Prompt:** Match each Standard Precautions activity with its purpose.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "hand-hygiene",
      "text": "Hand hygiene"
    },
    {
      "id": "respiratory-hygiene",
      "text": "Respiratory hygiene and cough etiquette"
    },
    {
      "id": "equipment-reprocessing",
      "text": "Decontamination, disinfection and sterilisation of equipment"
    },
    {
      "id": "waste-management",
      "text": "Healthcare waste management"
    }
  ],
  "right_options": [
    {
      "id": "reduce-hand-transfer",
      "text": "Reduce microorganisms carried on hands"
    },
    {
      "id": "contain-respiratory",
      "text": "Reduce spread from coughs and sneezes"
    },
    {
      "id": "safe-reuse",
      "text": "Make reusable devices and equipment safe for their intended reuse"
    },
    {
      "id": "safe-disposal",
      "text": "Handle and dispose of waste safely"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Checks recognition of key elements explicitly listed in the Nigerian Manual.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 6. `transmission-based-precautions-additional` — true_false

**Prompt:** Transmission-based Precautions are additional measures and should be applied together with Standard Precautions when indicated.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Prevents the misconception that transmission-based precautions replace Standard Precautions.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 7. `transmission-based-categories` — multiple_select

**Prompt:** Which categories of Transmission-based Precautions are listed in the Nigerian Manual? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Contact precautions"
    },
    {
      "id": "b",
      "text": "Droplet precautions"
    },
    {
      "id": "c",
      "text": "Airborne precautions"
    },
    {
      "id": "d",
      "text": "Nutritional precautions"
    },
    {
      "id": "e",
      "text": "Exercise precautions"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Tests recognition of the three categories used in the manual without teaching pathogen-specific protocols.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 8. `ipc-shared-responsibility` — mcq

**Prompt:** According to the Nigerian Manual, who is responsible for applying infection prevention and control practices in healthcare settings?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Every healthcare worker, with support from the facility's IPC structures"
    },
    {
      "id": "b",
      "text": "Only the infection prevention and control nurse"
    },
    {
      "id": "c",
      "text": "Only senior management"
    },
    {
      "id": "d",
      "text": "Only staff working in isolation rooms"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Reinforces the manual's position that IPC is a shared responsibility across healthcare workers.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 9. `chain-infection-susceptible-host-mcq` — mcq

**Prompt:** In the chain of infection, which term describes a person who can acquire an infection because they are susceptible to the infectious agent?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Susceptible host"
    },
    {
      "id": "b",
      "text": "Portal of exit"
    },
    {
      "id": "c",
      "text": "Reservoir"
    },
    {
      "id": "d",
      "text": "Mode of transmission"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Recognising the susceptible host as a link helps learners understand that infection prevention has multiple intervention points.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 10. `standard-vs-transmission-precautions-matching` — matching

**Prompt:** Match each description with the correct precaution category.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "all-patients",
      "text": "Minimum infection-prevention practices applied to every patient"
    },
    {
      "id": "additional-risk",
      "text": "Extra measures for known or suspected pathogens requiring additional transmission controls"
    }
  ],
  "right_options": [
    {
      "id": "standard",
      "text": "Standard Precautions"
    },
    {
      "id": "transmission",
      "text": "Transmission-based Precautions"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Distinguishing the baseline precautions from additional transmission-specific measures prevents treating them as alternatives.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 11. `ipc-control-selection-multiselect` — multiple_select

**Prompt:** Which actions are identified in the Nigerian IPC manual as examples of measures that help interrupt infection transmission? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Hand hygiene"
    },
    {
      "id": "b",
      "text": "Appropriate personal protective equipment"
    },
    {
      "id": "c",
      "text": "Environmental cleaning and disinfection"
    },
    {
      "id": "d",
      "text": "Safe handling of blood and body fluids"
    },
    {
      "id": "e",
      "text": "Reusing contaminated equipment without decontamination"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Different infection-prevention measures interrupt different points in transmission.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Confirm the 2021 Nigerian Manual remains current or identify a superseding national reference.
- [ ] Verify the six links and their sequence against the full manual.
- [ ] Check that examples of controls are accurately associated with the relevant links and do not imply that one measure is sufficient in every situation.
- [ ] Verify the scope and distinction between Standard and Transmission-based Precautions.
- [ ] Review every answer, distractor, matching relationship and explanation independently.
- [ ] Ensure no pathogen-specific isolation or PPE instruction is introduced without current facility-appropriate guidance.

---

### Hand Hygiene and Personal Protective Equipment

- **Package:** `content/drafts/foundations-realm/infection-prevention-control/level-02-hand-hygiene-and-ppe.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `NCDC_NIGERIAN_IPC_MANUAL_2021` — The Nigerian Manual of Infection Prevention and Control (2021-09); `WHO_FIVE_MOMENTS_2021` — Five Moments for Hand Hygiene (2021-03-04); `WHO_STANDARD_PRECAUTIONS_2022` — Standard precautions for the prevention and control of infections: aide-memoire (2022-06-20)

#### 1. `five-moments-before-patient-contact` — mcq

**Prompt:** A nurse is about to begin a physical examination. Which hand hygiene moment applies immediately before touching the patient?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Before touching a patient"
    },
    {
      "id": "b",
      "text": "After touching patient surroundings"
    },
    {
      "id": "c",
      "text": "After body fluid exposure risk"
    },
    {
      "id": "d",
      "text": "After touching a patient"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021`

**Rationale to verify:** Tests recognition of the first WHO moment as presented in the Nigerian IPC manual.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `patient-zone-multiselect` — multiple_select

**Prompt:** Which items are examples of the patient zone described in the Nigerian Manual of Infection Prevention and Control? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The patient's bed rails"
    },
    {
      "id": "b",
      "text": "The bedside table"
    },
    {
      "id": "c",
      "text": "The patient's bed linen"
    },
    {
      "id": "d",
      "text": "Infusion tubing in direct contact with the patient"
    },
    {
      "id": "e",
      "text": "A staff room desk in another part of the facility"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Checks understanding that the patient zone includes immediate surroundings and equipment, not only direct skin contact.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `five-moments-matching` — matching

**Prompt:** Match each care activity with the applicable hand hygiene moment.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "activity-1",
      "text": "Approaching a patient to perform a physical examination"
    },
    {
      "id": "activity-2",
      "text": "Immediately before setting up an IV line"
    },
    {
      "id": "activity-3",
      "text": "After changing a wound dressing and facing body fluid exposure risk"
    },
    {
      "id": "activity-4",
      "text": "After completing direct patient contact"
    },
    {
      "id": "activity-5",
      "text": "After touching the patient's bedside equipment without touching the patient"
    }
  ],
  "right_options": [
    {
      "id": "moment-1",
      "text": "Before touching a patient"
    },
    {
      "id": "moment-2",
      "text": "Before a clean/aseptic procedure"
    },
    {
      "id": "moment-3",
      "text": "After body fluid exposure risk"
    },
    {
      "id": "moment-4",
      "text": "After touching a patient"
    },
    {
      "id": "moment-5",
      "text": "After touching patient surroundings"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021`

**Rationale to verify:** Requires learners to connect care activities with the correct moment.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `gloves-do-not-replace-hand-hygiene` — true_false

**Prompt:** Wearing gloves removes the need to perform hand hygiene at the indicated moments.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Reinforces a basic safety principle explicitly stated in the Nigerian IPC manual.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `routine-hand-hygiene-method` — mcq

**Prompt:** According to the Nigerian Manual, which method is preferred for routine hand hygiene when hands are not visibly soiled?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Alcohol-based hand rub"
    },
    {
      "id": "b",
      "text": "Rinsing hands briefly with water only"
    },
    {
      "id": "c",
      "text": "Wearing a second pair of gloves"
    },
    {
      "id": "d",
      "text": "Wiping hands on a clean towel"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Tests the manual's distinction between routine alcohol-based hand rub on visibly clean hands and washing visibly soiled hands.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 6. `hand-hygiene-duration-matching` — matching

**Prompt:** Match each hand hygiene method with the procedure duration stated in the Nigerian Manual.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "method-1",
      "text": "Alcohol-based hand rub"
    },
    {
      "id": "method-2",
      "text": "Handwashing with soap and water"
    }
  ],
  "right_options": [
    {
      "id": "duration-1",
      "text": "20–30 seconds"
    },
    {
      "id": "duration-2",
      "text": "40–60 seconds"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Checks recall of the durations stated in the Nigerian Manual for routine hand rub and handwashing.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 7. `patient-surroundings-moment` — mcq

**Prompt:** A nurse adjusts equipment on a patient's bedside table and drip stand without touching the patient. Which hand hygiene moment applies after this contact?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "After touching patient surroundings"
    },
    {
      "id": "b",
      "text": "Before touching a patient"
    },
    {
      "id": "c",
      "text": "Before a clean/aseptic procedure"
    },
    {
      "id": "d",
      "text": "After body fluid exposure risk"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021`

**Rationale to verify:** Tests recognition of Moment 5, including situations where the patient is not directly touched.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 8. `standard-precautions-scope` — true_false

**Prompt:** Standard Precautions are intended for use during the care of all patients, not only those with a confirmed infection.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `WHO_STANDARD_PRECAUTIONS_2022`, `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Reinforces the broad application of Standard Precautions.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 9. `glove-change-between-patients` — true_false

**Prompt:** A healthcare worker may use the same pair of disposable examination gloves for two different patients if the gloves appear clean.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Reinforces the manual's instruction to change gloves between patients.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 10. `hand-hygiene-around-glove-use` — multiple_select

**Prompt:** Which statements about hand hygiene and glove use are consistent with the Nigerian Manual? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Perform hand hygiene before donning gloves when a hand hygiene indication is present."
    },
    {
      "id": "b",
      "text": "Perform hand hygiene after removing gloves."
    },
    {
      "id": "c",
      "text": "Gloves can be used as an alternative to hand hygiene."
    },
    {
      "id": "d",
      "text": "Change gloves between patients."
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** Tests the required hand hygiene timing around glove use.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 11. `gown-selection-risk-factors` — multiple_select

**Prompt:** According to the Nigerian Manual, which factors should be considered when choosing an appropriate gown for an activity or procedure? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Probable type of infectious agent"
    },
    {
      "id": "b",
      "text": "Volume of body substances likely to be encountered"
    },
    {
      "id": "c",
      "text": "Extent and type of exposure to blood and body substances"
    },
    {
      "id": "d",
      "text": "The healthcare worker's preferred colour"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Checks the factors the manual identifies for choosing an appropriate gown.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 12. `glove-type-purpose-matching` — matching

**Prompt:** Match each glove type with an example of its use described in the Nigerian Manual.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "sterile",
      "text": "Sterile gloves"
    },
    {
      "id": "heavy-duty",
      "text": "Heavy-duty gloves"
    },
    {
      "id": "household-utility",
      "text": "Household utility gloves"
    },
    {
      "id": "heat-resistant",
      "text": "Heat-resistant gloves"
    }
  ],
  "right_options": [
    {
      "id": "invasive",
      "text": "Surgical or invasive procedures"
    },
    {
      "id": "mortuary-waste",
      "text": "Mortuary tasks or handling contaminated waste"
    },
    {
      "id": "cleaning",
      "text": "Cleaning and decontamination of instruments or surfaces"
    },
    {
      "id": "autoclave",
      "text": "Operating autoclaves or steam sterilisers"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** Tests foundational recognition of glove categories and their example indications in the national manual.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 13. `hand-hygiene-before-aseptic-matching` — mcq

**Prompt:** Immediately before performing a clean or aseptic procedure, which WHO hand hygiene moment applies?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Moment 2: before a clean/aseptic procedure"
    },
    {
      "id": "b",
      "text": "Moment 4: after touching a patient"
    },
    {
      "id": "c",
      "text": "Moment 5: after touching patient surroundings"
    },
    {
      "id": "d",
      "text": "Moment 3: after body fluid exposure risk"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_FIVE_MOMENTS_2021`

**Rationale to verify:** An aseptic procedure is a specific indication for hand hygiene before the procedure.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 14. `hand-hygiene-visible-soiling-mcq` — mcq

**Prompt:** According to the Nigerian Manual of Infection Prevention and Control, which routine method is indicated when a healthcare worker's hands are visibly soiled?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Wash with soap and water"
    },
    {
      "id": "b",
      "text": "Put on gloves without cleaning the hands"
    },
    {
      "id": "c",
      "text": "Wipe hands on a uniform"
    },
    {
      "id": "d",
      "text": "Use alcohol-based hand rub only, regardless of visible soil"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`, `WHO_STANDARD_PRECAUTIONS_2022`

**Rationale to verify:** The Nigerian manual differentiates routine alcohol-based hand rub from handwashing when hands are visibly soiled.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 15. `ppe-risk-assessment-multiselect` — multiple_select

**Prompt:** Which factors does the Nigerian manual identify as relevant when selecting a gown for an anticipated exposure? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The probable type of infectious agent"
    },
    {
      "id": "b",
      "text": "The volume of body substances likely to be encountered"
    },
    {
      "id": "c",
      "text": "The extent and type of exposure to blood and body substances"
    },
    {
      "id": "d",
      "text": "The colour of the staff member's uniform"
    },
    {
      "id": "e",
      "text": "The staff member's personal preference alone"
    }
  ]
}
```

**Declared references:** `NCDC_NIGERIAN_IPC_MANUAL_2021`

**Rationale to verify:** PPE selection should be informed by the anticipated exposure rather than habit alone.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Confirm the 2021 Nigerian Manual remains the appropriate current national reference or identify a superseding policy.
- [ ] Verify the five moments, patient-zone examples, hand hygiene durations and method indications against the complete manual and current WHO guidance.
- [ ] Confirm the standard-precautions statement is accurately attributed and not conflated with transmission-based precautions.
- [ ] Review every matching relationship, distractor and explanation independently.
- [ ] Ensure the lesson does not imply that a game result establishes practical hand hygiene competency.
- [ ] Verify glove change, hand hygiene before/after glove use, gown-selection factors and glove-type examples against the full current national manual.
- [ ] Check that the questions do not imply that this short lesson is sufficient to select PPE for complex or transmission-based precautions.

---

### Dosage Calculation Foundations

- **Package:** `content/drafts/foundations-realm/medication-safety-fundamentals/dosage-calculation-foundations.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **Declared sources:** `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief (2024-03-07); `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations (2019-06-05); `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (date not stated); `OPENRN_MATH_CALCULATIONS_2023` — Nursing Skills, 2nd edition — Chapter 5: Math Calculations (2023)

#### 1. `calc-not-enough` — mcq

**Prompt:** Why does a mathematically correct medication calculation not automatically prove that an administration is safe?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The order, patient, product, concentration, route and units must also be verified"
    },
    {
      "id": "b",
      "text": "A calculator always makes results unsafe"
    },
    {
      "id": "c",
      "text": "Arithmetic is unrelated to medication safety"
    },
    {
      "id": "d",
      "text": "The result can be used without checking the prescription"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** Calculation is only one component of medication safety; the order and product details and patient context must also be correct.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `calc-before` — multiple_select

**Prompt:** Which information must be clear before a medication calculation is attempted? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The authorised prescribed quantity"
    },
    {
      "id": "b",
      "text": "The product concentration or strength as supplied"
    },
    {
      "id": "c",
      "text": "The required unit"
    },
    {
      "id": "d",
      "text": "The intended patient and relevant order context"
    },
    {
      "id": "e",
      "text": "A guessed value for any missing field"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** A calculation must not proceed with guessed or missing prescription/product information.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `calc-units` — true_false

**Prompt:** Writing units throughout a calculation helps detect dimensional errors.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** Tracking units makes mismatched or incorrectly converted quantities easier to identify.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `calc-safety` — matching

**Prompt:** Match each calculation safety check with its purpose.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Unit tracking"
    },
    {
      "id": "l2",
      "text": "Independent verification"
    },
    {
      "id": "l3",
      "text": "Product check"
    },
    {
      "id": "l4",
      "text": "Stop rule"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Detect incompatible or incorrectly combined units"
    },
    {
      "id": "r2",
      "text": "Provide a separate check when required by policy"
    },
    {
      "id": "r3",
      "text": "Confirm the supplied concentration/strength matches the authorised order"
    },
    {
      "id": "r4",
      "text": "Prevent guessing when information is missing or inconsistent"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** Calculation safety depends on unit consistency, product verification, independent checking and stopping when uncertain.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `calc-safe-workflow` — ordering

**Prompt:** Arrange the high-level medication calculation safety workflow.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Verify the authorised order and patient context"
    },
    {
      "id": "s2",
      "text": "Confirm the exact product and supplied concentration"
    },
    {
      "id": "s3",
      "text": "Set out the quantities and units using an approved method"
    },
    {
      "id": "s4",
      "text": "Check dimensional consistency and reasonableness"
    },
    {
      "id": "s5",
      "text": "Obtain required independent verification and clarify any uncertainty"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** A safe workflow verifies the order and product before calculation and includes unit checks, reasonableness and independent verification.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 6. `calc-convert-grams-mg` — calculation

**Prompt:** A fictional calculation worksheet asks you to convert 0.75 g into mg. Enter the numerical result only; the required unit is mg.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mg",
  "unit_label": "mg",
  "training_values_only": true,
  "scenario_title": "Unit conversion: grams to milligrams"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 7. `calc-convert-mg-mcg` — calculation

**Prompt:** A fictional calculation worksheet asks you to convert 1.25 mg into micrograms (mcg). Enter the numerical result only; the required unit is mcg.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mcg",
  "unit_label": "mcg",
  "training_values_only": true,
  "scenario_title": "Unit conversion: milligrams to micrograms"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 8. `calc-tablet-quantity` — calculation

**Prompt:** Simulation only: a worksheet gives a target quantity of 375 mg and a fictional tablet strength of 125 mg per tablet. Calculate the number of tablets as a mathematics exercise. Required unit: tablets.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "tablets",
  "unit_label": "tablets",
  "training_values_only": true,
  "scenario_title": "Tablet quantity from a fictional training label"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 9. `calc-liquid-volume` — calculation

**Prompt:** Simulation only: a worksheet gives a target quantity of 100 mg and a fictional liquid concentration of 250 mg in 5 mL. Calculate the corresponding volume. Required unit: mL.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mL",
  "unit_label": "mL",
  "training_values_only": true,
  "scenario_title": "Liquid volume from a fictional concentration"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 10. `calc-concentration` — calculation

**Prompt:** A fictional laboratory-style arithmetic exercise contains 400 mg of a substance in a total volume of 8 mL. Calculate the concentration per mL. Required unit: mg/mL.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mg/mL",
  "unit_label": "mg/mL",
  "training_values_only": true,
  "scenario_title": "Concentration per millilitre"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 11. `calc-hourly-flow-rate` — calculation

**Prompt:** Simulation only: calculate the hourly rate for a fictional total volume of 600 mL delivered evenly over 5 hours. Required unit: mL/hour.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mL/hour",
  "unit_label": "mL/hour",
  "training_values_only": true,
  "scenario_title": "Hourly flow-rate arithmetic"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 12. `calc-time-conversion` — calculation

**Prompt:** A fictional calculation worksheet asks you to convert 1.5 hours into minutes. Required unit: minutes.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "minutes",
  "unit_label": "minutes",
  "training_values_only": true,
  "scenario_title": "Convert hours to minutes"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 13. `calc-volume-total` — calculation

**Prompt:** A fictional worksheet lists three equal measured volumes of 2.5 mL. Calculate their combined volume. Required unit: mL.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mL",
  "unit_label": "mL",
  "training_values_only": true,
  "scenario_title": "Total volume across equal simulated quantities"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 14. `calc-drop-rate` — calculation

**Prompt:** Simulation only: a fictional fluid-flow exercise uses 120 mL over 2 hours and an explicitly supplied training giving-set factor of 60 drops/mL. Calculate drops per minute. Required unit: drops/min. Do not apply this value to a real infusion.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "drops/min",
  "unit_label": "drops/min",
  "training_values_only": true,
  "scenario_title": "Drop-rate arithmetic with an explicitly supplied training factor"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 15. `calc-microgram-to-mg` — calculation

**Prompt:** A fictional calculation worksheet asks you to convert 2,500 micrograms (mcg) into mg. Required unit: mg.

**Options / matching / ordering / exercise data:**

```json
{
  "unit": "mg",
  "unit_label": "mg",
  "training_values_only": true,
  "scenario_title": "Unit conversion: micrograms to milligrams"
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `OPENRN_MATH_CALCULATIONS_2023`

**Rationale to verify:** This simulated calculation tests dimensional consistency and unit handling. It is not a clinical dose or administration instruction and must be independently reviewed before publication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] One qualified independent clinical reviewer with medication-calculation competence must review the entire level, every worked example, every question and every private answer key.
- [ ] Verify terminology, unit conventions, conversion factors and rounding requirements against current Nigerian institutional policy and appropriate authoritative sources.
- [ ] All numerical questions must be independently solved by two methods and checked for dimensional consistency before keys are authored.
- [ ] Confirm all numerical values remain fictional training-only examples and cannot be mistaken for patient-specific doses, prescriptions or administration instructions.
- [ ] Review the infusion flow-rate and drop-rate examples separately for clinical risk, local policy fit and appropriate educational scope.
- [ ] Confirm stop rules, high-alert safeguards and independent verification requirements match current local policy.
- [ ] Confirm no public package contains private answer keys or scoring rules.
- [ ] Confirm the platform clearly distinguishes theoretical quiz performance from practical medication-administration competence.

---

### Medication Orders and Safety Checks

- **Package:** `content/drafts/foundations-realm/medication-safety-fundamentals/medication-orders-and-checks.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **Declared sources:** `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (Current web edition; date to verify); `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief (2024-03-07)

#### 1. `order-unclear` — mcq

**Prompt:** A medication order is missing a required unit or contains conflicting instructions. What should the nurse do?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Pause and obtain clarification from the authorised prescriber or appropriate professional"
    },
    {
      "id": "b",
      "text": "Estimate the intended value from a previous order"
    },
    {
      "id": "c",
      "text": "Ask another patient what is usually given"
    },
    {
      "id": "d",
      "text": "Proceed and document the uncertainty afterwards"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024`

**Rationale to verify:** Missing or conflicting order information must be clarified before administration; do not guess.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `order-checks` — multiple_select

**Prompt:** Which checks are appropriate before acting on a medication order? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Confirm patient identity using approved identifiers"
    },
    {
      "id": "b",
      "text": "Review allergy information and relevant alerts"
    },
    {
      "id": "c",
      "text": "Check that the order is complete and authorised"
    },
    {
      "id": "d",
      "text": "Resolve discrepancies before proceeding"
    },
    {
      "id": "e",
      "text": "Assume a familiar medicine makes an incomplete order safe"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024`

**Rationale to verify:** Identity, allergy, order completeness and discrepancy resolution are core safety checks.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `high-alert-check` — true_false

**Prompt:** An independent double-check should be performed whenever required by the current facility policy for a high-alert medicine.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024`

**Rationale to verify:** Use the additional safeguards mandated by the facility's current high-alert policy; do not substitute informal memory for policy.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `order-problem` — matching

**Prompt:** Match each order issue with the appropriate safety response.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Missing information"
    },
    {
      "id": "l2",
      "text": "Allergy discrepancy"
    },
    {
      "id": "l3",
      "text": "Unfamiliar medicine"
    },
    {
      "id": "l4",
      "text": "Conflicting transition list"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Pause and clarify with authorised prescriber"
    },
    {
      "id": "r2",
      "text": "Verify the history and seek appropriate clinical review before proceeding"
    },
    {
      "id": "r3",
      "text": "Consult an authorised pharmacist/prescriber and approved reference"
    },
    {
      "id": "r4",
      "text": "Reconcile the sources and document the resolved plan"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024`

**Rationale to verify:** Unresolved medication discrepancies must be clarified by the appropriate authorised professional before proceeding.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `med-order-sequence` — ordering

**Prompt:** Arrange a safe high-level workflow for reviewing a medication order.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Confirm the correct patient using approved identifiers"
    },
    {
      "id": "s2",
      "text": "Review the authorised order for completeness and consistency"
    },
    {
      "id": "s3",
      "text": "Check allergies and relevant patient-specific alerts"
    },
    {
      "id": "s4",
      "text": "Resolve discrepancies and apply required independent safeguards"
    },
    {
      "id": "s5",
      "text": "Document the action and monitor/report as required"
    }
  ]
}
```

**Declared references:** `NMCN_CODE`, `WHO_MEDICATION_WITHOUT_HARM_2024`

**Rationale to verify:** The sequence emphasises patient identity, order completeness, allergy review, discrepancy resolution and documentation/monitoring.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] One qualified independent reviewer must verify every item and key.
- [ ] Verify required order fields and accepted abbreviations against current Nigerian/facility policy.
- [ ] Verify scope and escalation boundaries with NMCN guidance and local pharmacy/prescriber workflow.
- [ ] Do not include any real medicine dosing instructions or route-specific procedures.
- [ ] Confirm high-alert examples are not invented or inconsistent with the facility list.

---

### Principles of Medication Safety

- **Package:** `content/drafts/foundations-realm/medication-safety-fundamentals/medication-safety-principles.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 2
- **Declared sources:** `WHO_MEDICATION_WITHOUT_HARM_2024` — Medication without harm: Policy brief (2024-03-07); `WHO_HIGH_RISK_MED_2019` — Medication safety in high-risk situations (2019-06-05); `NMCN_CODE` — Code of Professional Conduct for Nurses and Midwives in Nigeria (Current web edition; date to verify); `NAFDAC_ADVERSE_REACTION_REPORTING_2024` — Nigerian Guidelines for Detecting and Reporting of Adverse Reactions for Pharmaceutical Products and Medical Devices (2024-10-14)

#### 1. `med-system-stages` — mcq

**Prompt:** Medication safety is best understood as applying to:

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The whole medication-use process, including prescribing, dispensing, administration, monitoring and transitions"
    },
    {
      "id": "b",
      "text": "Administration only"
    },
    {
      "id": "c",
      "text": "The pharmacy only"
    },
    {
      "id": "d",
      "text": "The patient alone"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** Medication-related harm can arise at multiple points across the medication-use system and requires system-level safeguards.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `med-risk-factors` — multiple_select

**Prompt:** Which factors can contribute to medication-related harm? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Communication failures"
    },
    {
      "id": "b",
      "text": "Look-alike or sound-alike product risks"
    },
    {
      "id": "c",
      "text": "Workload and environmental distractions"
    },
    {
      "id": "d",
      "text": "Incomplete medication histories during transitions"
    },
    {
      "id": "e",
      "text": "A belief that experienced staff never make errors"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** WHO describes medication risks as involving medicines, people and system/work-environment factors.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `med-error-report` — true_false

**Prompt:** A medication error or suspected adverse drug reaction should be concealed if no immediate harm is noticed.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`, `NAFDAC_ADVERSE_REACTION_REPORTING_2024`

**Rationale to verify:** Do not conceal either event. Manage the patient's immediate needs and report medication errors through the facility's incident-reporting process. Report suspected adverse drug reactions through the applicable pharmacovigilance pathway, including NAFDAC's National Pharmacovigilance Centre, in line with current guidance.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `med-safety-domains` — matching

**Prompt:** Match each medication-safety concept with its focus.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "l1",
      "text": "Medication reconciliation"
    },
    {
      "id": "l2",
      "text": "High-alert safeguards"
    },
    {
      "id": "l3",
      "text": "Adverse reaction reporting"
    },
    {
      "id": "l4",
      "text": "Patient partnership"
    }
  ],
  "right_options": [
    {
      "id": "r1",
      "text": "Compare medication information across care transitions and resolve discrepancies"
    },
    {
      "id": "r2",
      "text": "Apply additional risk controls for medicines or situations with greater potential harm"
    },
    {
      "id": "r3",
      "text": "Report suspected harm or safety signals through approved systems"
    },
    {
      "id": "r4",
      "text": "Involve the patient in identity, allergy and medication-history checks"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** These are complementary safety practices across the medication-use process.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `unclear-med-order` — ordering

**Prompt:** Arrange the safest response when a medication order is incomplete or appears inconsistent.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "s1",
      "text": "Pause and do not administer on the basis of an unclear order"
    },
    {
      "id": "s2",
      "text": "Recheck the order and relevant patient information"
    },
    {
      "id": "s3",
      "text": "Contact the authorised prescriber or responsible clinician for clarification"
    },
    {
      "id": "s4",
      "text": "Proceed only when the order is clarified and all required checks are satisfied"
    }
  ]
}
```

**Declared references:** `WHO_MEDICATION_WITHOUT_HARM_2024`, `WHO_HIGH_RISK_MED_2019`, `NMCN_CODE`

**Rationale to verify:** An unclear or conflicting order must be resolved before proceeding. Never guess or alter a prescription independently.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] One qualified independent reviewer must verify all content and every answer key/distractor.
- [ ] Verify NAFDAC reporting pathways and current national pharmacovigilance guidance.
- [ ] Verify the current facility high-alert medication list before any examples are added.
- [ ] Review the boundary between nursing accountability and prescriber/pharmacist responsibilities.
- [ ] Ensure no drug-specific doses, routes or administration steps are included.

---

### Purpose of Patient Assessment

- **Package:** `content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `NMCN_CODE_OF_CONDUCT` — Code of Professional Conduct (date not stated); `STATPEARLS_NURSING_PROCESS` — Nursing Process (2023-04-10); `NICE_CG50` — Acutely ill adults in hospital: recognising and responding to deterioration (CG50) (2007-07-25); `OPENRN_NURSING_FUNDAMENTALS_2024` — Nursing Fundamentals, 2nd edition — Chapter 4: Nursing Process (2024)

#### 1. `assessment-purpose-mcq` — mcq

**Prompt:** What is the primary purpose of nursing assessment?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "To collect and analyse relevant information about the person's health and needs to guide nursing care"
    },
    {
      "id": "b",
      "text": "To independently confirm a medical diagnosis"
    },
    {
      "id": "c",
      "text": "To replace ongoing observation once admission is completed"
    },
    {
      "id": "d",
      "text": "To record vital signs without considering the patient's concerns"
    }
  ]
}
```

**Declared references:** `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT`

**Rationale to verify:** Assessment systematically collects information about the person's health and responses so nursing care can be planned and evaluated.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `subjective-objective-matching` — matching

**Prompt:** Match each assessment finding with the correct type of data.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "finding-1",
      "text": "The patient says, “I feel dizzy.”"
    },
    {
      "id": "finding-2",
      "text": "The recorded blood pressure is 88/54 mmHg."
    },
    {
      "id": "finding-3",
      "text": "The nurse observes increased work of breathing."
    }
  ],
  "right_options": [
    {
      "id": "subjective",
      "text": "Subjective data"
    },
    {
      "id": "objective",
      "text": "Objective data"
    }
  ]
}
```

**Declared references:** `STATPEARLS_NURSING_PROCESS`

**Rationale to verify:** Correctly distinguishing reported information from observed or measured findings improves assessment accuracy and documentation.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `assessment-data-sources-multiselect` — multiple_select

**Prompt:** Which are appropriate sources of nursing assessment information? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Interviewing the patient"
    },
    {
      "id": "b",
      "text": "Physical examination and observation"
    },
    {
      "id": "c",
      "text": "Reviewing relevant laboratory or diagnostic results"
    },
    {
      "id": "d",
      "text": "Assuming a finding based only on the patient's age"
    },
    {
      "id": "e",
      "text": "Treating an unverified opinion from an unrelated visitor as an established fact"
    }
  ]
}
```

**Declared references:** `STATPEARLS_NURSING_PROCESS`, `OPENRN_NURSING_FUNDAMENTALS_2024`

**Rationale to verify:** Assessment draws on more than one source; the nurse must collect and validate relevant information.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `informed-consent-true-false` — true_false

**Prompt:** A nurse should explain a proposed nursing intervention and obtain informed consent from an adult who can make the decision, while respecting the person's right to refuse.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NMCN_CODE_OF_CONDUCT`

**Rationale to verify:** Consent, autonomy and confidentiality are central professional duties in Nigerian nursing practice.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `nursing-process-ordering` — ordering

**Prompt:** Arrange the five steps of the nursing process in their usual sequence.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "planning",
      "text": "Planning"
    },
    {
      "id": "evaluation",
      "text": "Evaluation"
    },
    {
      "id": "assessment",
      "text": "Assessment"
    },
    {
      "id": "implementation",
      "text": "Implementation"
    },
    {
      "id": "diagnosis",
      "text": "Nursing diagnosis"
    }
  ]
}
```

**Declared references:** `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT`

**Rationale to verify:** The nursing process provides a systematic framework for planning, delivering and evaluating nursing care.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 6. `adult-acute-observations-multiselect` — multiple_select

**Prompt:** According to NICE CG50 for adults in acute hospital settings, which observations form the minimum set at initial assessment? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Heart rate"
    },
    {
      "id": "b",
      "text": "Respiratory rate"
    },
    {
      "id": "c",
      "text": "Systolic blood pressure"
    },
    {
      "id": "d",
      "text": "Level of consciousness"
    },
    {
      "id": "e",
      "text": "Oxygen saturation"
    },
    {
      "id": "f",
      "text": "Temperature"
    },
    {
      "id": "g",
      "text": "Daily body weight for every adult"
    },
    {
      "id": "h",
      "text": "Routine capillary blood glucose for every adult"
    }
  ]
}
```

**Declared references:** `NICE_CG50`

**Rationale to verify:** The question checks recognition of the minimum physiological observations listed by NICE for adult acute hospital initial assessment, while distinguishing that guidance from local Nigerian policy.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 7. `monitoring-plan-factors-mcq` — mcq

**Prompt:** When planning how often to repeat physiological observations for an adult in an acute hospital, which factors should be considered according to NICE CG50?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The patient's diagnosis, comorbidities and agreed treatment plan"
    },
    {
      "id": "b",
      "text": "A fixed interval that is identical for every patient"
    },
    {
      "id": "c",
      "text": "Only the time of day"
    },
    {
      "id": "d",
      "text": "The nurse's convenience rather than the patient's condition"
    }
  ]
}
```

**Declared references:** `NICE_CG50`

**Rationale to verify:** Monitoring frequency and observations should be individualised rather than applied as a fixed schedule to every patient.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 8. `assessment-validation-mcq` — mcq

**Prompt:** A patient reports severe dizziness, but the initial observation chart contains no corresponding note. What is the most appropriate nursing assessment action?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Clarify the patient's report, assess the patient and verify relevant findings"
    },
    {
      "id": "b",
      "text": "Ignore the report because it is not already on the chart"
    },
    {
      "id": "c",
      "text": "Document that the patient has no symptoms"
    },
    {
      "id": "d",
      "text": "Assume the patient is exaggerating"
    }
  ]
}
```

**Declared references:** `STATPEARLS_NURSING_PROCESS`, `OPENRN_NURSING_FUNDAMENTALS_2024`

**Rationale to verify:** Unexpected or inconsistent assessment data should be checked before they are used to guide care.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 9. `ongoing-assessment-multiselect` — multiple_select

**Prompt:** Which situations call for the nurse to reassess the patient as part of ongoing assessment? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The patient's condition changes."
    },
    {
      "id": "b",
      "text": "After a nursing intervention, to evaluate the patient's response."
    },
    {
      "id": "c",
      "text": "New relevant assessment information becomes available."
    },
    {
      "id": "d",
      "text": "Only when the patient is first admitted."
    },
    {
      "id": "e",
      "text": "Whenever the nurse has spare time, regardless of the patient's monitoring plan."
    }
  ]
}
```

**Declared references:** `STATPEARLS_NURSING_PROCESS`, `NMCN_CODE_OF_CONDUCT`, `OPENRN_NURSING_FUNDAMENTALS_2024`

**Rationale to verify:** Nursing assessment is ongoing. Reassessment is needed when the patient's condition changes, after an intervention to evaluate the response, and when new relevant information becomes available.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 10. `assessment-confidentiality-tf` — true_false

**Prompt:** Patient assessment information should only be shared with people who have a legitimate care-related or other lawful need to know, in accordance with applicable policy and law.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `NMCN_CODE_OF_CONDUCT`

**Rationale to verify:** Confidentiality is a professional obligation when collecting, documenting and communicating patient information.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Verify that NMCN ethical statements accurately reflect the current official Code.
- [ ] Confirm that the nursing-process terminology aligns with the current NMCN-approved curriculum and local teaching standards.
- [ ] Confirm that the NICE CG50 observations are clearly labelled as UK adult acute-hospital guidance and are not presented as Nigerian national policy.
- [ ] Check that all patient-centred, consent and confidentiality statements are appropriately qualified for emergencies and applicable law.
- [ ] Verify every answer key and distractor independently before publication.
- [ ] Confirm the Open RN source is used only for general assessment principles and not as Nigerian scope-of-practice or facility policy.

---

### Temperature and Pulse

- **Package:** `content/drafts/foundations-realm/vital-signs-patient-assessment/level-02-temperature-and-pulse.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `OPENRN_NURSING_SKILLS_2023` — Nursing Skills, 2nd edition — Chapter 1: General Survey (2023); `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS` — Fundamentals of Nursing — Section 7.2: How to Perform Vital Signs (2023)

#### 1. `temperature-route-documentation-mcq` — mcq

**Prompt:** A nurse records a patient's temperature. Which additional detail is essential for interpreting the measurement correctly?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The route or site used to obtain the temperature"
    },
    {
      "id": "b",
      "text": "The brand colour of the nurse's uniform"
    },
    {
      "id": "c",
      "text": "The patient's preferred meal"
    },
    {
      "id": "d",
      "text": "The room number only"
    }
  ]
}
```

**Declared references:** `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`

**Rationale to verify:** Different measurement routes can produce different readings, so the route is needed to interpret and compare results appropriately.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `temperature-method-selection-factors-multiselect` — multiple_select

**Prompt:** Which factors should be considered when selecting a temperature measurement method? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The patient's developmental age"
    },
    {
      "id": "b",
      "text": "The patient's ability to cooperate and level of consciousness"
    },
    {
      "id": "c",
      "text": "The patient's health status and relevant contraindications"
    },
    {
      "id": "d",
      "text": "The device instructions and facility policy"
    },
    {
      "id": "e",
      "text": "Which method is quickest for the nurse, regardless of patient factors"
    }
  ]
}
```

**Declared references:** `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`

**Rationale to verify:** The safest method depends on the individual patient and local policy rather than convenience alone.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `temperature-route-matching` — matching

**Prompt:** Match each temperature route with the site at which the measurement is obtained.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "oral",
      "text": "Oral"
    },
    {
      "id": "axillary",
      "text": "Axillary"
    },
    {
      "id": "tympanic",
      "text": "Tympanic"
    },
    {
      "id": "temporal",
      "text": "Temporal"
    }
  ],
  "right_options": [
    {
      "id": "mouth",
      "text": "Mouth"
    },
    {
      "id": "armpit",
      "text": "Axilla (armpit)"
    },
    {
      "id": "ear",
      "text": "Ear canal/tympanic membrane area"
    },
    {
      "id": "forehead",
      "text": "Forehead/temporal area"
    }
  ]
}
```

**Declared references:** `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`

**Rationale to verify:** Matching route names with their measurement sites reinforces accurate documentation and communication.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `temperature-unit-check-truefalse` — true_false

**Prompt:** Before documenting a digital temperature, the nurse should confirm whether the device is displaying degrees Celsius or Fahrenheit.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`

**Rationale to verify:** Confirming the displayed unit prevents recording a value under the wrong temperature scale.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `temperature-route-noninterchangeable-mcq` — mcq

**Prompt:** A patient's temperature was measured using the axillary route yesterday and the oral route today. What is the safest documentation approach?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Record each value with its actual route and compare them in clinical context"
    },
    {
      "id": "b",
      "text": "Change the earlier value by a fixed amount without an approved protocol"
    },
    {
      "id": "c",
      "text": "Remove the route from the record because both values are temperatures"
    },
    {
      "id": "d",
      "text": "Assume the readings are directly interchangeable"
    }
  ]
}
```

**Declared references:** `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`

**Rationale to verify:** Measurements obtained from different anatomical sites are not automatically interchangeable.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 6. `pulse-characteristics-multiselect` — multiple_select

**Prompt:** Which characteristics may be included when documenting a peripheral pulse assessment? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Rate"
    },
    {
      "id": "b",
      "text": "Rhythm"
    },
    {
      "id": "c",
      "text": "Force or volume"
    },
    {
      "id": "d",
      "text": "Equality between relevant corresponding sites"
    },
    {
      "id": "e",
      "text": "The patient's shoe size"
    }
  ]
}
```

**Declared references:** `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** A pulse assessment includes more than counting beats; rhythm, force and relevant equality are also considered.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 7. `radial-pulse-finger-technique-mcq` — mcq

**Prompt:** When assessing an appropriate adult patient's radial pulse, which technique is most appropriate?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Use the pads of the fingers with gentle pressure on the thumb side of the wrist"
    },
    {
      "id": "b",
      "text": "Use the thumb and press firmly until the pulse disappears"
    },
    {
      "id": "c",
      "text": "Press both carotid arteries at the same time"
    },
    {
      "id": "d",
      "text": "Place the fingers over the centre of the palm"
    }
  ]
}
```

**Declared references:** `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** The finger pads provide tactile sensitivity and excessive pressure can obliterate the arterial pulsation.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 8. `pulse-count-duration-truefalse` — true_false

**Prompt:** When a pulse rhythm is irregular or uncertain, counting for a full 60 seconds is recommended.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** A full 60-second count is recommended, especially when rhythm is irregular.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 9. `pulse-rhythm-ordering` — ordering

**Prompt:** Arrange the following actions in a safe sequence for a routine radial pulse assessment in an appropriate adult patient.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "explain",
      "text": "Explain the assessment and obtain cooperation"
    },
    {
      "id": "position",
      "text": "Position the patient comfortably and allow rest when clinically appropriate"
    },
    {
      "id": "locate",
      "text": "Locate the radial pulse with finger pads using gentle pressure"
    },
    {
      "id": "count",
      "text": "Count for a full 60 seconds and assess rhythm and force"
    },
    {
      "id": "document",
      "text": "Document the findings and relevant context"
    }
  ]
}
```

**Declared references:** `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** A systematic sequence supports accurate pulse assessment and documentation.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 10. `pulse-context-case-mcq` — mcq

**Prompt:** A stable adult patient has just walked briskly back from the bathroom. The nurse obtains a pulse reading that differs from the patient's documented resting baseline. What is the best next step when clinically appropriate?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Consider the recent activity, allow the patient to rest if safe, reassess and document the circumstances"
    },
    {
      "id": "b",
      "text": "Ignore the reading because activity always explains every change"
    },
    {
      "id": "c",
      "text": "Change the recorded value to match the previous baseline"
    },
    {
      "id": "d",
      "text": "Diagnose an arrhythmia from this single observation"
    }
  ]
}
```

**Declared references:** `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** Activity and emotional or physical stress can affect pulse; findings should be interpreted against the patient's baseline and condition.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 11. `pulse-rate-vs-heart-rate-matching` — matching

**Prompt:** Match each term with the description that best defines it.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "pulse",
      "text": "Peripheral pulse rate"
    },
    {
      "id": "heart",
      "text": "Auscultated heart rate"
    }
  ],
  "right_options": [
    {
      "id": "palpable",
      "text": "Number of palpable arterial pulsations counted per minute"
    },
    {
      "id": "auscultated",
      "text": "Number of heart beats heard per minute"
    }
  ]
}
```

**Declared references:** `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** A palpable pulse and an auscultated heart rate are related measurements but describe different observations.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 12. `temperature-pulse-documentation-case-multiselect` — multiple_select

**Prompt:** A nurse records a temperature and radial pulse during a routine assessment. Which documentation elements are appropriate? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Temperature value and unit"
    },
    {
      "id": "b",
      "text": "Temperature route or site"
    },
    {
      "id": "c",
      "text": "Pulse rate and rhythm, with force when assessed"
    },
    {
      "id": "d",
      "text": "Date and time, plus relevant circumstances"
    },
    {
      "id": "e",
      "text": "An invented normal value if the device reading seems unexpected"
    }
  ]
}
```

**Declared references:** `OPENSTAX_FUNDAMENTALS_VITAL_SIGNS`, `OPENRN_NURSING_SKILLS_2023`

**Rationale to verify:** Good documentation preserves measurement method, unit, site and clinical context for interpretation and continuity of care.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Confirm that every temperature route, device instruction and patient-selection statement is current and appropriate to Nigerian institutional practice.
- [ ] Confirm that no universal temperature range, fever definition or route correction has been implied without a jurisdiction-appropriate source.
- [ ] Verify pulse assessment technique, full 60-second count, rhythm/force terminology and age-appropriate site selection against current nursing standards and local policy.
- [ ] Ensure the CHPRBN National Standing Orders are described only as a CHEW-specific national reference, not an NMCN nursing procedure standard.
- [ ] Verify every question, distractor, explanation and private answer key independently.
- [ ] Confirm the material distinguishes knowledge testing from observed practical competency assessment.
- [ ] Check that any concerning clinical finding is directed to local escalation policy and is not managed by a game score or isolated numerical threshold.

---

### Respiration, Blood Pressure and Oxygenation

- **Package:** `content/drafts/foundations-realm/vital-signs-patient-assessment/level-03-respiration-blood-pressure-oxygenation.json`
- **Declared status:** draft / not_published / not_submitted
- **Required reviewers:** 1
- **Declared sources:** `OPENSTAX_VITAL_SIGNS_2023` — Fundamentals of Nursing — Section 7.2: How to Perform Vital Signs (2023); `OPENRN_RESPIRATORY_ASSESSMENT_2021` — Nursing Skills — Chapter 10: Respiratory Assessment (2021); `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011` — Pulse Oximetry Training Manual (2011); `FDA_PULSE_OXIMETER_ACCURACY` — Pulse Oximeters (Updated 2025-01-07)

#### 1. `resp-observation-multiselect` — multiple_select

**Prompt:** Which features should be included when observing a patient's breathing? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Rate"
    },
    {
      "id": "b",
      "text": "Rhythm"
    },
    {
      "id": "c",
      "text": "Depth"
    },
    {
      "id": "d",
      "text": "Work of breathing"
    },
    {
      "id": "e",
      "text": "The colour of the bed linen"
    }
  ]
}
```

**Declared references:** `OPENRN_RESPIRATORY_ASSESSMENT_2021`

**Rationale to verify:** Respiratory assessment considers rate, rhythm, depth and effort, alongside the patient's overall condition.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 2. `resp-count-truefalse` — true_false

**Prompt:** When a respiratory rhythm is irregular or uncertain, counting for a full minute improves the completeness of the observation.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `OPENRN_RESPIRATORY_ASSESSMENT_2021`

**Rationale to verify:** A full-minute count helps capture irregular patterns rather than estimating from a shorter interval.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 3. `resp-distress-mcq` — mcq

**Prompt:** During routine observations, a patient develops new marked accessory muscle use and appears increasingly confused. What is the priority?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Complete the remaining routine observations before responding"
    },
    {
      "id": "b",
      "text": "Promptly assess the patient and activate the local escalation or emergency response pathway"
    },
    {
      "id": "c",
      "text": "Ask the patient to walk to see whether symptoms improve"
    },
    {
      "id": "d",
      "text": "Wait for the next scheduled observation round"
    }
  ]
}
```

**Declared references:** `OPENRN_RESPIRATORY_ASSESSMENT_2021`

**Rationale to verify:** New increased work of breathing and altered mental status may signal acute deterioration. Do not delay escalation for routine tasks.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 4. `resp-history-matching` — matching

**Prompt:** Match each reported symptom with the type of respiratory history information it provides.

**Options / matching / ordering / exercise data:**

```json
{
  "left_items": [
    {
      "id": "dyspnoea",
      "text": "Breathlessness"
    },
    {
      "id": "cough",
      "text": "Cough"
    },
    {
      "id": "sputum",
      "text": "Sputum production"
    },
    {
      "id": "chest",
      "text": "Chest discomfort"
    }
  ],
  "right_options": [
    {
      "id": "breath",
      "text": "Sensation of difficult or uncomfortable breathing"
    },
    {
      "id": "coughing",
      "text": "Ask about onset, duration and triggers of coughing"
    },
    {
      "id": "phlegm",
      "text": "Ask whether material is produced and its characteristics"
    },
    {
      "id": "pain",
      "text": "Clarify location, onset and relationship to breathing"
    }
  ]
}
```

**Declared references:** `OPENRN_RESPIRATORY_ASSESSMENT_2021`

**Rationale to verify:** A focused respiratory history includes breathlessness, cough, sputum and chest discomfort, with follow-up questions about onset and context.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 5. `bp-cuff-mcq` — mcq

**Prompt:** A blood pressure cuff is too small for the patient's arm. What is the likely effect on the reading?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "It may produce a falsely high reading"
    },
    {
      "id": "b",
      "text": "It always produces a falsely low reading"
    },
    {
      "id": "c",
      "text": "It has no effect"
    },
    {
      "id": "d",
      "text": "It measures oxygen saturation instead"
    }
  ]
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`

**Rationale to verify:** An undersized cuff can produce a falsely high blood pressure measurement. Select the cuff using the appropriate size guidance.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 6. `bp-position-multiselect` — multiple_select

**Prompt:** Which actions support accurate routine blood pressure measurement? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Support the patient's arm at heart level"
    },
    {
      "id": "b",
      "text": "Use a cuff of appropriate size"
    },
    {
      "id": "c",
      "text": "Place the cuff over thick clothing"
    },
    {
      "id": "d",
      "text": "Keep the patient quiet during measurement"
    },
    {
      "id": "e",
      "text": "Support the patient's back and feet"
    }
  ]
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`

**Rationale to verify:** Position, appropriate cuff size and a quiet measurement environment support accuracy. Avoid measuring over clothing.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 7. `bp-ordering` — ordering

**Prompt:** Arrange these preparation steps for a routine seated blood pressure measurement in a suitable adult patient.

**Options / matching / ordering / exercise data:**

```json
{
  "items": [
    {
      "id": "check",
      "text": "Check for contraindications and choose an appropriate arm and cuff"
    },
    {
      "id": "position",
      "text": "Position the patient with back and feet supported and arm at heart level"
    },
    {
      "id": "place",
      "text": "Place the correctly sized cuff on the bare upper arm as directed"
    },
    {
      "id": "measure",
      "text": "Obtain the reading using the approved device technique"
    },
    {
      "id": "record",
      "text": "Document the result, time and relevant context"
    }
  ]
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`

**Rationale to verify:** Prepare the patient and equipment, position the arm and cuff correctly, obtain the measurement and document the result. Follow local protocol for contraindications and exceptions.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 8. `bp-manual-mcq` — mcq

**Prompt:** During manual adult blood pressure measurement, which Korotkoff sound identifies the systolic pressure?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "The first clearly heard sound as cuff pressure is released"
    },
    {
      "id": "b",
      "text": "The disappearance of all sounds"
    },
    {
      "id": "c",
      "text": "The loudest sound only"
    },
    {
      "id": "d",
      "text": "A sound heard before the cuff is inflated"
    }
  ]
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`

**Rationale to verify:** The first clearly heard Korotkoff sound during gradual cuff deflation is used to identify systolic pressure in the standard adult method.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 9. `spo2-limit-truefalse` — true_false

**Prompt:** A pulse oximeter reading alone is sufficient to rule out respiratory deterioration when the patient appears acutely unwell.

**Options / matching / ordering / exercise data:**

```json
{}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011`

**Rationale to verify:** Pulse oximetry is an estimate and does not replace assessment of work of breathing, mental status, symptoms and overall clinical condition.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 10. `spo2-artifact-multiselect` — multiple_select

**Prompt:** Which factors may interfere with a finger pulse oximeter reading? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Patient movement"
    },
    {
      "id": "b",
      "text": "Cold extremities or poor peripheral perfusion"
    },
    {
      "id": "c",
      "text": "Nail polish or artificial nails"
    },
    {
      "id": "d",
      "text": "A correctly positioned probe with a stable signal"
    },
    {
      "id": "e",
      "text": "A loose or poorly positioned probe"
    },
    {
      "id": "f",
      "text": "Skin pigmentation may affect the accuracy of some pulse oximeters"
    }
  ]
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011`, `FDA_PULSE_OXIMETER_ACCURACY`

**Rationale to verify:** Movement, poor perfusion, cold extremities, nail products, probe fit/position and skin pigmentation can affect signal quality or accuracy. FDA notes ongoing concerns about reduced accuracy in people with darker skin pigmentation. Confirm the probe and assess the patient; do not rely on the displayed value alone.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 11. `spo2-vs-ventilation-mcq` — mcq

**Prompt:** Which statement best describes what a standard pulse oximeter measures?

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "It estimates peripheral oxygen saturation"
    },
    {
      "id": "b",
      "text": "It directly measures carbon dioxide removal"
    },
    {
      "id": "c",
      "text": "It diagnoses the cause of breathlessness"
    },
    {
      "id": "d",
      "text": "It measures blood pressure"
    }
  ]
}
```

**Declared references:** `OPENSTAX_VITAL_SIGNS_2023`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011`

**Rationale to verify:** Pulse oximetry estimates peripheral oxygen saturation. It does not measure ventilation or carbon dioxide and cannot identify the cause of symptoms.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

#### 12. `integrated-case-multiselect` — multiple_select

**Prompt:** A patient reports worsening breathlessness. The displayed oxygen saturation appears unchanged from an earlier reading, but the patient is now using accessory muscles and is less alert. Which responses are appropriate? Select all that apply.

**Options / matching / ordering / exercise data:**

```json
{
  "options": [
    {
      "id": "a",
      "text": "Assess the patient promptly and do not rely on the monitor alone"
    },
    {
      "id": "b",
      "text": "Follow the local escalation or emergency response pathway"
    },
    {
      "id": "c",
      "text": "Check the probe and signal when this can be done without delaying care"
    },
    {
      "id": "d",
      "text": "Assume the unchanged reading proves the patient is stable"
    },
    {
      "id": "e",
      "text": "Document the assessment and actions taken"
    }
  ]
}
```

**Declared references:** `OPENRN_RESPIRATORY_ASSESSMENT_2021`, `WHO_PULSE_OXIMETRY_TRAINING_MANUAL_2011`

**Rationale to verify:** Clinical deterioration can occur despite an apparently unchanged monitor value. Assess the patient, escalate promptly, check measurement quality without delaying care and document.

**Reviewer finding:** [ ] Supported  [ ] Revise  [ ] Unsupported  [ ] Escalate  
**Question-level comment:** record in protected review workflow.

**Package review checks**

- [ ] Verify respiratory assessment and signs of deterioration against current Nigerian institutional guidance.
- [ ] Verify blood pressure cuff sizing, patient positioning, contraindications and manual measurement technique against current guidance.
- [ ] Verify pulse oximetry limitations and ensure the content does not imply that SpO2 measures ventilation or rules out deterioration.
- [ ] Do not add universal numerical thresholds or oxygen targets without current jurisdiction-appropriate sources and qualified reviewer approval.
- [ ] Verify every question, distractor, rationale and private answer key independently.
- [ ] Confirm that the content separates knowledge assessment from observed practical competency assessment.

---

## Calculation exercise review protocol

For each of the ten simulation-only calculation items: independently recompute without using the stored scoring key; show units at every step; confirm conversion factors; verify the requested output unit; test rounding/tolerance behavior in the evaluator; confirm no actual drug/patient or clinical administration instruction is implied. The drop-rate exercise supplies its own fictional training factor; never substitute a real giving-set factor. Any ambiguity or mismatch is a stop-and-revise finding. Keep the answer key private.

## Release decision record

Record package version/hash, reviewer identity and verified qualification, author-conflict check, exact source clauses and SOP versions, all question-level findings, private-key check, overall decision (accept/revise/reject), required corrections and timestamp in the protected review workflow. Publisher release is a separate authorised human action after all required reviews.

**Completion of this document does not approve content.**


## National-source-first audit update — 2026-12-12

The question-by-question audit is recorded in `docs/FOUNDATIONS_NATIONAL_SOURCE_QUESTION_AUDIT.md`. It covers all 105 standalone questions across 12 levels, all eight case decisions and all ten Foundations Guardian questions. This handover is updated to use that audit as the reviewer-facing source-disposition register.

### National evidence hierarchy and scope
- FMoH/NCDC Nigerian IPC Manual (September 2021): national IPC baseline; the manual's own review interval fell due around September 2024. NCDC's current catalogue listing does not establish formal revalidation. Verify current status and exact printed sections before sign-off.
- FMoH National Laboratory Quality Management System Guideline (First Edition, October 2025): official national source lead for laboratory pre-analytical procedures, specimen handling/transport and acceptance/rejection. Its PDF was not text-inspected here; exact clauses/pages remain required.
- FMoH National Laboratory Biosafety and Biosecurity Guideline (First Edition, March 2026): national laboratory biosafety, specimen packaging/transport and laboratory waste scope. Do not treat it as a general ward nursing or medication SOP.
- National Health Act 2014: record existence, confidentiality/lawful disclosure and integrity only; it does not prescribe detailed nursing charting conventions.
- NMCN Code: professional accountability, consent, patient rights and confidentiality; verify current edition and exact clauses.
- NAFDAC 2024 ADR reporting guideline: suspected adverse drug reaction pharmacovigilance; keep separate from facility medication-error incident reporting.
- WHO and US educational texts remain supplementary, not Nigerian national policy. NICE CG50 remains England/UK guidance and must not be used as a Nigerian escalation threshold/pathway.

### Content revisions already made in draft packages
1. Level 7 Patient Identification and Preparation: removed the uninspected FMoH 2024 policy citation from question-level references. Reworded the lesson to defer to current facility-approved identifiers and explicitly avoid claiming a universal national identifier count. The exact bedside identifier set and discrepancy workflow remain evidence-blocked.
2. Level 8 Specimen Collection Fundamentals: removed the uninspected FMoH 2024 policy citation; added FMoH 2025 laboratory QMS reference; narrowed identification language to the receiving laboratory's approved procedure. The 2025 PDF still needs exact clause/page inspection.
3. Level 9 Documentation and Patient Comfort: removed the uninspected FMoH 2024 policy citation; narrowed statutory claims to National Health Act record integrity, confidentiality and lawful access. Detailed charting, correction and escalation procedures defer to current facility policy.
4. Case 05 identity discrepancy: replaced the uninspected FMoH policy as a direct citation with NMCN professional context and an explicit evidence-gap rationale. The scored decision remains blocked pending a directly applicable Nigerian source or current facility policy.
5. Foundations Guardian boss battle: added FMoH 2025 laboratory QMS and 2026 laboratory biosafety references to the relevant specimen workflow questions.

### Mandatory reviewer handling
- Do not mark any item supported solely because a national source appears in its reference list. Check the exact passage, population, setting, date and scope.
- Questions relying on FMoH 2024 Patient Safety Policy remain blocked until its actual PDF is retrieved and exact clauses verified.
- Vital-sign technique and acute deterioration items currently rely substantially on supplementary educational sources; verify Nigerian national oxygen guidance where relevant, but do not infer that it supports every vital-sign or escalation claim.
- Medication order checks, high-alert lists, dose/infusion rounding and nurse administration workflows remain blocked where they require a facility medication policy. No local SOP request is a prerequisite to continuing source research, but no facility-specific workflow may be invented.
- Reconcile any revised public prompt, options or rationale with the protected answer-key overlay before future import. No answer-key overlay has been altered by these documentation/content edits.
- Clinical reviewer decisions, dosage independent calculations, private answer-key verification and publication gates remain outstanding.

