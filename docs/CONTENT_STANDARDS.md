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
- Supported question formats at this stage: MCQ, true/false, multiple-select, matching, ordering and calculation. Clinical-case and image-identification authoring remain disabled until their dedicated player and evaluator exist.
- Content editors submit their own drafts for review. Clinical reviewers cannot approve content they authored.
- Routine content requires one independent approval. Medication Safety Fundamentals content, calculations and high/critical-risk content require two distinct clinical reviewers.
- Reviewer decisions are append-only. Changes requested or rejected content must be revised as a new version; prior decisions are preserved.
- Only a publisher or administrator can publish a reviewed latest version. A separate level-bundle release verifies that every quest has content, a required question, published current versions and private answer keys.
- AI can assist drafting and validation but cannot create reviewer decisions or invoke publisher permissions on its own.

## Reviewer responsibilities

Reviewers must independently verify clinical correctness, scope, rationale, answer key, distractors, terminology, reference currency, jurisdictional fit and patient-safety implications. Medication doses, calculations, emergency care, resuscitation and invasive procedures require additional scrutiny and two independent reviewers under the implemented rules.

A passing automated schema or database test is not a clinical review. No content should be published until qualified human reviewers have approved it.


## Staff operations

The `/staff` workbench exposes functions according to the signed-in user's active roles. Database functions independently re-check permissions, so hiding a form is not treated as a security boundary.

- Editors create draft quests, items, references and content versions, then submit their own drafts.
- Reviewers inspect the complete review packet, including private answer key and scoring rules, and record one independent decision per version.
- Publishers publish reviewed versions and complete level bundles.
- Administrators manage staff roles; the first administrator must be bootstrapped by the project owner using `STAFF_ROLE_BOOTSTRAP.md`.
- A reviewer must not review content they authored, even if they hold multiple roles.
- Role assignment is not proof of qualification. Only appropriately qualified and delegated clinicians should receive clinical reviewer authority.
