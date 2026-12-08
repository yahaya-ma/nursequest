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
| `image_identification` | Not enabled | Not enabled | Must receive a separately designed image-item evaluator |

Calculation tolerance defaults to zero, must be non-negative and bounded, and is expressed in the same unit as the answer key. No automatic unit conversion is performed. Content authors must normalize the expected value and specify the exact unit. The evaluator currently awards all-or-nothing scores (100 or 0); partial credit is not implemented.

The database submission function rejects malformed format responses and does not enable clinical-case or image-identification scoring merely because those format names exist in the catalogue. Do not publish content in a format until its learner interaction, evaluator, and automated tests are all implemented.

## Submission

The browser sends only the content version ID, learner response, a fresh client submission UUID, and optional learning-session ID to the authenticated server function. The server verifies publication state, reads the private key, evaluates the answer, persists the attempt, awards the configured XP, and updates the local-day streak. Retrying the same submission UUID returns the original result and does not award duplicate XP.

## Safety

- No question is publishable until clinical review and publisher approval have occurred.
- Never put patient-identifying information in cases or learner submissions.
- Dosage calculations, emergency care, resuscitation, invasive procedures and other high-risk material require specialist review and independently verified calculations.
- Game results measure learning activity, not procedural competence.
