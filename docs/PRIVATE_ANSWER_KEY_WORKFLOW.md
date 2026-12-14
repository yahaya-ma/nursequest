# Private Foundations Answer-Key Workflow

Private answer keys and scoring rules are deliberately excluded from `content/drafts/` and the public repository.

## Generate empty templates for all 20 packages

From the repository root, run this once. It creates 12 level overlays and eight case overlays under the gitignored private directory. It refuses to overwrite an existing file.

```powershell
npm run generate:foundations-private-overlays
```

To generate a template for just one package and print it to the terminal instead:

```powershell
New-Item -ItemType Directory -Force content/private | Out-Null
node scripts/generate-private-answer-key-template.mjs "content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json" > "content/private/level-01-purpose-of-patient-assessment.json"
```

For a clinical case, pass its case package path instead. The generator creates one empty entry for each question or decision-point slug. It does not infer answers.

## Complete the overlay

The generated file has this structure:

```json
{
  "schema_version": 1,
  "package_slug": "package-slug",
  "answer_keys": {
    "exact-question-slug": {
      "answer_key": {},
      "scoring_rules": {}
    }
  }
}
```

A qualified content author must complete every `answer_key` using the source package, its cited references and the selected evaluator's required answer schema. Scoring rules must be explicit where the evaluator requires them. Empty answer keys are rejected.

Before importing, validate the completed overlay locally against its public package:

```powershell
node scripts/validate-private-answer-key-overlays.mjs "content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json" "content/private/foundations-realm/level-01-purpose-of-patient-assessment.private-overlay.json"
```

The validator checks package identity, exact scored-item coverage, unknown/missing slugs, option IDs, multiple-select uniqueness, complete matching maps, complete ordering permutations, calculation units and tolerance bounds. It is a structural check only: it cannot establish that a clinical answer is correct, safe or adequately referenced. The database applies its own authoritative format checks during import.

### Expected answer-key shapes for the current Foundations formats

Use the exact option/item IDs from each learner-visible question. These are data-shape examples only, not clinical answers.

| Format | `answer_key` example | Validation expectation |
|---|---|---|
| MCQ | `{"answer":"option-id"}` | One existing option ID. |
| True/false | `{"answer":"true"}` | The value is the string `"true"` or `"false"`. |
| Multiple-select | `{"answer":["option-a","option-c"]}` | Non-empty array of unique existing option IDs; exact set matching. |
| Matching | `{"answer":{"left-a":"right-2","left-b":"right-1"}}` | Every left-item ID maps to a valid right-option ID. |
| Ordering | `{"answer":["step-2","step-1","step-3"]}` | Every item ID appears exactly once in the intended order. |

For the current 95-question Foundations bank, these are the five formats present in the public packages. Do not add numeric tolerances, partial-credit behavior or alternate accepted answers unless the selected evaluator explicitly supports them and the qualified author documents the rationale in `scoring_rules`. The current package bank does not include dosage-calculation questions; do not invent calculation overlays.


## Import through the authenticated staff workbench

- Open **Content workbench** using an account with the content-editor role.
- Paste the unchanged public package JSON into the relevant package field.
- Paste its matching private overlay JSON into the private overlay field.
- Import one level package or one clinical-case package at a time.
- Confirm the success message and inspect the draft inventory before proceeding to another package.

The level-package importer creates its lesson and all scored questions in one database transaction. It safely reuses an existing lesson only when its learner-visible content matches the package, and reuses an existing question item only when its content, private key, scoring rules and required references match exactly. An existing unversioned question can receive its first version without creating a duplicate item. Repeating an identical import is a no-op. Conflicts require manual reconciliation. A failed question import rolls back the entire lesson/question bundle. Clinical case briefs and their decision-point questions are also created atomically by the case-bundle RPC. Each case package has an explicit `production_level_slug` in `content/import-maps/foundations-realm.json`; the importer must resolve exactly one quest matching both that level and its region. It must never choose an arbitrary first quest from a region containing several levels. Clinical-reference registration and quest mapping are separate idempotent preparation steps and may remain if a later content transaction fails.

## Security and review rules

- `content/private/` is gitignored. Never force-add it, commit it, upload it to a public issue, or paste its contents into public project documentation.
- Do not send private keys to learners or store them in learner-visible `content_json`.
- The import process creates draft content only. It does not submit, approve or publish.
- Medication-related packages must declare one qualified independent reviewer with medication-safety competence. The reviewer must be a real, qualified human independent of the author.
- The answer key and scoring rules must be included in the protected reviewer packet so reviewers can check the scoring logic as well as the visible question.
- An empty template is not evidence that an answer has been authored or clinically verified.
- Do not fabricate missing answers from intuition or use an AI-generated key as clinical approval.
