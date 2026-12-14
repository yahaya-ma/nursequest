# Clinical reviewer handoff — Foundations Guardian and Dosage Calculation Foundations

**Purpose:** Make the two new Foundations packages ready for qualified human review without fabricating clinical answers or bypassing the protected review workflow.

## Current state

- GitHub Actions CI run #495 passed both jobs on commit `f50b3296dbd1659cc21bc6b1175855a0b1bcf458`.
- The reviewer workbench already exists in the application. It displays content versions only after they have been imported and submitted through the protected workflow.
- The live review queue was empty at the last check. These two packages have not been imported or submitted.
- Both packages remain Draft / Not submitted / Not published.
- No private answer keys are present in the public package files. Private overlays are excluded from Git by `.gitignore`.

## Reviewer assignments required

| Package | Minimum independent reviewers | Required work |
|---|---:|---|
| Foundations Guardian boss battle | 1 qualified Nigerian RN | Review briefing, all 10 questions, rationales, references and local-policy fit; author and verify every private key/scoring rule. |
| Dosage Calculation Foundations | 2 distinct qualified reviewers | Independently solve all 10 calculation items, verify units and arithmetic, assess all 15 questions and rationales, resolve discrepancies, then author/verify private keys and scoring rules. |

Reviewers must be independent of package authors. Verify professional registration and qualifications privately before assigning clinical-reviewer access. Do not put registration numbers or identity documents in GitHub.

## Before reviewers start

1. Open `docs/CLINICAL_REVIEW_PACKET_FOUNDATIONS_BOSS_AND_DOSAGE.md`.
2. Assign the boss packet to one qualified reviewer.
3. Assign the dosage worksheet to one qualified independent reviewer with medication-calculation competence. The reviewer must independently solve every item, document units and rounding, and compare the result with the private key.
4. Provide current facility/Nigerian SOP evidence for escalation, specimen workflow, documentation, medication checks, infusion/drop-rate context and rounding. If a required local rule cannot be verified, the reviewer must mark the affected item revise/remove—not guess.
5. Reviewers complete the worksheets and decision forms. Their decisions must be recorded in the application by the actual reviewers, never by the author or AI.

## Private answer-key preparation

From the repository root, generate local-only templates:

```bash
npm run generate:private-answer-key-template -- content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json > content/private/foundations-realm/foundations-boss-battle.private-overlay.json
npm run generate:private-answer-key-template -- content/drafts/foundations-realm/medication-safety-fundamentals/dosage-calculation-foundations.json > content/private/foundations-realm/dosage-calculation-foundations.private-overlay.json
```

Create the parent directory first if needed:

```bash
mkdir -p content/private/foundations-realm
```

The generated files are empty templates, not usable answer keys. Qualified reviewers must fill every answer and scoring rule, then independently verify them. Never commit anything under `content/private/`.

Validate after the reviewers complete them:

```bash
npm run validate:foundations-boss-battle
npm run validate:dosage-calculations
npm run validate:private-answer-overlays -- content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json content/private/foundations-realm/foundations-boss-battle.private-overlay.json
npm run validate:private-answer-overlays -- content/drafts/foundations-realm/medication-safety-fundamentals/dosage-calculation-foundations.json content/private/foundations-realm/dosage-calculation-foundations.private-overlay.json
```

Run the package-specific tests and full CI before import. A successful validator proves structure only; it does not replace clinical review.

## Import and application review sequence

1. Verify a fresh, recoverable Supabase backup and restore checkpoint.
2. Obtain explicit owner approval before applying migration `202612120004_foundations_boss_battle_import.sql` to production. CI migration success is not production approval.
3. Import the boss battle with `npm run import:foundations-boss-battle` using the documented authenticated content-editor account. This importer leaves the content as draft and does not submit or publish.
4. Import the dosage level package through the existing Foundations content import workflow, using its completed private overlay. Confirm the exact command and mapping in the Foundations import documentation before running it.
5. Verify both imported content versions and private answer-key records in the database using authorised checks.
6. The content editor submits each eligible content version for review. The actual reviewers then open Staff → Clinical review, inspect the review packet and record their own decisions with notes.
7. Resolve requested changes, rerun validators/CI and resubmit new versions as required. Keep all content unpublished until the required independent approvals and separate publisher release gate are satisfied.

## Hard stops

- Do not import empty templates; the importer must reject them.
- Do not fabricate answer keys, reviewer identities, qualifications, review decisions or local SOP evidence.
- Do not apply production migrations or import production content before backup verification and explicit owner approval.
- Do not treat CI, a draft package, a game score or a review worksheet as clinical approval or proof of procedural competence.
- Do not publish automatically after reviewer approval. Publishing remains a separate authorised action.

**Budget:** $0 / ₦0. No paid services or upgrades are required or authorised for this handoff.

## Current in-app reviewer interface (updated 2026-12-12)

The static reviewer copies above are reference documents only. The actual interactive review is performed by an authenticated clinical reviewer in NurseQuest under **Staff → Clinical review**, after an editor has imported the package and submitted its content versions to the protected review queue.

The reviewer form now records, per content version/question:
- professional designation;
- question assessment (correct, needs correction, remove, or not applicable);
- question-specific comments;
- exact suggested corrected wording;
- supporting evidence, guideline or local policy;
- independent calculation working, units and rounding for calculation items;
- overall approve, request changes, or reject decision and rationale.

The findings are stored in the existing audited review-decision record as structured review notes. Reviewers recommend changes; they do not directly overwrite learner-facing content, alter private answer keys outside the controlled workflow, or publish. The content editor reconciles findings into a new draft version and resubmits it where required.

Implementation: PR #93 was merged into this feature branch at commit `53577b4320f374d0213b58956b042831e494f79c`. GitHub Actions run #509 passed both `verify` and `database-migrations` on the exact PR head. This verifies CI only; it does not mean the code is merged to `main`, deployed, or that the new packages have entered the live review queue.
