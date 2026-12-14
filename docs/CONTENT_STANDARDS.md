# Clinical Content Standards

## Governance lifecycle
Every clinical learning item follows: **Draft → Clinically Reviewed → Published**. AI may assist drafting but must never approve or publish content.

## Quality requirements
- Use authoritative, current references and jurisdiction-appropriate guidance.
- Give extra scrutiny to medication calculations/doses, emergency protocols, resuscitation and invasive procedures.
- Record references and review metadata for published content.
- Ensure question stems, options, keys and rationales are coherent, unambiguous and aligned with the lesson.
- Use appropriate visuals with clear educational purpose and source/rights checks.
- Provide a visible mechanism for learners to report suspected errors.

## Safety boundaries
NurseQuest is an educational tool, not a substitute for clinical supervision, professional judgement or institutional protocols. Game scores do not demonstrate clinical competence. Distinguish theoretical knowledge from procedures formally assessed by qualified clinical assessors.


## Enforced authoring and release workflow

The database workflow implements the lifecycle as:

**Draft → In Review → Reviewed → Published**

- Content editors create draft quests, items, versions and reference records through role-checked server functions.
- Every content version must cite at least one HTTPS clinical reference with issuing organization and jurisdiction.
- Question answer keys are stored separately from learner-visible content and remain private.
- Supported scored formats: MCQ, true/false, multiple-select, matching, ordering, calculation and image-identification. Structured clinical case briefs are non-scored context items; adaptive clinical-case scoring remains disabled. Image-identification requires HTTPS image provenance, alt text, source and licence metadata, a dedicated learner interaction and server-side option validation.
- Content editors submit their own drafts for review. Clinical reviewers cannot approve content they authored.
- Every content type requires one qualified independent clinical reviewer. Medication Safety Fundamentals content, calculations and high/critical-risk content require specialist competence and heightened scrutiny, not a second reviewer.
- Reviewer decisions are append-only. Changes requested or rejected content must be revised as a new version; prior decisions are preserved.
- Only a publisher or administrator can publish a reviewed latest version. A separate level-bundle release verifies that every quest has content, a required question, published current versions and private answer keys.
- AI can assist drafting and validation but cannot create reviewer decisions or invoke publisher permissions on its own.

## Reviewer responsibilities

Reviewers must independently verify clinical correctness, scope, rationale, answer key, distractors, terminology, reference currency, jurisdictional fit and patient-safety implications. Medication doses, calculations, emergency care, resuscitation and invasive procedures require additional scrutiny and relevant specialist competence under the implemented one-reviewer policy.

A passing automated schema or database test is not a clinical review. No content should be published until qualified human reviewers have approved it.


## Staff operations

The `/staff` workbench exposes functions according to the signed-in user's active roles. Database functions independently re-check permissions, so hiding a form is not treated as a security boundary.

- Editors create draft quests, items, references and content versions, then submit their own drafts.
- Reviewers inspect the complete review packet, including private answer key and scoring rules, and record one independent decision per version.
- Publishers publish reviewed versions and complete level bundles.
- Administrators manage staff roles; the first administrator must be bootstrapped by the project owner using `STAFF_ROLE_BOOTSTRAP.md`.
- A reviewer must not review content they authored, even if they hold multiple roles.
- Role assignment is not proof of qualification. Only appropriately qualified and delegated clinicians should receive clinical reviewer authority.


## Public repository and private scoring separation

The repository is public. Commit only learner-visible draft content, rationales, source metadata and review checklists. Never commit `answer_key`, `scoring_rules`, correct-answer maps, private reviewer credentials or learner data. Private answer keys and scoring rules belong only in the protected Supabase `question_answer_keys` table, accessed through the role-checked workbench/reviewer packet functions.

The first Foundations Realm draft package is at `content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json`. It contains seven draft questions in five implemented formats. Its source notes distinguish NMCN Nigerian professional guidance, general nursing education references and NICE UK adult acute-care guidance. This package is not clinically reviewed or published.


## Structured educational case briefs

- Use fictional or composite adult/pediatric cases, clearly labelled as educational simulations.
- A case brief is context only: concise summary, non-identifying context, presenting concern, relevant history, available assessment findings and an explicit safety note.
- Never use actual patient records, names, initials, exact dates, facility names, photographs or combinations of rare details that could identify a person.
- Each decision point must be a separate question item with its own references, private answer key and existing server-side evaluator. A case brief itself is not scored.
- Do not author adaptive branching, diagnosis claims outside nursing scope, medication doses, emergency algorithms or procedural steps without a separate approved design and qualified specialist review.
- Case content remains draft until the required independent clinical review and publisher approval are recorded.


## Image source and licensing requirements

- Use images only when the source and licence/permission are explicit and suitable for public educational redistribution.
- Preserve creator, original source URL, licence name/version and attribution requirements.
- Require descriptive alternative text; never use the answer itself as alt text when it would reveal the assessment answer.
- Do not use real patient photographs, identifiable records, copyrighted textbook/website images without permission, or generated anatomy/diagnostic images as authoritative clinical evidence.
- Automated schema, URL and evaluator tests do not establish image rights or clinical accuracy. A qualified reviewer must verify both before publication.
