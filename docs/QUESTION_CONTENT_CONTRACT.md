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

For multi-select, matching, ordering, calculation, clinical-case and image-identification formats, the answer shape and normalization rules must be specified and tested for that format before the format is enabled for published content. The current evaluator uses strict PostgreSQL JSONB equality; it does not yet implement partial credit, numeric tolerance, unit conversion, or unordered-set normalization.

## Submission

The browser sends only the content version ID, learner response, a fresh client submission UUID, and optional learning-session ID to the authenticated server function. The server verifies publication state, reads the private key, evaluates the answer, persists the attempt, awards the configured XP, and updates the local-day streak. Retrying the same submission UUID returns the original result and does not award duplicate XP.

## Safety

- No question is publishable until clinical review and publisher approval have occurred.
- Never put patient-identifying information in cases or learner submissions.
- Dosage calculations, emergency care, resuscitation, invasive procedures and other high-risk material require specialist review and independently verified calculations.
- Game results measure learning activity, not procedural competence.
