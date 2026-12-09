# Question Content Contract

**Status:** Draft implementation contract. It is not clinical approval or permission to publish content.

## Storage and publication

- A question is a `content_items` row with `item_type = 'question'`.
- Its learner-visible prompt and options live in the immutable `content_versions.content_json` document.
- Its correct answer lives only in `question_answer_keys.answer_key`. Never include the answer, scoring rules, or hidden rationale in learner-facing JSON.
- A version must be `published`, and its quest, level, region, and world must also be published before the learner can retrieve or submit it.
- Each published version must have a non-empty `question_format` matching the supported database enum and an answer-key record with an `answer` member and an explicit `evaluator_version`.
- Clinical references and review decisions must be attached through the existing content-review workflow before publication.

## Learner-facing JSON shape

```json
{
  "schema_version": 1,
  "question_format": "mcq",
  "prompt": "Question text",
  "options": [
    { "id": "a", "text": "Option A" },
    { "id": "b", "text": "Option B" }
  ],
  "explanation": "Reviewed explanation shown after submission"
}
```

The exact fields vary by format. Do not send private answer keys or scoring rules to the browser.

## Private answer-key shape

```json
{
  "answer": "b"
}
```

The server evaluator contract is versioned and format-specific:

| Format | Learner response `answer` | Private answer key `answer` | Evaluation |
| --- | --- | --- | --- |
| `mcq` | One option ID string | One option ID string | Exact ID match |
| `true_false` | `"true"` or `"false"` | Same string | Exact boolean-string match |
| `multiple_select` | Array of option ID strings | Array of option ID strings | Exact set match; order ignored; duplicates rejected |
| `matching` | Object mapping each left-item ID to a right-item ID | Same mapping | Exact JSON object match; object key order is irrelevant |
| `ordering` | Array of item IDs in selected order | Array of item IDs in correct order | Exact sequence match; order matters |
| `calculation` | `{"value": number, "unit": "unit-id"}` | Same shape | Same unit required; absolute numeric tolerance may be configured privately with `scoring_rules.absolute_tolerance` |
| `clinical_case` | Not enabled | Not enabled | Must receive a separately designed case/sequence evaluator |
| `image_identification` | One option ID string | One option ID string | Exact option ID match; server verifies HTTPS image URL, alt text, source, licence and that the submitted ID exists in the public options |

Calculation tolerance defaults to zero, must be non-negative and bounded, and is expressed in the same unit as the answer key. No automatic unit conversion is performed. Content authors must normalize the expected value and specify the exact unit. The evaluator currently awards all-or-nothing scores (100 or 0); partial credit is not implemented.

The database submission function rejects malformed format responses and does not enable clinical-case or image-identification scoring merely because those format names exist in the catalogue. Do not publish content in a format until its learner interaction, evaluator, and automated tests are all implemented.

## Submission

The browser sends only the content version ID, learner response, a fresh client submission UUID, and optional learning-session ID to the authenticated server function. The server verifies publication state, reads the private key, evaluates the answer, persists the attempt, awards the configured XP, and updates the local-day streak. Retrying the same submission UUID returns the original result and does not award duplicate XP.

## Safety

- No question is publishable until clinical review and publisher approval have occurred.
- Never put patient-identifying information in cases or learner submissions.
- Dosage calculations, emergency care, resuscitation, invasive procedures and other high-risk material require specialist review and independently verified calculations.
- Game results measure learning activity, not procedural competence.


## Structured clinical case bundles (initial player support)

The database already supports `content_items.item_type = 'clinical_case'`. The learner route and player now support a structured, learner-visible case brief as a distinct content item. A case brief is a context-setting item, not a scored question.

Learner-visible case brief shape:

```json
{
  "schema_version": 1,
  "title": "Case title",
  "case_summary": "Short de-identified scenario summary.",
  "patient_context": "Relevant age band and non-identifying context only.",
  "presenting_concern": "The reason for presentation, using de-identified wording.",
  "history": ["Relevant history item"],
  "assessment_findings": [
    { "label": "Finding", "value": "Observed or reported value" }
  ],
  "case_safety_note": "Use local policy and supervision; this case is educational."
}
```

Case decision points must be authored as separate required `question` items in the same quest and use one of the six enabled formats (MCQ, true/false, multiple-select, matching, ordering or calculation). Each decision point receives its own private answer key and is evaluated by the existing server-side evaluator. Do not set `question_format = clinical_case`; that evaluator remains disabled. A future multi-stage adaptive case requiring branching, partial credit or sequential state needs a separately specified server-side evaluator and migration before use.

Never include real patient identifiers, dates that could identify a patient, facility identifiers, photographs of real patients, or rare combinations of details that could permit re-identification. Use fictional/composite cases and label them as educational simulations. A case brief alone does not award XP or count as a required scored question; its linked required decision questions determine quest completion.


## Image-identification question contract

Learner-visible JSON uses a distinct `question_format: "image_identification"` and must include:

```json
{
  "schema_version": 1,
  "question_format": "image_identification",
  "prompt": "Identify the structure shown.",
  "image": {
    "url": "https://approved-source.example/image.jpg",
    "alt_text": "Concise educational description of the image",
    "source": "Issuing organization or repository",
    "license": "CC BY 4.0",
    "attribution": "Creator or required attribution"
  },
  "options": [
    { "id": "a", "text": "Option A" },
    { "id": "b", "text": "Option B" }
  ],
  "explanation": "Reviewed explanation."
}
```

The correct option ID exists only in the private answer key. The server evaluator checks that the response is a string option ID, that the image metadata is present and uses HTTPS, and that the submitted ID exists in the learner-visible option list before comparing it with the private answer key. Invalid option IDs are rejected rather than recorded as incorrect attempts.

Draft validation requires a valid HTTPS URL, descriptive alternative text, source, licence and at least two labelled options. The learner route rejects non-HTTPS URLs and URLs containing embedded credentials. The player displays source/licence attribution and accessible alternative text.

Use only images with explicit reuse permission suitable for the intended distribution. Record exact creator, source URL and licence terms in the content references/attribution. Do not use patient photographs, identifiable clinical records, copyrighted textbook images without permission, or images whose provenance/licence cannot be verified. Do not treat an automated image label as clinical review. Clinical image-identification content must be reviewed by qualified clinicians before publication.
