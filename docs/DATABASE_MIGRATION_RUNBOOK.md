# Database Migration Runbook

**Current status (read-only reconciliation, 2026-12-14):** The live NurseQuest Supabase migration ledger contains 33 versions. The reconciliation branch now contains 33 migration files whose exact `<version>_<name>.sql` filenames match all 33 live ledger rows, with no missing or extra filenames. This includes the three 2026-12-11 timestamped migrations, seven 2026-12-13 recorded imports, the 2026-12-14 level-review batch, and the two 2026-12-14 security/reviewer migrations. The prior repository had stale 021–023 filenames, an incorrect local prefix for the lesson-bundle migration, and eight applied migration sources absent from main. This branch restores the source files from the corresponding reviewed implementation branches and corrects the prefixes. Supabase's migration ledger records version/name, not a SQL body hash; therefore exact SQL-body identity with the production backup is not independently proven by the filename comparison. CI must pass and the recovered SQL bodies must be reviewed before merging. This is repository-history reconciliation only: no production SQL was run and no migration was applied.

## Complete migration inventory

Apply every migration in the exact lexical order below. This inventory is reconciled against the live Supabase migration ledger (33 rows).

| Order | File | Purpose |
|---:|---|---|
| 001 | `001_identity_catalogue.sql` | Profiles, learner pathways, worlds, regions, roles and base catalogue |
| 002 | `002_clinical_content.sql` | Quests, content items/versions, references, private answer keys and review metadata |
| 003 | `003_learning_progression.sql` | Learning attempts, sessions/progress, topics, mastery/review records, rewards, assessments and error reports |
| 004 | `004_publish_foundations_map.sql` | Foundations Realm map shell and four regions |
| 005 | `005_foundations_level_outline.sql` | Twelve Foundations level outlines |
| 006 | `006_gamification_catalogue.sql` | Achievement and daily-mission definitions |
| 007 | `007_daily_mission_assignment.sql` | Authenticated, timezone-aware mission assignment |
| 008 | `008_validated_question_submissions.sql` | Server-side question submission and private answer evaluation |
| 009 | `009_question_format_evaluators.sql` | Versioned evaluators for supported question formats |
| 010 | `010_learning_session_lifecycle.sql` | Authenticated quest sessions, completion and level unlocking |
| 011 | `011_secure_gamification_rewards.sql` | Server-controlled XP/coin rewards, mission completion and achievements |
| 012 | `012_mastery_and_review_scheduling.sql` | First-attempt/diversity-based mastery and review scheduling |
| 013 | `013_validated_spaced_review_sessions.sql` | Due-review sessions and interval rescheduling |
| 014 | `014_clinical_content_governance.sql` | Role-checked authoring, review and controlled publication |
| 015 | `015_staff_role_management.sql` | Administrator-controlled staff-role grants and revocations |
| 016 | `016_image_identification_evaluator.sql` | Image provenance checks and server-side image-identification evaluation |
| 017 | `017_boss_battle_completion.sql` | Boss-battle completion and reward behavior |
| 018 | `018_staff_role_email_return_type.sql` | Staff-role listing return type |
| 019 | `019_secure_bulk_question_import.sql` | Authenticated secure bulk question import |
| 020 | `020_per_question_bulk_import_references.sql` | Per-question references in bulk imports |
| 20261211142443 | `20261211142443_restrict_trigger_function_execution.sql` | Restricts direct API execution of trigger-only functions |
| 20261211155648 | `20261211155648_fix_published_clinical_reference_policy.sql` | Corrects publication-gated clinical-reference reads |
| 20261211155704 | `20261211155704_clinical_case_authoring_rpc.sql` | Role-checked atomic clinical-case authoring |
| 20261213064615 | `20261213064615_202612120001_foundations_lesson_bundle_import.sql` | Foundations lesson-bundle import |
| 20261213064617 | `20261213064617_202612120002_foundations_package_mapping.sql` | Foundations package-to-level mapping |
| 20261213064619 | `20261213064619_202612120003_foundations_assessment_bundle_import.sql` | Atomic lesson/question assessment import |
| 20261213064621 | `20261213064621_202612120004_foundations_boss_battle_import.sql` | Boss-battle draft bundle import |
| 20261213064623 | `20261213064623_202612120005_clinical_error_report_review.sql` | Clinical error-report review workflow |
| 20261213064625 | `20261213064625_202612120006_foundations_atomic_package_import.sql` | Atomic Foundations package import |
| 20261213064627 | `20261213064627_202612120007_foundations_import_receipts.sql` | Idempotent import receipts |
| 20261214010028 | `20261214010028_level_review_batch.sql` | Atomic level-based clinical review submission |
| 20261214134537 | `20261214134537_one_qualified_reviewer_policy_and_reconcile_approved_content.sql` | Approved one-qualified-reviewer policy and reconciliation |
| 20261214154303 | `20261214154303_restrict_learner_attempt_table_grants.sql` | Least-privilege learner attempt and answer-key table grants |

The CI workflow must apply these 33 files in lexical order to a clean PostgreSQL test database and run all migration/RLS/evaluator assertions. This is disposable CI evidence, not a substitute for live Supabase Auth/API tests or a production backup comparison.

## Non-negotiable preflight

Do not run a live migration until all checks below are completed:

1. Confirm the exact Supabase project reference in the Supabase dashboard. Ensure it is the intended NurseQuest free-tier project, not MedSurg Mentor or another project.
2. Confirm the approved budget remains $0 / ₦0. Do not enable paid compute, paid backups, a paid plan or any add-on.
3. Inspect the current live database schema and migration history. The original setup checkpoint reported an empty application `public` schema, but that observation is historical and must be rechecked.
4. Confirm whether any users, profiles, application tables, functions, triggers or data have since been created. Never assume the live project is still empty.
5. Take an available backup/export before schema changes. If the free-tier project does not provide the desired backup feature, export the relevant schema/data using an approved free method and document the limitation.
6. Review the full contents of all 33 migration files at the exact commit being deployed.
7. Confirm the CLI is linked to the correct project and that its displayed project reference matches the dashboard.
8. Confirm the remote migration history does not contain conflicting versions or manually applied SQL. Reconcile drift before pushing anything.
9. Do not paste a partial migration into the SQL Editor. Do not manually rerun a failed migration. Inspect the exact error, migration history and resulting schema before preparing a reviewed recovery.

## Applying migrations

Use the Supabase CLI migration workflow from the repository root only after preflight and backup. The repository stores migration SQL under `supabase/migrations/` but currently has no committed `supabase/config.toml`. Initialize the local Supabase CLI configuration first with `supabase init` if it is still absent, inspect the generated configuration, and commit only non-secret project configuration. Then authenticate with `supabase login` and link the exact NurseQuest project with `supabase link --project-ref <verified-project-ref>`. The project reference is not a password, but do not paste access tokens or database passwords into chat.

The CLI distinguishes local and hosted targets. Always specify `--remote` for the hosted project so there is no ambiguity. Typical workflow after the project has been safely linked:

```sh
supabase migration list --remote
supabase db push --dry-run --remote
```

Review the dry-run output line by line. It must identify only the expected NurseQuest migrations, in order, with no unexpected remote changes. If the CLI version in use does not support the displayed dry-run option, stop and check that version's official help rather than substituting an unreviewed command.

Only after the dry run is understood and approved:

```sh
supabase db push --remote
supabase migration list --remote
```

Do not run these commands until the local Supabase CLI project configuration has been initialized and `supabase link` has been verified against the exact project reference. The CLI's current target-selection guidance recommends explicit `--remote` when operating on hosted databases; do not rely on an implicit default or deprecated `--linked` flag. Do not put database passwords or service-role keys in source files, shell history, screenshots or chat.

## Live migration execution record — 2026-12-08

- Target: NurseQuest production project `siuwpuftfvvsiwsyqzaf` (Central EU / Frankfurt).
- Local migration inventory: all 33 files, 001–020 plus timestamped production versions.
- Remote history before push: no versions recorded.
- CLI dry-run: listed exactly migrations 001–015 in order; no errors reported.
- Execution: owner approved the live push; Supabase CLI reported each migration applied and finished successfully.
- Verification: the subsequent `supabase migration list --remote` showed versions 001–015 in both Local and Remote columns.
- Backup/export: no pre-migration backup/export evidence was captured in the operation record. Verify available free-tier recovery/export options and document any limitation; do not claim a backup exists.
- Not yet verified: live schema object inventory, live RLS/API access boundaries, Auth signup/profile trigger behavior, cross-user isolation, and first-administrator bootstrap. No live staff roles were granted; no clinical content was approved or published.
- CI evidence: GitHub Actions run #104 (`48176154790`) passed before the live push, including disposable PostgreSQL migration/RLS/staff-role tests. CI does not prove live Supabase API behavior.

## Post-migration verification

Verify all of the following against the live project before enabling staff work:

- All fifteen expected migration versions are recorded as applied, with no missing or unexpected versions.
- The expected application tables, indexes, functions and triggers exist.
- RLS is enabled on every application table.
- Authenticated and anonymous users cannot read private answer keys or mutate reward ledgers, progression records or staff-role assignments directly.
- The auth-user trigger creates a profile; existing confirmed test accounts have the expected profile records.
- Four learner pathways, eight worlds, four Foundations Realm regions and twelve draft level outlines exist.
- The Foundations Realm map shell and four regions are visible as intended; all twelve level outlines remain drafts until their learning content is reviewed and released.
- A learner can read only their own private progress and cannot read another learner's records.
- Learners cannot access unpublished content or answer keys.
- Separate learner, content-editor, clinical-reviewer, publisher, assessor and administrator identities receive only their intended permissions.
- An author cannot review their own content; routine content requires one independent approval; Medication Safety Fundamentals, calculations and high/critical-risk content require two distinct qualified reviewers.
- Review decisions are append-only and publication is restricted to the latest reviewed version and eligible publisher/administrator.
- Duplicate question submissions, quest completion, review completion and reward events do not duplicate rewards.
- The final active administrator cannot be revoked.
- No real clinical content is published as a side effect of applying migrations.

Run API-level access tests with separate accounts. SQL Editor checks alone do not prove that the actual authenticated API paths enforce the intended access boundaries.

## First administrator and clinical staff gate

The first administrator cannot be granted until migration 015 exists in the live database. Therefore, the correct sequence is:

1. Apply and verify all fifteen migrations.
2. Create the intended owner account through the normal NurseQuest signup flow.
3. Confirm its email and sign in once so the Auth user/profile exist.
4. Follow `docs/STAFF_ROLE_BOOTSTRAP.md` in the Supabase SQL Editor as the project owner. Replace the email placeholder with the exact confirmed account email, inspect the selected UUID first, and insert only the first administrator role.
5. Sign out and back in, then verify that the Staff access page is available to that administrator.
6. Assign content-editor, clinical-reviewer and publisher roles only to named people with verified qualifications and explicit responsibilities. Do not grant clinical reviewer authority to the content author for their own package.
7. Verify each role through the actual workbench and database permission checks.

Do not use AI or automated CI to assign clinical qualifications, approve content or publish clinical material. Role assignment is an access-control decision, not proof of clinical competence.

## Content release gate

The initial Purpose of Patient Assessment package is public-repository draft content only. Its private answer keys and scoring rules must be entered through the protected staff workbench after the first administrator and appropriate staff roles exist. Submit it for independent clinical review, resolve every review comment, create a new version when changes are requested, and publish only after the database's required approvals are satisfied.

The other Foundations Realm levels are curriculum outlines, not complete clinical lessons. Do not mark Phase 4 complete merely because the migration or content JSON validators pass. The MVP content target remains 60–100 clinically reviewed questions, 8–10 clinical cases, appropriate visuals, references, and a boss battle. Clinical-case and image-identification question formats remain disabled until their player/evaluator and tests are implemented.

## Recovery and evidence

For a failed migration, stop immediately. Capture the exact error, identify the last successfully applied migration, inspect which statements committed, inspect the remote migration history and schema state, then prepare a reviewed forward-fix or restore from the pre-migration backup. Do not improvise destructive rollback SQL against a live database.

Record the following in `docs/PROJECT_STATUS.md` after the operation: project reference (never credentials), applied migration versions, date, operator, backup/export method, API/RLS test identities and results, failed checks, known drift, and the exact verified commit. Record significant changes in `CHANGELOG.md` and decisions in `DECISIONS.md`.

## Known limitations

- The repository's PostgreSQL CI uses a minimal Supabase Auth test schema. It is not a substitute for live Supabase integration testing.
- The current repository does not commit a Supabase project reference or credentials. Project linking remains an owner-controlled operation.
- The first administrator bootstrap is intentionally manual and owner-controlled.
- Assessor eligibility must be verified outside learner-controlled profile data before the assessor role is granted.
- Account deletion, data retention and audit-record policies still require a documented product/legal decision before public launch.
- Clinical reviewers must verify reference currency, Nigerian jurisdictional applicability, question keys, rationales, distractors and patient-safety implications.
- No clinical package may be automatically approved or published by AI.
