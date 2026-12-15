## 2026-12-15 — Nori companion and dashboard polish verified

- Merged PR #107 into the NurseQuest integration branch as `2274619e16c08480493f0026bed4efdc81013ca3`; PR #106 remains open and unmerged.
- Fixed Nori companion spacing and responsive layout; replaced the inert Sound off toggle with user-initiated browser speech and a working stop control, using available device voices. No external/paid audio service.
- Corrected daily mission labels for zero-progress assignments.
- CI `49480127725` passed; isolated browser `49480127936` passed reviewer workflow, desktop/mobile learner journeys, PWA offline shell/saved lesson, offline answer synchronization and database reconciliation. Disposable stack cleanup passed.
- No production clinical content or data changed.

## 2026-12-15 — Nori dashboard and audio-control polish

- Isolated follow-up branch `fix/nori-dashboard-polish` created from verified integration head `c5f77bf8e73cdaac86ff50416dc687243fcba744`; PR #106 remains untouched.
- Added responsive styling for Nori's companion panel to fix the run-together name/descriptor, cramped message and poorly laid out controls.
- Removed nonfunctional Sound off toggle. Added user-initiated browser speech playback, Stop Nori while speaking, accessible labels/focus styles and honest browser/device voice fallback. No autoplay or paid/external audio service.
- Corrected daily mission labels so 0 progress is NOT STARTED rather than IN PROGRESS.
- Added E2E and contract assertions. CI/browser verification is pending.
- No production or clinical content/data changes.

## 2026-12-15 — CI #990 and production security review

- Exact code/test head `ad5ddf86303df6652ba520c2c6c2d73a0cc8a726` passed CI #990: TypeScript, lint, content and package validators, reviewer/import/PWA contracts, production build, dependency audit and disposable PostgreSQL migration/RLS/import/submission tests.
- Browser run #261 passed build/start, lost-response/retry, one-reviewer review and desktop learner journey. Mobile failed only because the shared test learner correctly saw `Continue quest` after the desktop test had already started the session; the E2E test now accepts `Start quest` or `Continue quest` with the same exact destination.
- Browser run #262 is the current exact-code/test browser gate; PWA offline shell, saved lesson and offline answer synchronization are not certified until it passes.
- Read-only Supabase security review found sensitive tables inaccessible by direct grants, and sampled privileged RPCs enforce role/ownership checks with fixed search_path. Leaked-password protection remains disabled; no paid plan change was made. Performance advisor findings are recorded in PROJECT_STATUS.
- Vercel preview remains blocked by the free deployment API limit (>100/24h); retry after quota reset. No paid upgrade was made.
- No production clinical content, answer keys, reviewer decisions, migration bodies or publication states changed.

## 2026-12-15 — Clean current-main integration and CI verification

- Created clean current-main PR #106 with 91 changed files, 13 commits ahead and 0 behind. It ports the Foundations importer, boss battle/dosage packages, reviewer workflow, staff tools, offline answer sync and static PWA fallback while preserving current main's Nori/dashboard/navigation.
- Removed old duplicate migration filenames `202612120002`–`202612120007`; retained the production-renumbered migration files `20261213064617`–`20261213064627` unchanged. All six SQL bodies were byte-for-byte compared. No production migration was replayed.
- Exact-head CI #982 passed TypeScript, lint, clinical content validators, boss/dosage/import/reviewer contracts, production build, dependency audit and disposable PostgreSQL migration/RLS/import/submission tests.
- Browser recovery runs #257/#258 remain pending/in progress; no offline/PWA release claim yet.
- Exact-head Vercel preview could not be created because the Vercel API reached the free-plan deployment limit of more than 100 deployments per 24 hours. The previous intermediate preview failed before the CSS repair; current GitHub production build passes. No paid upgrade or plan change was made.
- No production content, reviewer decisions, answer keys or publication state changed.

## 2026-12-15 — Current-main integration branch prepared

- Created draft PR #105 from `integration/nursequest-mainline-2026-12-15` to current main, assembling the stacked importer, boss-battle, reviewer and PWA implementation.
- Removed six obsolete migration-version files from the integration branch and restored the six production-renumbered versions from current main. Each SQL body was verified byte-for-byte identical to its old counterpart; no applied migration body was changed.
- PR #105 currently has 118 changed files/785 inherited commits and GitHub reports it not mergeable against main. Thirty-nine files overlap main changes and need careful reconciliation. No merge, production import or publication was performed.
- Confirmed dependency chain: PR #91 → PR #92 → PR #96 → PR #97. PR #97 exact-head CI #966 passed; isolated browser run #251 remains pending. PR #105 has no exact-head CI or Vercel deployment yet.
- Keep PR #105 draft until the overlapping files are reconciled and exact-head CI, browser and deployment gates pass.

## 2026-12-15 — PWA offline fallback repair and migration reconciliation

- PR #97 run #249 exposed a real offline fallback defect: the cached Next.js page raised a client-side exception when its JS chunks were unavailable offline. A test-only cache-busting change did not resolve it.
- Added standalone `public/offline.html` and `public/offline-library.html` documents. The latter reads the existing `nursequest-offline/published-lessons` IndexedDB store directly, renders saved lesson text safely via `textContent`, and supports removal without Next.js hydration.
- Updated `public/sw.js` to precache the static offline documents, use cache version `nursequest-shell-v3`, and route offline `/offline-library` navigations to the standalone library. Updated the browser test to open the saved-lesson library for the first time while offline.
- Exact-head CI run #966 passed both jobs, including production build, dependency audit and disposable database migration/runtime checks. Browser recovery run #251 remains pending; PWA offline behavior is not yet verified.
- Reconciled old PR #91/#92 migration SQL against current-main production-renumbered files. Six pairs are byte-for-byte identical; the old version filenames must be excluded from integration, preserving only the production versions. Shared reviewer and level-review migrations were also verified identical.
- PR #97 is stacked on importer/boss-battle work and is not a self-contained current-main integration. PR #104 remains a draft mapping/reference foundation, not the full importer or boss package.
- No production migration, content import, reviewer decision, answer-key creation or publication was performed.

## 2026-12-15 — Release verification and integration recovery

- Verified current main code baseline `526436eb7d09fd14a4ad399a933af91ef14c3320` is deployed to the Vercel production aliases and is READY. Current main documentation updates do not change the deployed application code.
- PR #97 exact-head CI run #961 passed both jobs. Browser run #249 is testing the corrected offline fallback navigation after run #248 exposed a cache-sensitive test assumption; do not mark the PWA browser gate passed until #249 completes.
- Corrected the PR #97 offline-sync locator and made the PWA fallback test use an uncached dashboard URL. No application behavior was weakened.
- Read-only production checks confirm 33 applied migrations, 118 preserved approved review decisions by one reviewer, 117 published content versions and one reviewed version. Production still has 12 regular lesson quests, no boss-battle quest and zero import receipts.
- Verified private answer keys, import receipts and user_roles are not directly readable by anon/authenticated roles. Security review remains open for authenticated SECURITY DEFINER RPC authorization, cross-user RLS isolation and disabled leaked-password protection.
- Opened draft PR #104 for current Foundations quest mapping/reference registration and corrected its description: it is not the full importer or boss-battle implementation. It is 7 commits behind main and not mergeable.
- PR #91, #92 and #97 remain stacked/diverged and overlap current-main changes. Do not merge them wholesale or overwrite production migration bodies.
- No new production content import, clinical approval, publication or paid service was performed.

## 2026-12-15 — Database fixture isolation and PWA test syntax correction
- Main code baseline `526436eb7d09fd14a4ad399a933af91ef14c3320` passed exact-head CI run #951 (`verify` and `database-migrations`). Documentation checkpoint commits also passed CI runs #955 and #956 before the final wording-only status adjustment.
- PR #96 head `d28b1bf8004f30dc8e29add34d6ee1a8bda5c287` passed CI run #952 and isolated browser recovery run #245.
- PR #97 latest head `d10dcf7315344fa480d920b595b5fdc40d9c33a4` passed exact-head CI run #954. The PWA test correction removes TypeScript-only `Promise<void>` syntax from a JavaScript `.mjs` file. Browser recovery run #247 is in progress on this exact head; prior run #246 failed on the preceding commit due to the syntax defect.
- Repaired SQL fixture delimiter, isolated boss-battle and question-format fixtures from canonical Level 1, preserved combined mastery evidence coverage, made shared governance user inserts idempotent and explicitly unlocked the disposable image-identification test level.
- These changes affect automated test fixtures/test code only. No production clinical content, reviewer decisions, learner records or publication state was changed.
- Production deployment remains last verified READY at `85702c60d882a9dc9a39d21afd880f697eedc337`; current main is not verified deployed. NurseQuest remains not launch-ready.

> **Current governance policy (2026-12-14):** One qualified independent clinical reviewer is required for every content type. Historical two-reviewer statements in older entries below reflect prior policy and are superseded. Medication and high-risk content still require relevant specialist competence, stronger evidence scrutiny and a separate authorized publisher action.

## 2026-12-14 — Live production audit and current release gates
- Read-only production audit confirms 8 worlds, 4 pathways, 4 regions, 12 published Foundations levels, 12 published regular quests and 117 published content items (12 lessons and 105 questions).
- Production contains 118 content versions, 105 private question answer keys and 118 review decisions; one version remains in reviewed status. One active clinical-reviewer role row exists, but the account holder's credentials, competence, independence and consent remain unverified.
- No boss-battle quest or Foundations import receipt exists in production. Existing published bundles were preserved; no production import, migration, review submission or publication was performed in this continuation.
- Read-only privilege/RLS review confirmed learner sessions, attempts and responses are owner-scoped by `auth.uid()`; direct learner-attempt writes are denied; private answer keys, import receipts and user roles have no direct anon/authenticated table privileges. All 34 authenticated-callable SECURITY DEFINER functions have empty `search_path` and are not executable by anon; 33 reference `auth.uid()` or `has_role`, while `is_published_learning_item(uuid)` is a boolean publication helper. Live two-user JWT/REST isolation and full function-by-function authorization review remain outstanding. Performance Advisor reports 24 unindexed foreign keys, 12 multiple permissive policy pairs and 3 unused indexes; Health Advisor has no findings.
- PR #103 mapping/import branch is reconciled with current main. Its code head immediately before the latest documentation update was `0b9aa923b958c4d59b049323106b64a96cf0e8de` (CI run #894); the documentation update advances the branch, so a fresh exact-head CI run must pass before merge. The remaining stacked importer/reviewer/learner work must be ported without duplicating migrations already applied in production.
- Automated browser tests are disposable verification only. Real reviewer submissions, learner submissions, physical Android/offline testing and the 20–30-person pilot remain outstanding.
- Production Vercel remains READY on commit `85702c60d882a9dc9a39d21afd880f697eedc337`, behind current main `d9bbfe4874d92138434c625beba2b8378db034fa`. NurseQuest is not launch-ready.

## 2026-12-14 — PR #100 merged; security CI and production deployment verified
- Merged the least-privilege learner attempt table migration and documentation as `a95c914c6293dd07816c306970dde95d8d0b1b07`.
- Exact-head post-merge CI run #744 passed `verify` and `database-migrations`.
- Production Vercel deployment `dpl_mNHKgjuHFmff5bRPfreWE4WMmTKk` reached READY for the same commit.
- Authenticated learner submission/feedback E2E remains pending a non-staff learner login; no test submissions were fabricated.

## 2026-12-14 — Foundations medication publication and learner-table privilege hardening
- Verified all 12 Foundations levels, 12 quests and 117 latest content versions are published in production.
- Verified all 28 medication bundle versions are published (3 lesson versions and 25 question versions); all 28 have the required approval from the same qualified reviewer identity. Historical reviewer decision ledger remains 118 decisions by one identity.
- Applied migration `20261214154303_restrict_learner_attempt_table_grants`: revoked all direct grants from anon/authenticated on answer keys and attempt tables; granted authenticated SELECT only on attempt tables under existing read-own RLS policies.
- Verified anon and authenticated have no direct privileges on answer keys, and no attempt-table write/TRUNCATE/TRIGGER/REFERENCES privileges remain.
- Submission remains via the server-side SECURITY DEFINER evaluator. No answer keys, clinical content, historical review decisions or learner attempts were modified by the migration.
- Added repository migration in PR #100; exact-head CI is pending.
- Authenticated learner question submission/feedback E2E remains outstanding pending owner login to the production browser session.

## 2026-12-14 — PR #98 merged; production CI and deployment verified
- PR #98 merged to main as `6410d5ce50a885f796d4f0c7b78aa091f9157f7a`.
- Post-merge CI run #724 passed both verify and database-migrations jobs, including TypeScript, lint, all clinical/PWA/case/image validators, production build, dependency audit, ordered migrations, RLS/grant assertions and database governance tests.
- Vercel production deployment `dpl_EkYMb1xLqh1QBDtcsLY9Bx2ufLdJ` reached READY for the exact main commit.
- Production reviewer history remains 118 decisions by one reviewer identity. Content inventory remains 89 published, 29 reviewed and 0 in_review.
- Nine of twelve levels are published; the remaining three medication-safety bundles contain 28 reviewed latest versions and passed read-only publication preflight. No additional content or level bundle was published in this checkpoint.
- Staff publication and learner end-to-end testing remain blocked pending owner authentication through Vercel Deployment Protection and the NurseQuest administrator session.
- Budget remains $0 / ₦0.

## 2026-12-14 — One-qualified-reviewer policy and publication readiness
- Applied production migration `20261214134537_one_qualified_reviewer_policy_and_reconcile_approved_content`; the helper now requires one qualified reviewer for every content version.
- Verified production review history remains 118 decisions by one distinct reviewer identity; no historical decision rows or reviewer identities were changed.
- Reconciled production inventory to 89 published, 29 reviewed and 0 in_review content versions.
- Identified three draft medication-safety level bundles containing 28 reviewed latest versions; read-only publication preflight confirmed references, private answer keys, required questions and draft parent quests.
- Corrected the database governance CI test, which still expected two approvals for a high-risk calculation. The updated test verifies the approved one-reviewer policy also permits high-risk calculation publication through the publisher RPC.
- PR #98 updated on `fix/one-qualified-reviewer-policy`; database-migrations CI passed. Verify job was still completing production build/dependency audit at checkpoint time. Exact-head Vercel preview reached READY.
- No level bundles or content versions were published in this checkpoint. Publication and learner E2E remain gated on an authenticated owner browser session; do not bypass Vercel protection or impersonate staff identities.
- Budget remains $0 / ₦0.

## 2026-12-11 — Authorized clinical-case authoring RPC happy-path verified
- Live production test executed the `create_clinical_case_bundle` SECURITY DEFINER RPC as the existing content-editor role, using a synthetic case brief and a synthetic MCQ decision point attached to the existing draft quest.
- The RPC returned the expected case item/version and one decision item/version, all with draft status. The test ran inside an explicit transaction and was rolled back.
- A post-rollback read confirmed zero smoke-test content items, zero smoke-test versions and zero smoke-test private answer keys remained. No production learner content or publication state changed.
- This closes the previously outstanding RPC happy-path verification. It does **not** verify the web workbench UI, import of all 12 levels/8 cases, or real Supabase REST/API isolation across separate Auth identities.

## 2026-12-11 — Pre-clinical-review readiness checkpoint
- Rechecked main-branch documentation CI: PROJECT_STATUS and CHANGELOG commits both passed GitHub Actions.
- Reconciled the Foundations content inventory: 12 draft level packages, 95 standalone draft questions, 8 fictional/composite case briefs and 8 separately scored decision questions.
- Clarified that structural completeness is not clinical approval and that the next pre-review gates are authenticated authoring/import verification, protected answer-key preparation, source traceability and package-to-database reconciliation.
- Reconfirmed exact-head Vercel checks for PR #86 and #87 are blocked by the free-plan deployment rate limit; no bypass or paid upgrade was made.
- No clinical review decisions, publication states, production content or learner data were changed.

## 2026-12-11 — Production migration and security verification checkpoint

- Re-read live Supabase migration history: migrations 022 (published clinical-reference policy correction) and 023 (role-checked clinical-case authoring RPC) are applied.
- Read back the learner reference SELECT policy and confirmed it uses the clinical-reference primary key and gates visibility on publication of the linked content version, quest, level, region and world.
- Read back selected function ACLs: the case-authoring RPC denies anon and permits authenticated execution; trigger functions `handle_new_user` and `rls_auto_enable` deny anon/authenticated execution.
- A transaction-scoped non-editor authorization probe rejected the case-authoring RPC as expected and rolled back. An authorized-editor happy-path attempt did not provide sufficient returned assertion output and remains unverified.
- Live content inventory remains 8 worlds (1 published), 4 regions (all published), 12 levels (none published), 1 quest (draft), 2 content items (1 with a published version), and 0 private answer keys. No content was imported or published.
- Supabase advisor reports leaked-password protection disabled and 23 authenticated SECURITY DEFINER functions. No blanket permission changes were made.
- PR #86 and #87 remain open; PR #87 remains draft. The exact PR-head Vercel statuses still fail due the free-plan deployment-rate limit. A READY deployment on an earlier branch commit is not a substitute for exact-head verification.
- Remaining hard gates: real Auth-token API isolation tests, authorized-editor RPC happy-path verification, leaked-password protection, backup/restore evidence, qualified clinical review, approved content import/publication, Android/offline tests and pilot.
- Budget remains $0 / ₦0.

## 2026-12-11 — Clinical-reference policy regression guard (PR #85)
- Added a database CI assertion requiring the correct clinical-reference foreign-key comparison and full published hierarchy gating.
- PR CI run #289 passed both verification and database-migrations jobs.
- PR #85 squash-merged as `f5eb223c7c4ce3ea85fd6a22ccccb118ea2b2e37`; post-merge CI run #290 passed, including production build, dependency audit and database migration tests.
- Vercel production deployment reached READY and carries the stable production aliases.
- No production migration or clinical publication occurred. Migration 022 remains unapplied pending explicit owner approval; the live policy defect remains open.
- Read-only Supabase check confirms migration history 001–021, leaked-password protection disabled, and 22 authenticated SECURITY DEFINER function advisories requiring targeted review.
- Budget remains $0 / ₦0.

## 2026-12-11 — Image-attribution validation hardening (PR #84)
- Required image-identification drafts to include explicit creator/attribution metadata, matching the existing question content contract.
- Rejected HTTPS image URLs containing embedded username/password credentials.
- CI run #285 passed TypeScript, lint, clinical draft validation, PWA/case/image contracts, production build, dependency audit and database-migration tests.
- Vercel check passed; PR #84 squash-merged as `ee856366c5915ef27a6802b0271d10f331958034`.
- No clinical content, answer keys, review decisions, production data, migrations or publication states changed.
- Read-only production inventory rechecked: migration 022 remains unapplied; 0 private answer keys; 0 published levels and 0 published quests. Leaked-password protection remains disabled; 22 authenticated SECURITY DEFINER RPC advisories remain for targeted review.
- Budget remains $0 / ₦0.

# Changelog

## 2026-12-08 — Phase 0 scaffold created
- Created a separate NurseQuest starter project with Next.js App Router, React, TypeScript and Tailwind.
- Added an environment template with Supabase placeholders only.
- Added the project documentation set and an explicit Master Blueprint import gate.
- Initialized the local Git repository.
- The first dependency installation attempt failed because package registry DNS resolution returned `EAI_AGAIN`; this was later resolved when the user installed dependencies locally.

## 2026-12-08 — Master Blueprint imported and documentation reconciled
- Imported the uploaded `NurseQuest_Master_Product_Blueprint_Updated.docx` into `docs/MASTER_BLUEPRINT.md`.
- Preserved the document's provenance caveat that it is a consolidated reconstruction and may need reconciliation if a more detailed original is supplied.
- Reconciled product requirements against the imported source.
- Added `DEFERRED_INTEGRATIONS.md` for zero-cost feature classifications and reconsideration gates.
- Retained the uploaded original DOCX in `docs/source/` alongside the Markdown working copy.
- No application feature, paid integration, Supabase project or deployment was added in this documentation milestone.

## 2026-12-08 — Dependency security and local verification
- User installed project dependencies successfully and generated the committed `package-lock.json`.
- Added an npm PostCSS override referencing the project's direct PostCSS specification (`"$postcss"`) so the dependency tree resolves to the patched PostCSS 8.5.34 without forcing a major Next.js upgrade.
- Removed an unnecessary duplicate PostCSS declaration from `dependencies`; PostCSS remains in `devDependencies`.
- Verified `npm audit`: 0 vulnerabilities.
- Verified `npm run typecheck`: passed.
- Verified `npm run lint`: passed with no ESLint warnings or errors.
- Verified `npm run build`: passed on Next.js 15.5.29; static pages generated 4/4.
- Added `.eslintrc.json` for the working ESLint setup and added `*.tsbuildinfo` to `.gitignore`.
- Next.js currently warns that `next lint` is deprecated and will be removed in Next.js 16; it remains functional and passed this verification.
- Committed and pushed as `d020dbe fix: secure PostCSS dependencies and configure linting`.
- Confirmed the user's local `main` branch tracks `origin/main` and the working tree was clean after the push.
- No Supabase project, production deployment or learning features were configured or implemented in this milestone.

## 2026-12-08 — Supabase client configuration and verification
- Provisioned a Supabase free-tier project.
- Installed `@supabase/supabase-js` 2.120.0 and `@supabase/ssr` 0.12.7.
- Added browser and server Supabase client helpers under `lib/supabase/`.
- Configured the publishable-key environment variable expected by both helpers.
- Replaced project-specific credentials in `.env.example` with placeholders.
- Confirmed `.env.local` is ignored by Git and is not tracked.
- Verified the Supabase Auth health endpoint using the publishable key: HTTP 200.
- Inspected the database and confirmed the public schema contains no application tables.
- Verified TypeScript typecheck, lint and production build successfully.
- Ran `npm audit`; zero vulnerabilities reported.
- No application schema migrations, authentication flows or Vercel deployment have been completed.
- Committed and pushed as `99269a6 feat: configure Supabase clients and document setup`.

## 2026-12-08 — Database design preparation
- Inspected the live repository tree and confirmed there is no existing `supabase/` migration directory to preserve or reconcile.
- Created isolated branch `phase-0/database-design`; existing `main` was not modified.
- Expanded `docs/DATABASE_SCHEMA.md` into a detailed proposal covering identity, protected roles, learning catalogue, immutable clinical content versions, review decisions, private answer keys, learner activity, mastery, spaced repetition, rewards, procedural assessment, error reporting, RLS and verification cases.
- Expanded `docs/ARCHITECTURE.md` with application, data and trust boundaries.
- Expanded `docs/TESTING_CHECKLIST.md` with database migration, RLS, cross-user isolation, answer-key protection, reward idempotency, clinical governance and privileged-function tests.
- Clarified that the earlier Master Blueprint import-gate decision is superseded by the later successful import decision while retaining its history.
- Corrected `PROJECT_STATUS.md` to reflect the actual Supabase provisioning/client setup and latest verified `main` commit.
- No SQL migrations were generated or applied. No database objects were changed.
- No runtime tests were run for these documentation-only changes; branch review and verification remain outstanding.


## 2026-12-08 — Phase 0 database and application foundation drafted (PR #2)
- Added three ordered Supabase SQL migrations for identity/catalogue, clinical content versioning/review metadata, and learner progression/rewards/assessments/error reporting.
- Added profile creation on Auth signup, with a backfill for existing Auth users.
- Added baseline RLS policies; learner answer-key access is intentionally absent and reward/progression mutations are reserved for trusted server operations.
- Added a database migration runbook covering preflight, verification and recovery.
- Added Supabase authentication server actions, session-refresh middleware, sign-up/sign-in/email-confirmation pages and a protected dashboard shell.
- Replaced the initial landing placeholder with a responsive product introduction and four pathway overview.
- Added a GitHub Actions CI workflow.
- Changes are on `phase-0/database-migrations` and proposed in PR #2; they have not been locally tested or applied to Supabase.
- No paid services, database objects or secrets were changed.

## 2026-12-08 — Phase 0 foundation merged; Phase 1 onboarding started

- Merged the Phase 0 database and authentication foundation to `main`.
- Added three ordered Supabase migrations for identity/catalogue, clinical content/review controls and learning/progression records.
- Added temporary PostgreSQL CI migration application and assertions for seed data, RLS coverage and protected grants.
- Latest main CI passed TypeScript, lint, production build, dependency audit and database migration tests.
- Started Phase 1 onboarding: authenticated learners choose one of the four approved pathways, save their display name and complete their profile before dashboard access.
- Added pathway-aware dashboard greeting and responsive onboarding styling.
- No live Supabase migrations were applied; no Vercel deployment was created; no budget was spent.


## 2026-12-08 — Phase 1 onboarding and profile milestone

- Added authenticated learner onboarding with required explicit selection of one of the four approved pathways.
- Persisted display name, pathway and onboarding completion timestamp using the signed-in learner's Supabase session and profile RLS.
- Added a dashboard guard so incomplete profiles are directed to onboarding.
- Added pathway-aware dashboard greeting.
- Added profile settings to update display name and pathway with server-side validation.
- Added responsive account navigation between dashboard and profile.
- CI passed TypeScript, lint, production build, dependency audit and all temporary PostgreSQL migration assertions for the latest verified application commit.
- No live Supabase migrations or live authentication tests were performed; no Vercel deployment was created; no budget was spent.


## 2026-12-08 — Phase 1 merged; Phase 2 learning map started

- Squash-merged the verified onboarding/profile pull request to main.
- Added authenticated worlds map backed by published Supabase catalogue records.
- Added region detail route and dashboard links into the learning map.
- Added migration 004 to publish the Foundations Realm and its four region shells only; clinical lessons and quests remain unpublished until reviewed.
- Added responsive styling for the map and region views.
- No live Supabase migrations have been applied; no paid services or budget changes.


- Added twelve Foundations Realm level outlines as draft catalogue records (three per region); CI asserts the outlines remain unpublished.
- Added a published-level detail route and links from region pages; draft levels remain hidden by learner-facing RLS.


## 2026-12-08 — Phase 2 merged; Phase 3 progress foundation

- Phase 2 learning map and draft Foundations level outline merged to main in PR #9.
- Added learner progress page with XP/coin summary, streak counters, daily missions and achievement catalogue.
- Added starter achievement and daily mission definitions.
- Added idempotent daily mission assignment based on each learner's profile timezone.
- Added a read-only reward summary view and explicitly retained server-only writes for rewards and progression.
- Reward awards, streak calculation, mission completion and achievement awards remain unimplemented; zero states are honest and no fake rewards are generated.
- No live Supabase migrations or paid services; no budget change.


## 2026-12-08 — Phase 3 progress foundation merged; validated learning events in progress

- Merged PR #10 after both CI jobs passed: TypeScript, lint, production build, dependency audit and temporary PostgreSQL migration/RLS assertions.
- Added a server-only question submission function that verifies the question and its full learning path are published, retrieves the private answer key, evaluates the submitted answer and records the attempt.
- Added a client submission UUID and unique constraint so retrying the same submission returns the original result without duplicate attempts or XP.
- Added server-calculated XP awards (10 for correct, 2 for incorrect) and local-time streak updates. Clients cannot submit scores or reward amounts.
- Added supported progress update for the three-distinct-question daily recall mission.
- Added a draft question content contract separating learner-visible content from private answer keys.
- Added PostgreSQL CI fixture coverage for evaluation, idempotency, reward totals, streak creation and answer-key access denial.
- This follow-up branch is not yet CI-verified or merged. No clinical question content has been authored or published.
- No live Supabase migrations, paid services or budget changes.


## 2026-12-08 — Initial lesson and question player

- Added authenticated quest route resolving published region, level, quest and content versions only.
- Added learner-safe content selection from published `content_json`; the learner route never queries private answer keys.
- Added lesson text rendering and single-answer MCQ/true-false interaction.
- Added an authenticated server action that calls the server-side evaluator; correctness and XP remain server-derived.
- Added a learning-player contract documenting supported formats and limitations.
- No clinical content was authored or published.


## 2026-12-08 — Question evaluators and expanded learner player

- Merged PR #13 with server-side evaluators for multiple-select, matching, ordering and calculation questions.
- Multiple-select uses order-insensitive set comparison and rejects duplicate selections; matching uses exact mappings; ordering preserves sequence; calculations require the exact configured unit and support a bounded private absolute tolerance.
- Kept clinical-case and image-identification evaluation disabled pending dedicated contracts and tests.
- Merged PR #14 with learner-facing checkbox, matching, ordering and numeric calculation controls.
- Generalized the authenticated submission action to accept bounded structured JSON; answer keys, correctness and XP remain server-controlled.
- Extended the learner content loader with an explicit allowlist of fields needed by each interaction.
- PR #14 CI passed TypeScript, lint, production build, dependency audit, migrations, RLS and server-side submission/evaluator tests.
- Main-branch CI for merge commit `cf246b7324b60baa0979683612e3d922744a225f` passed TypeScript, lint, production build, dependency audit, ordered migrations, RLS and server-side submission/evaluator tests.
- No clinical content was authored or published; no live Supabase migrations or paid services were used.


## 2026-12-08 — Authenticated learning sessions and quest progression (PR #16)

- Added migration 010 with one active session per learner/quest, authenticated session creation/resumption, required session ownership for every question attempt, attempt-based quest completion and sequential level unlocking.
- Quest completion awards a fixed 10 XP once per quest; repeated completion cannot duplicate the reward and completed quests cannot be replayed for repeat XP.
- Connected the learner player to session creation/resumption, session-bound question submission, restored attempt feedback and automatic completion after all required questions are attempted.
- Extended PostgreSQL CI tests for session resumption, session-bound evaluator coverage, quest completion and reward idempotency.
- CI passed TypeScript, lint, production build, dependency audit, ordered migrations, RLS and question evaluator/session lifecycle tests on commit `5ba9c32aa4e20479f75dd7e09a1e9a5007ad86e7`.
- No clinical content was authored or published; no live Supabase migrations or paid services were used.


## 2026-12-08 — Secure coin rewards, daily missions and achievements (PR #17)

- Added migration 011 with a trusted reward-ledger event trigger. Clients cannot choose reward amounts, achievement eligibility or completion state.
- Quest completion awards 5 coins once per quest; completing the daily quest mission awards 5 coins; completing the three-distinct-question recall mission awards 3 coins; each earned achievement awards 25 coins once.
- Daily missions are assigned on qualifying server-side events even if the learner has not opened the Progress page.
- Disabled the due-review daily mission until spaced repetition can produce and validate due reviews.
- Achievement eligibility is calculated from persisted quest completions, distinct learning days and Foundations Realm region progress.
- Updated Progress to distinguish locked from earned achievements and show daily mission progress.
- Added PostgreSQL assertions for mission completion, achievement awards, coin totals and unsupported mission suppression. CI pending.
- No clinical content or live Supabase changes.


## 2026-12-08 — Evidence-based mastery and initial review scheduling (PR #18)

- Added migration 012 with versioned `first-attempt-diversity-v1` topic mastery.
- Mastery uses only the first submitted attempt per distinct content item. Repeated attempts do not add evidence or increase the score.
- The score is weighted by evidence diversity: five distinct questions and two question formats are required to reach the full raw score.
- Topic mastery refreshes from trusted question-submission events and only for topics mapped to the question's quest.
- First attempts schedule a review: correct answers are due in 3 days; incorrect answers are due in 1 day. Later attempts on the same item do not reset the schedule.
- Progress displays topic mastery evidence and scores.
- Added PostgreSQL assertions for five unique items, five formats, first-attempt-only scoring and non-duplicated review scheduling. CI pending.
- The due-review mission remains disabled: a learner-facing review session and validated rescheduling flow are not yet implemented.
- No clinical content or live Supabase changes.


## 2026-12-08 — Validated spaced-review sessions (PR #19)

- Added migration 013 with a distinct review session type tied to one learner-owned due review item.
- Quest sessions and review sessions have separate active-session uniqueness rules. Quest completion rejects review sessions.
- Review submissions are restricted to the scheduled content item and do not award per-attempt XP, preventing repeat-review XP farming.
- Review completion is server-validated, idempotent and reschedules the item: correct reviews double the interval up to 60 days; incorrect reviews reset to one day and increment lapse count.
- Review completion awards 5 XP once per session and completes the daily review mission for 5 coins once per day.
- Added authenticated due-review queue and review route using the existing question player.
- Added PostgreSQL tests for review-item isolation, session-type isolation, XP protection, interval updates, daily mission reward and duplicate completion.
- CI pending. No clinical content or live Supabase changes.


## 2026-12-08 — Clinical content governance workflow (PR #20)

- Added migration 014 with role-checked draft quest/item/version creation, clinical reference registration, review submission, append-only reviewer decisions, publisher release and level-bundle publication.
- Authors cannot review their own content. Routine content requires one independent approval; medication-safety region content, calculations and explicitly high/critical-risk items require two distinct clinical reviewers.
- Publication requires references, a private answer key for questions, current-version approval thresholds and publisher permission.
- Question authoring validates the supported question formats and key structure. Unsupported clinical-case and image-identification formats cannot be authored through this workflow.
- Added CI fixtures for author/reviewer/publisher role separation, high-risk two-reviewer approval, answer-key privacy and level release.
- No clinical content authored or published; no live Supabase changes. CI pending.


## 2026-12-08 — Staff content workbench and role administration (PR #21)

- Added a role-aware staff workbench for draft quest/item/version creation, clinical reference registration, review submission, reviewer decisions, publisher release and level-bundle release.
- Reviewers can inspect a private review packet containing learner-visible content, rationale, answer key, scoring rules and source references. Authors are excluded from reviewing their own work.
- Added administrator-only staff role listing, grants and revocations. The database prevents duplicate active roles and protects the final administrator.
- Added an owner-controlled first-administrator bootstrap guide. Live roles are not assigned by CI or by migration.
- Added CI tests for role grant/revoke permissions and final-administrator protection. CI pending.
- No real clinical content authored or published; no live Supabase migration applied.


## 2026-12-08 — Staff content workbench and role administration merged (PR #21)

- Merged role-aware staff workbench for draft quest/item/version authoring, clinical reference registration, review submission, reviewer decisions and publisher release.
- Reviewers can inspect a private packet with learner content, rationale, answer key, scoring rules and references. Authors and reviewers who already decided are excluded from the review queue.
- Added administrator-only role listing/grant/revoke, unique active role constraints, serialized changes and final-administrator protection.
- Added owner-controlled first-administrator bootstrap instructions.
- PR CI passed TypeScript, lint, production build, dependency audit, ordered PostgreSQL migrations, RLS, clinical governance and staff role tests. Main-branch CI pending.
- No clinical content or production staff roles created; no live Supabase migrations applied.


## 2026-12-08 — First Foundations Realm content draft (PR #23)

- Added the first Purpose of Patient Assessment lesson outline and seven draft questions across MCQ, matching, multiple-select, true/false and ordering.
- Added NMCN, NCBI Bookshelf/StatPearls and NICE CG50 source metadata with jurisdiction caveats.
- Kept private answer keys and scoring rules out of the public repository.
- Added a structural validator and CI step for public draft packages.
- Draft remains unreviewed and unpublished; qualified Nigerian clinical review is required before database submission and release.


## 2026-12-08 — First Foundations Realm content draft merged and verified (PR #23)

- Merged the public draft package for Purpose of Patient Assessment: one introductory lesson and seven required questions across five supported formats.
- Added source metadata for the NMCN Code of Professional Conduct, NCBI Bookshelf/StatPearls Nursing Process and NICE CG50, with explicit UK/Nigeria jurisdiction cautions.
- Added a recursive validator that rejects private answer/scoring fields and checks package structure, supported formats, references and review requirements.
- PR #23 CI passed. Main commit `2333c44b8503de557a4ca79a13c409a8c099c902` passed main CI run `48168820650`, including TypeScript, lint, production build, dependency audit, ordered PostgreSQL migrations, RLS and content draft validation.
- The package remains draft, unreviewed and unpublished. No private answer keys, live staff roles or live migrations were added.


## 2026-12-08 — Complete migration runbook reconciled through migration 015

- Reconciled the migration runbook against the actual repository migration inventory, 001–015.
- Documented the purpose and exact application order of all fifteen migrations, including the later learning-session, rewards, mastery, spaced-review, clinical-governance and staff-role migrations.
- Corrected the earlier incomplete instruction that listed only migrations 001–003.
- Added a live-project preflight, CLI dry-run expectations, post-migration RLS/API verification, owner-controlled first-administrator sequence, content release gate and recovery/evidence requirements.
- Explicitly recorded that CI uses a disposable PostgreSQL test schema and does not prove live Supabase migration or Auth behavior.
- Documentation-only change. No live database, user roles, clinical content, private answer keys or production credentials were changed.
- Merged through PR #25 after GitHub Actions CI run `48175594134` passed.
- The runbook initializes CLI configuration when absent, links only the verified project reference, uses `supabase migration list --remote` and `supabase db push --dry-run --remote`, and reserves the actual remote push for explicit owner confirmation after reviewing the dry run.
- No live migration was run; the milestone verifies documentation and CI only.


## 2026-12-08 — Live NurseQuest database migrations applied (001–015)

- Authenticated the Supabase CLI and linked the local repository to the verified NurseQuest project reference `siuwpuftfvvsiwsyqzaf` (Central EU / Frankfurt). No access token or database password was committed.
- Confirmed all fifteen local migration files were present and the CLI configuration validated.
- Inspected remote migration history: no migration versions were recorded before the push; all fifteen local migrations were pending.
- Ran `supabase db push --dry-run --remote`; it proposed exactly migrations 001–015 in order and reported no error.
- With explicit project-owner approval, applied all fifteen migrations to the NurseQuest production project. The CLI reported each migration applied and finished successfully.
- Re-ran `supabase migration list --remote`; all versions 001–015 were recorded in both Local and Remote columns.
- Latest repository CI run #104 (`48176154790`) completed successfully before the live migration, including the disposable PostgreSQL migration/RLS/staff-role test suite, TypeScript, lint, content-draft validation, production build and dependency audit.
- Live API/RLS integration checks, learner signup/session/profile checks and first-administrator bootstrap remain outstanding. No live staff roles were granted and no clinical content was reviewed or published.
- A pre-migration backup/export was not evidenced in the operation record. Verify available free-tier recovery/export options and record the limitation; do not claim a backup exists.
- No paid services or upgrades were enabled; approved budget remains $0 / ₦0.


## 2026-12-09 — Live learner profile flow verified; update confirmation hardened

- User completed signup/login in the local browser, opened the dashboard and learning map, changed the profile display name, received the success confirmation, refreshed the profile, and confirmed the updated name remained visible on both profile and dashboard.
- This provides direct end-to-end evidence for the tested profile update and subsequent profile reads against the configured Supabase project; it does not replace cross-user RLS isolation or full Auth lifecycle testing.
- Identified a defensive gap: the profile server action previously treated a no-error UPDATE response as success even if zero rows were returned.
- Proposed a hardening change requiring the updated profile row to be returned with `.select("id").single()` before showing the success redirect.
- Change is isolated on `fix/profile-update-row-verification`; CI and review are pending.


## 2026-12-09 — Vercel deployment prerequisite identified

- Inspected the connected Vercel account: the team is on the Hobby plan and currently has only the MedSurg Mentor Git-linked project.
- Attempted to create a separate `nursequest` Git-linked project under the same Hobby team.
- Vercel rejected project creation because its GitHub integration is not installed/authorized for the NurseQuest repository.
- No Vercel project was created, no existing MedSurg Mentor project was changed, and no paid plan or service was enabled.
- Next deployment prerequisite: the owner must install/authorize the Vercel GitHub App for `yahaya-ma/nursequest`; then create a separate NurseQuest project and verify its deployment.


## 2026-12-09 — Latest implementation and deployment records

- PR #27 merged profile-update row verification. Main CI run #108 (`48184398965`) passed both jobs.
- PR #28 documented the Vercel GitHub integration prerequisite and was merged as `92a365ed8fd382d98707a81327358efb480cb880` after PR CI run #109 (`48184522836`) passed both jobs.
- Main-branch CI run #110 (`48270992406`) for the PR #28 merge was still in progress at the last check.
- No Vercel project was created; the existing MedSurg Mentor project remains untouched. No paid services or budget changes.


## 2026-12-09 — First NurseQuest Vercel production deployment created

- Owner authorized the Vercel GitHub App for `yahaya-ma/nursequest`; created a separate `nursequest` project under the existing Hobby team. The MedSurg Mentor project was not modified.
- Vercel cloned `main` commit `06c2ef3b83605b64b0d4237dbd1a9412479d4131`, installed locked dependencies, compiled Next.js 15.5.29 and reported the production deployment `READY` (`dpl_CNwvrgVoiTjt8WLFhVRUN1nDGbvm`).
- Production aliases: `nursequest-yahaya-ma.vercel.app` and `nursequest-git-main-yahaya-ma.vercel.app`.
- Inspected project environment configuration: zero environment variables are currently present. Supabase-backed production routes will not function until the owner adds `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the existing Supabase project. `NEXT_PUBLIC_SITE_URL=https://nursequest-yahaya-ma.vercel.app` is recommended for canonical URL handling. Never add service-role credentials to client-exposed variables.
- Vercel project currently reports SSO deployment protection enabled for deployments except custom domains; access should be checked before public sharing. No custom domain or paid upgrade was purchased.
- GitHub main CI run #112 (`48271404519`) passed. No database changes, staff-role changes, clinical publication, MedSurg Mentor changes or budget changes.


## 2026-12-09 — Learner clinical-content issue reporting (PR pending)

- Added a report control to each learner-facing lesson/question card, with categories for clinical accuracy/safety, outdated references, unclear explanations, answer/rationale concerns, technical issues and other.
- Added an authenticated server action that derives reporter identity from Supabase Auth, validates the content-version UUID, category and 10–4,000-character description, and inserts a submitted report linked to the exact content version.
- Added an accessible, mobile-responsive form and explicit warning not to include patient-identifying information.
- Reuses the existing clinical_error_reports table and own-report RLS policy; no database migration or new privileges required.
- No report has been submitted to live Supabase as part of this code change. CI and deployed-browser verification are pending.
- No clinical content, staff roles, answer keys, production secrets, paid services or MedSurg Mentor resources changed.


## 2026-12-09 — Learner clinical issue reporting merged (PR #31)

- PR #31 merged the learner-facing report form and authenticated server action.
- CI run #115 (`48275032788`) passed TypeScript, lint, content-draft validation, production build, dependency audit and disposable PostgreSQL migration/RLS assertions.
- Main CI run #116 (`48275200024`) passed both verification and database-migrations jobs.
- Reports are linked to the exact content version; reporter identity is taken from the authenticated Supabase user. Categories and description length are validated server-side.
- Reuses the existing `clinical_error_reports` table and own-report RLS policy; no schema migration or new privileges were required.
- Live submission, staff triage and production runtime testing remain outstanding because Vercel has not yet been configured with the Supabase URL and publishable key.


## 2026-12-09 — Stronger clinical draft structure validation (PR pending)

- Expanded the public draft validator to check stable, non-empty IDs and labels for answer options, matching pairs and ordering items; duplicate IDs are rejected.
- Added explicit checks for calculation unit IDs and learner-facing unit labels.
- This is structural validation only. It does not evaluate clinical correctness, infer answer keys, or approve/publish content.


## 2026-12-09 — Second Foundations Realm draft package added

- Added an unreviewed twelve-question package for the Infection Prevention and Control region, level outline `hand-hygiene-and-ppe`.
- Content focuses on foundational hand hygiene and uses the Nigerian Manual of Infection Prevention and Control (Federal Ministry of Health/NCDC, September 2021), WHO Five Moments (2021) and WHO Standard Precautions aide-memoire (2022).
- Package contains learner-facing prompts/options/explanations only; no private answer keys or scoring rules are committed.
- Package remains draft/not submitted for review/not published. No staff roles or publication permissions changed.
- Expanded draft validation PR #32 is merged; its PR CI run #119 and main CI run #120 passed. CI run #121 for this new package is pending.


## 2026-12-09 — Principles of Infection Prevention draft package added

- Added an unreviewed eight-question package for the Infection Prevention and Control region's first level.
- Covers the chain of infection, six links, interruption of transmission, Standard Precautions and the relationship with Transmission-based Precautions.
- Uses the Nigerian Manual of Infection Prevention and Control (Federal Ministry of Health/NCDC, 2021) and WHO Standard Precautions aide-memoire (2022).
- No private answer keys or scoring rules are committed. Package remains draft/not submitted/not published.
- The Hand Hygiene package CI run #121 (`48276498101`) passed. CI for this additional package is pending.

- Expanded the Hand Hygiene and PPE draft to 12 questions, adding glove change, hand hygiene around glove use, gown-selection factors and glove-type examples. The package remains unreviewed and unpublished.


## 2026-12-09 — Installable PWA shell (PR pending)

- Added a web app manifest, NurseQuest app icons, service-worker registration, static asset caching and a network-first navigation strategy with an offline fallback page.
- The service worker deliberately excludes API, authentication and account routes. It does not cache learner progress, private content or assessment responses.
- Offline lesson access and progress synchronization are not implemented. The offline page states this limitation explicitly.
- Automated build and lint verification pending; installation and offline behavior still require real Android-device testing.


## 2026-12-09 — PWA shell automated validation

- Added a dependency-free Node validation script to check manifest structure, local icon existence, root-layout registration, offline fallback disclosure and service-worker exclusions for API/auth routes.
- Added the PWA validation to pull-request and main CI.
- This validates source-level safety boundaries only; browser installability and real-device offline behavior still require manual testing.


## 2026-12-09 — PWA source validation merged (PR #34)

- Added `scripts/validate-pwa-shell.mjs` and `npm run validate:pwa-shell`.
- CI now verifies the PWA manifest, local icon files, root metadata registration, offline fallback disclosure and service-worker API/auth exclusions.
- PR #34 CI run #136 passed TypeScript, lint, clinical draft validation, PWA shell validation, production build, dependency audit and disposable PostgreSQL migration/RLS checks.
- Real Android installation and airplane-mode tests remain outstanding; offline learning content and progress synchronization are not implemented.


## 2026-12-09 — Structured clinical case brief support (PR #36 merged)

- Extended the published quest route to retrieve the existing `clinical_case` content item type and map only explicitly learner-visible case fields.
- Added a separate case-brief presentation for summary, patient context, presenting concern, relevant history, assessment findings and a case safety note.
- Case briefs are not scored and do not award XP. Decision points must be separate required question items evaluated through the existing six tested formats.
- Kept the dedicated `clinical_case` question evaluator disabled; branching/adaptive case state and partial credit remain future work.
- Added a CI contract check for learner-safe field mapping and the evaluator boundary.
- No clinical case content, answer keys, database migrations or publication changes were made.

- PR #36 CI run #140 passed TypeScript, lint, clinical draft validation, PWA validation, clinical-case contract validation, production build, dependency audit and disposable PostgreSQL migration/RLS checks.


## 2026-12-09 — Image-identification question support (PR pending)

- Added a dedicated image-identification format using single-option responses and a private answer key.
- Added server-side validation for HTTPS image URL, alternative text, source, licence metadata and submitted option membership before scoring.
- Added a learner player image display with attribution and alt text; learner route rejects non-HTTPS image URLs and embedded URL credentials.
- Draft validation requires two or more options and complete image source/licence/alt metadata.
- Added a disposable PostgreSQL test for correct/incorrect answers and rejection of unknown option IDs.
- No image assets or clinical image content were added; no content is clinically reviewed or published.


## 2026-12-09 — Image-identification questions merged (PR #38)

- Added dedicated image-identification question presentation with alternative text and visible source/licence attribution.
- Added HTTPS-only learner image URL handling and server-side checks for image metadata and valid option IDs.
- Extended the controlled content-authoring RPC and draft validator for image-identification items.
- Added CI contract validation and disposable PostgreSQL tests for correct, incorrect and invalid option submissions.
- PR #38 CI run #149 passed TypeScript, lint, draft validation, PWA validation, clinical-case contract validation, image-identification contract validation, production build, dependency audit and disposable PostgreSQL migration/RLS/evaluator tests.
- No image assets were added; image rights and clinical correctness remain subject to per-image verification and qualified review before publication.


## 2026-12-09 — Selected offline lesson library (PR pending)

- Added a device-local IndexedDB store for explicitly saved published lesson text only.
- Added a “Save lesson for offline” control to published lesson items and an offline library route to read/remove saved lessons.
- Updated the service worker to precache the offline library shell and route offline navigation to it.
- Explicitly excludes questions, answer keys, attempts, learner progress, account data and synchronization.
- Extended PWA source validation to check the local lesson store and its data boundaries.
- Real browser and Android airplane-mode verification is still required; the offline library route should be opened online once so its client assets can be cached before offline use.


## 2026-12-09 — Offline lesson library merged (PR #40)

- Added local IndexedDB storage for selected published lesson text and a save-for-offline control.
- Added an offline lesson library with read/remove controls and a precached route shell.
- PWA validation now checks the offline route, local lesson store and exclusions for answers, attempts and progress.
- PR #40 CI run #153 passed TypeScript, lint, content draft validation, PWA/offline boundary validation, clinical-case and image contract validation, production build, dependency audit and disposable PostgreSQL migration/RLS tests.
- Offline assessment, progress synchronization and real Android airplane-mode verification remain outstanding.


## 2026-12-09 — Boss battle challenge mode merged (PR #43)

- Added a dedicated boss battle learner banner and correct-answer progress meter.
- Incorrect answers remain retryable; only correct answers clear required questions.
- Server-side quest completion requires a correct attempt for every required latest published question in a boss battle.
- Incorrect boss battle attempts award zero XP; correct attempts use existing server-side rewards and idempotency rules.
- Added disposable PostgreSQL tests for wrong-answer blocking, correct retry, reward handling and session completion.
- No boss battle clinical content has been created or published; final challenge questions still require qualified review.

- PR #43 CI run #158 passed TypeScript, lint, draft/PWA/case/image contract validation, production build, dependency audit and disposable PostgreSQL migration/RLS/boss battle tests.
- Migration 017 is merged but has not been applied to the live Supabase project.


## 2026-12-09 — Production environment configured and deployment refreshed
- Verified that Vercel contains both required public Supabase environment variables: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, scoped to Production. Values were not decrypted or exposed.
- Triggered a fresh production deployment from main commit `08285a1007c9ebac62701cdfb7d8b80fcd6148b1`; deployment `dpl_7fXyVNhD4659VvLB6re9vBr7gzEu` reached `READY`.
- Recent Vercel runtime-error query returned no errors in the selected 30-minute window. Live signup/login/profile and RLS behavior have not yet been verified.
- Inspected migrations 016 and 017: they add image-identification evaluator validation and boss-battle-specific reward/completion rules by replacing trusted database functions. They have not been applied to live Supabase.
- Corrected stale production deployment/environment status in project documentation.
- No live database changes, paid services or budget changes were made.
\n\n## 2026-12-09 — Interface refinement\n\n- Added a concise learning-value section to the public landing page to explain the structured academy journey beyond quizzes.\n- Refined the visual system with consistent focus-visible states, reduced-motion support, clearer hover feedback, responsive account navigation, improved card depth and a more cohesive hero treatment.\n- Verified the source diff and production route responses; CI and production deployment verification are pending for this UI PR. No database changes, clinical content publication, paid services or budget changes.\n\n\n## 2026-12-09 — Landing interface refinement merged\n\n- Merged PR #47 with a clearer learning-value section, refined responsive styling, accessible focus indicators and reduced-motion handling.\n- CI run #167 passed the production build, dependency audit, validators and disposable PostgreSQL migration/security/reward tests.\n- UI commit is merged but production deployment is pending due to Vercel's free daily deployment API limit; no paid upgrade was made.\n\n\n## 2026-12-09 — Foundations draft expansion and deployment verification\n\n- Merged PR #49, expanding draft Foundations content from 27 to 36 questions across three packages. All remain unpublished drafts; no private answer keys or scoring rules were added.\n- CI run #171 passed the production build, dependency audit, all source validators and disposable PostgreSQL migration/RLS/submission/reward tests.\n- Confirmed PR #47's landing-page refinements are live in Production deployment `dpl_7a8dwBzMyYMVXNiWu7rFfKkENRFq`. HTTP smoke checks passed for the public app, auth pages, learning map, offline pages, PWA manifest, service worker and SVG icons.\n- Android installation/offline, visual screenshot review, live Supabase migrations 016–017, live cross-user RLS and clinical review remain outstanding.\n

## 2026-12-09 — Repository and release-readiness audit
- Re-inspected the current repository tree, product documentation, route structure, visual styles, PWA assets, database migrations, draft content and CI workflow.
- Confirmed main commit `80bba1f5c9e3122fd0455b80930fe47a1c204d81` and CI run #173 passed.
- Confirmed the latest recorded production deployment remains `READY` at commit `bcade726525aed38e214ec3c0016e25ec5c5671e`; Vercel reports a free-plan build/deployment rate limit for newer commits. No paid upgrade was made.
- Recorded that migrations 016–017 remain unapplied pending a verified recoverable backup and explicit owner approval. The attempted CLI dump failed because Docker/Podman is unavailable; no backup artifact or live database change was confirmed.
- Recorded remaining clinical content, reviewer, live RLS, real-browser visual, Android PWA and pilot release gates.
- Budget remains $0 / ₦0.


## 2026-12-09 — Latest CI and production deployment verified

- Confirmed GitHub Actions main CI run #175 passed for commit `86142d91e6ecd66db4d1595971f2740ddbf2c05b`.
- Confirmed Vercel Production deployment `dpl_CZoybY5EdRM57Z8iBrB2xBnQT5Gv` reached `READY` for the same commit and the stable alias is `https://nursequest-yahaya-ma.vercel.app`.
- Updated release-readiness records to distinguish completed repository/deployment checks from outstanding live database, RLS, clinical review, browser/device and pilot gates.
- No application code, live database, clinical publication, access roles, paid services or budget changes were made.


## 2026-12-10 — Respiration, blood pressure and oxygenation draft

- Added the third Vital Signs and Patient Assessment level as a draft package: one lesson and twelve learner-visible questions across five formats.
- Scope covers respiratory assessment and deterioration cues, blood pressure measurement fundamentals, and pulse oximetry principles and limitations.
- Added explicit exclusions for universal thresholds, oxygen targets, diagnosis and treatment directions pending current local guidance and qualified clinical review.
- Updated the Foundations content map. The five current packages contain 60 draft questions across five formats; none are clinically reviewed or published.
- Automated CI and draft-contract validation are pending. No live database, published content, or budget changes.


## 2026-12-10 — Remaining Foundations levels and eight clinical case drafts

- Added draft lesson/question packages for Aseptic Practice and Waste Management; Patient Identification and Preparation; Specimen Collection Fundamentals; Documentation and Patient Comfort; Principles of Medication Safety; Medication Orders and Safety Checks; and Dosage Calculation Foundations.
- Added eight fictional/composite case briefs, each with a separate required decision-point question.
- All twelve outlined Foundations levels now have a draft package. The repository contains 95 standalone questions plus 8 case decision questions (103 total question items), 12 lessons and 8 case briefs.
- Medication Safety Fundamentals and medication-related cases require two distinct qualified clinical reviewers. No real drug doses or administration instructions were added. The dosage-calculation lesson covers safety foundations only; numerical medication calculation items remain excluded.
- Updated the Foundations content map. Everything remains draft, not submitted for clinical review and unpublished.
- PR #59 merged after GitHub Actions CI and Vercel check passed. Merge commit: `d4ff76a5974b34f9e4dd26b2d60770e599ea84fd`.
- No live database changes, role grants, clinical approvals, publication, paid services or budget changes.


## 2026-12-10 — Clinical case draft validation support

- The first PR #60 CI attempt correctly exposed that the existing draft validator treated structured clinical case bundles as level packages.
- Extended `scripts/validate-content-drafts.mjs` to validate case briefs and their separate required decision-point questions, reference integrity, publication state, private answer/scoring separation and two-reviewer requirements for medication-related cases.
- The initial CI failure was not ignored; the validator was corrected and the PR must pass a fresh CI run before merge.


## 2026-12-10 — Foundations draft content milestone merged

- Merged PR #59 and PR #61. All twelve Foundations curriculum levels now have draft lesson packages.
- Added seven remaining level packages, bringing the standalone question bank to 95 items across five formats.
- Added eight fictional/composite clinical case briefs with eight separate required decision questions (103 question items counting case decisions).
- Added case-aware draft validation and validation against the twelve approved curriculum slugs. CI run #195 passed all verification jobs, including production build, dependency audit and disposable PostgreSQL migration/RLS/evaluator tests.
- No clinical content was approved or published. Medication content and medication-related cases require two distinct qualified reviewers. Real medication calculations remain excluded.
- Added explicit release gates for live Supabase verification, real desktop/Android PWA tests and the 20–30-person pilot. Budget remains $0 / ₦0.


## 2026-12-10 — Pilot and release-gate documentation merged

- Merged PR #62 with the NurseQuest MVP pilot plan, updated testing checklist, current project status, corrected database schema status and complete 001–017 migration runbook inventory.
- PR #62 CI run #48559696754 passed, including all repository validators, production build, dependency audit and disposable PostgreSQL migration/security tests.
- Production deployment for the content milestone commit `b5f786e346d43aafdbed51867d0d03211eab6c9e` reached READY. A subsequent documentation-only main deployment is queued; no new application feature or clinical content publication was introduced.
- Live Supabase verification, qualified clinical review, real desktop/Android testing and the 20–30-person pilot remain outstanding.


## 2026-12-10 — Live Supabase migrations 016–017 applied

- After the owner confirmed the target NurseQuest production project and explicitly approved the operation, applied `016_image_identification_evaluator.sql` and `017_boss_battle_completion.sql` to project `siuwpuftfvvsiwsyqzaf`.
- The Supabase CLI completed the push without reporting an SQL error.
- Verified with `supabase migration list --remote`: local and remote migration versions 001–017 match; no pending migrations remain.
- This records migration application only. Live Auth signup/login, profile creation, API-level cross-user RLS isolation, image evaluator behavior and boss-battle behavior still require production smoke tests.
- No staff roles were granted and no clinical content was published. Budget remains $0 / ₦0.


## 2026-12-10 — Level 1 staff preview checkpoint

- Added the staff-only Level 1 draft interaction preview in PR #66, with temporary controls for the five implemented question formats in the package.
- Owner manual testing confirmed the MCQ, multiple-select, matching, true/false and ordering interactions work as expected.
- CI run #220 passed both verification jobs, including TypeScript, lint, draft/PWA/clinical contract validators, production build, dependency audit and disposable PostgreSQL migration/RLS/submission/reward tests.
- Confirmed that private answer-key storage, trusted evaluators and the independent review/publishing workflow already exist. No duplicate implementation was added.
- Preview remains unmerged and production is unchanged. No answer keys, reviewer decisions or clinical approvals were fabricated.


## 2026-12-10 — Staff workbench workflow verification

- Inspected the live workbench server actions and forms. The current UI supports draft quest/item creation, reference registration, version creation with private answer keys/scoring rules, review submission, reviewer decisions and publishing actions.
- Confirmed question answer-key validation is format-specific and grading is exact-match for multiple-select, matching and ordering; MCQ and true/false are also strict single-answer checks. Calculation tolerance is separately controlled.
- No new import or grading code was added because the existing workflow already supports these operations and the current preview remains intentionally separate.
- CI run #221 passed all verification jobs. Live user-role and data-entry actions have not been exercised in this session.


## 2026-12-10
- Merged the Level 1 staff-only draft preview (PR #66).
- Added a draft bulk question importer proposal (migration 019, staff UI and protected server action); pending CI, review and deployment.


## 2026-12-11 — Production migration 019 applied and verified

- After explicit owner approval, applied `019_secure_bulk_question_import.sql` to the NurseQuest production Supabase project `siuwpuftfvvsiwsyqzaf` using `supabase db push --remote`.
- The remote dry run immediately before application showed exactly one pending migration: 019.
- Verified after application with `supabase migration list --remote`: local and remote migration versions 001–019 match; no pending migrations remain.
- The migration installs the transactional, role-checked bulk question RPC and reuses the existing version creation/private answer-key workflow. Imported content remains draft.
- This verifies schema migration only. The production RPC/UI workflow, staff-role access, real data import, private key isolation and reviewer/publishing process still require controlled testing. No questions were imported and no clinical content was approved or published in this checkpoint.
- No Docker/Podman installation, paid services, plan changes or budget changes were required. Budget remains $0 / ₦0.


## 2026-12-11 — Bulk importer reference-title fix

- PR #69 merged after CI run #233 completed successfully (all checks passed) to fix the production bulk-import action's exact NMCN reference-title lookup.
- The importer now matches the existing `NMCN Code of Professional Conduct` reference title instead of requiring the absent `Code of Professional Conduct` title. No duplicate clinical reference was created.
- Vercel preview deployment for the fix reached READY on commit `ca1dcffffe8c3835ed18f84bc78de13006f90a3f`; production deployment of the merged main commit remains to be verified.
- Live content audit for `patient-assessment-intro`: one lesson (`why-nurses-assess-patients`) has published version 2; one required MCQ item (`assessment-purpose-mcq`) exists but has no content version; nine additional questions in the canonical draft package have not yet been imported.
- No question bundle was imported in this checkpoint. No answer keys, reviewer decisions, or question publications were created by the code fix.
- Next: verify main deployment, create the missing version for the existing MCQ, then bulk-import the remaining nine questions using the existing protected importer. All imported versions must remain drafts pending independent clinical review.
- Budget remains $0 / ₦0.


## 2026-12-11 — Per-question bulk-import reference attribution

- Merged PR #70 after all CI jobs passed on commit `993d270c447cece312a9e5fb0a5af3fbfe1402d3`.
- Added migration 020 with a transactional v2 bulk-question RPC requiring each question to provide its own clinical reference IDs. It validates each reference set and preserves protected answer-key creation through the existing version RPC.
- Updated the staff workbench to call the v2 RPC and document the per-question `reference_ids` field.
- CI passed: typecheck, lint, all configured content/PWA contract validators, production build, dependency audit and ordered database migrations.
- Migration 020 is merged but has not been applied to production. No question content was imported or published by this change.
- Budget remains $0 / ₦0.


## 2026-12-11 — Runtime tests for per-question bulk import

- Merged PR #71 after all CI jobs passed.
- Added a PostgreSQL runtime test proving question-specific reference assignment, protected answer-key creation, draft-only import status and duplicate sort-order rejection without partial writes.
- The test runs after the existing clinical content governance test in CI.
- No production migration was applied and no clinical questions were imported or published.


## 2026-12-11 — Production migration 020 verified; staff navigation improved

- Applied migration 020 to production Supabase and confirmed local/remote migration history 001–020 matches.
- Verified `create_content_question_bundle_v2` exists with SECURITY DEFINER enabled, authenticated EXECUTE granted and anonymous EXECUTE denied.
- Added role-aware sticky section navigation to the staff workbench in PR #72; CI run #48792374843 passed both database-migrations and verify jobs; merged to main as `7bca8051b105165aef640d2556b7fed4ea9a835d`.
- Production Vercel deployment for the merge commit was still BUILDING at the time of this entry.
- No live question content was imported, no answer keys were written, and no clinical review or publication state was changed by this milestone.
- Budget remains $0 / ₦0.


## 2026-12-11 — PR #72 production deployment ready

- Vercel reports the production deployment for merge commit `7bca8051b105165aef640d2556b7fed4ea9a835d` as `READY`.
- The production deployment includes the role-aware sticky staff workbench section navigation.
- This is a deployment check, not an authenticated browser smoke test.


## 2026-12-11 — Live Supabase, security and production checkpoint

- Connected to the dedicated NurseQuest Supabase project and confirmed it is ACTIVE_HEALTHY; live migration history contains versions 001–020.
- Read-only inventory: 8 worlds (1 published, 7 draft), 4 published regions, 12 draft levels, 1 draft quest, 2 lesson versions (one reviewed, one published), and 1 question item without a version/private answer key. The published lesson is not learner-reachable because its parent level and quest are still draft.
- Confirmed active owner administrator/content-editor roles and two distinct active clinical-reviewer accounts. The database review RPC rejects author self-review. Role rows do not independently verify reviewer qualifications.
- Inspected RLS policies: all inspected public tables have RLS enabled; question_answer_keys and user_roles have no client policies. Supabase security advisories flag public execution of handle_new_user and rls_auto_enable, authenticated execution of 24 SECURITY DEFINER functions, and disabled leaked-password protection. These are review items; no production permissions or Auth settings were changed.
- Inspected role grant/revoke, review, publication, bulk import and question submission function definitions. Relevant paths include caller/role/state checks; API-level cross-user and privilege-denial tests remain outstanding.
- PR #76 merged as main commit e1b7df2a44c39858339b0c2f13a17439efb0b015; main CI run #269 passed. Vercel production deployment dpl_4XSSTBDW9365fov36q6LtgJeeTrg reached READY with the stable NurseQuest alias.
- No live question imports, answer-key writes, clinical approvals or publication changes were made. No backup/restore test was performed in this checkpoint. Budget remains $0 / ₦0.


## 2026-12-11 — Trigger-function permission hardening merged

- Merged PR #78 as `c8bf9600fe0bd62acf5eb45fd90989e8b1f09e72`, adding migration 021 to revoke PUBLIC, anon and authenticated EXECUTE from the trigger-only `handle_new_user()` and `rls_auto_enable()` functions when present.
- PR CI run #271 passed database-migrations and verify, including TypeScript, lint, all configured draft/PWA/case/image validators, production build and dependency audit.
- Migration 021 is in the repository only; it has not been applied to production. Live Supabase migration history remains 001–020 and its security advisor still reports the two trigger-function execution warnings.
- The 24 authenticated SECURITY DEFINER findings require per-function authorization review, not blanket revocation. Leaked-password protection remains disabled. No live database changes, Auth settings, clinical content imports or publications were made.
- Budget remains $0 / ₦0.


## 2026-12-11 — Published clinical-reference policy fix merged and deployed
- Merged PR #80 as `b40b524cd4c1ffc0fc6b325c21f44382419decd9`; PR CI run #276 and main push CI run #277 passed.
- Vercel production deployment `dpl_H3Ktmumfe8gGrDpXYyABjwx8X9VS` reached READY for the merge commit.
- Migration 022 corrects the learner-facing clinical-reference foreign-key comparison and limits reference reads to linked content whose version, quest, level, region and world are all published.
- Migration 022 is merged but remains unapplied to production pending explicit owner approval. Live migration history ends at migration 021.
- Reverified migration 021 ACLs: anonymous and authenticated EXECUTE privileges are false for both trigger-only functions `handle_new_user()` and `rls_auto_enable()`.
- Read-only content inventory: 8 worlds, 4 regions, 12 levels, 1 quest, 2 content items, 2 versions and 0 private question answer keys. No content import, answer-key write, review decision or publication was performed.
- Remaining release gates include migration 022 application/verification, Auth leaked-password protection, separate-identity API isolation, clinical review, content import and Android/pilot testing. Budget remains $0 / ₦0.


## 2026-12-11 — SECURITY DEFINER publication helper dependency review
- Reviewed live definitions and grants for the SECURITY DEFINER functions and inspected RLS policy dependencies.
- Confirmed `is_published_learning_item(uuid)` is called by SELECT policies on `content_items` and `content_versions`; it must not be revoked or converted to invoker mode without a policy redesign and regression tests. Its exposed return value is a boolean publication check.
- Confirmed selected learner RPCs explicitly require `auth.uid()`, and the review-packet/staff-role listing functions explicitly enforce staff roles. This is targeted source inspection, not complete API authorization verification of all 22 callable functions.
- No production permissions or data were changed.


## 2026-12-11 — PR #81 and PR #82 verified and merged
- Merged PR #81 documentation checkpoint as `3d36f9fc2eba9ceaf33042e73b954806dfb8893d` after CI run #279 passed database-migrations and verify jobs, including TypeScript, lint, clinical draft validation, PWA/case/image contracts, production build and dependency audit; Vercel check passed.
- Merged PR #82 as `582fec3f9d2f3256e19789ed9200ce1f7d8dc009`, removing a duplicate reference key from the Nigerian IPC hand-hygiene lesson without changing learner-facing content; CI run #280 and Vercel check passed.
- Audited 12 non-case Foundations draft packages: 95 standalone questions across MCQ, multiple-select, true/false, matching and ordering; no calculation or image-identification items in that set. Eight case briefs and eight separate case decision questions remain draft.
- Reconfirmed live Supabase migration history ends at 021; migration 022 remains unapplied pending explicit owner approval.
- No production data, answer keys, clinical review decisions or publication states changed. No paid services or budget changes.


## 2026-12-11 — Clinical-case authoring test hardening (PR #87)
- Corrected malformed JSON fixture construction using JSONB builder functions and repaired SQL dollar-quote delimiters in database-owner assertions.
- CI run #48815471591 passed database-migrations and verify on commit `93c9a20c470e589b50c1f3a5b5837ab54680e3c2`.
- No production database changes, clinical review decisions, answer-key imports or content publication. Migration 023 remains unapplied in production; PR #87 remains unmerged pending a current-head Vercel preview.


## 2026-12-11 — Production HTTP smoke check
- Homepage, login, signup and PWA manifest returned HTTP 200 through the current production alias. This is an HTTP route smoke check only, not authenticated browser/device or end-to-end verification.
- Main documentation CI runs #48815783262 and #48815791006 passed. PR #86 and #87 GitHub CI passed, but both Vercel statuses remain rate-limited; neither PR was merged and no production migrations/content were changed.


## 2026-12-11 — Clinical-case authoring regression hardening

- Corrected a duplicated trailing SQL fragment in migration 023 after the disposable PostgreSQL CI job exposed it.
- Added a regression assertion for parent-case/decision-point slug collisions and transaction atomicity.
- Latest PR #87 head `55fc7a61906cd06fd382771fd989b44b26a09e81` passed GitHub Actions run #48817691053: database-migrations and verify jobs both successful.
- No production database, clinical content publication, answer keys, Auth settings or review decisions were changed.
- Preview deployment remains blocked by the Vercel free-plan deployment rate limit; no paid upgrade was made.


## 2026-12-11 — Production migrations 022 and 023

- With explicit owner approval, applied production migration 022 to correct learner clinical-reference visibility. Read-back confirmed the correct reference foreign-key join and full published parent hierarchy.
- Applied production migration 023 to add authenticated content-editor-only clinical case bundle authoring. Read-back confirmed SECURITY DEFINER, empty search_path, and EXECUTE grants limited to authenticated (not anon or PUBLIC).
- Transaction-scoped authenticated non-editor negative test returned the expected authorization rejection and rolled back. The editor happy path and real REST/Auth learner visibility tests remain outstanding.
- No content was authored, imported, reviewed or published by these migrations.


## 2026-12-11

- Added secure atomic bulk lesson import to the staff workbench, backed by a content-editor-only Supabase RPC. Imported lesson versions remain drafts and retain per-lesson clinical references.


## 2026-12-14 — learner dashboard finishing corrections
- Mobile learner navigation changed from a single horizontal row to a responsive two-column navigation layout at tablet/mobile widths; the brand remains separate and the staff workspace link is visually distinguished.
- Staff workbench remains visible only when the authenticated user has one of the authorized staff roles. It is not a general learner destination.
- Dashboard daily missions are now filtered to the learner's current local date using the profile timezone (Africa/Lagos fallback), and duplicate mission definitions are collapsed so old assignments cannot fill today's cards.
- Foundations dashboard region cards now show published-level completion counts and progress bars derived from the learner's persisted level-progress records.
- No schema, clinical content, answer keys, reviewer decisions, publication state, reward rules, or production learner records were changed. No paid services or dependencies added.
- Verification pending: exact-head CI, Vercel preview build, narrow-viewport browser inspection, and authenticated learner/staff E2E. This commit is not a production release.



## 2026-12-14 — learner dashboard finishing corrections
- Fixed mobile learner navigation overflow by switching to a responsive two-column layout; retained staff workbench behind server-checked staff roles.
- Filtered daily mission cards to the learner's local calendar date and deduplicated mission definitions so historical assignments do not appear as today's tasks.
- Added persisted completed-level counts and progress bars to Foundations region cards.
- Exact-head CI run #749 passed both verification and database-migrations jobs; Vercel preview `dpl_JBgJybr8QeCNuB7fmgi7nySocV3b` is READY for commit `391b5e2c431b2ce3b37cefd782d8f0e951039b8f`.
- Static preview checks returned HTTP 200 for the landing page, PWA manifest, service worker, offline fallback routes and app icons. Authenticated visual/E2E and real Android offline checks remain outstanding.
- No clinical content, answer keys, review history, publication state, database schema, reward rules or production learner records changed. No paid services/dependencies added.



## 2026-12-14 — final learner dashboard and inventory checkpoint
- Mobile navigation overflow corrected; daily missions now show only today's unique mission definitions; Foundations region cards show persisted completion progress; Nori gives progress/revision-aware encouragement and a separate learning tip.
- Removed the unused quest-player map index reported by the production build lint step.
- Exact-head CI run #754 passed; Vercel preview deployment `dpl_GZbehXi6h87tRnfkr9FmopX6j3nZ` is READY for `92ea4f69e268c9b4ca38085b25baf878d35c4f21`.
- Read-only production inventory confirms 12 published lessons and 105 published questions across 12 levels/12 quests; no clinical-case content items or boss-battle quest are currently published. Eight case packages remain repository drafts.
- Security Advisor findings and authenticated/Android/pilot gates are recorded in PROJECT_STATUS.md. No production clinical content or database state changed.


## 2026-12-14 — Dashboard layout and Foundations progression polish
- Corrected dashboard header alignment while retaining the collapsible navigation drawer.
- Reduced excess dashboard vertical spacing and tightened reward/progress card proportions.
- Mission cards now use responsive auto-fit columns, so two missions occupy the available row without a dead third-column gap.
- Foundations region cards now show region numbers, actual descriptions, completion state, level counts, progress bars and clearer region actions.
- Hardened resume logic so an invalid/stale active session falls back to the next eligible published quest; CTA wording follows the resolved active quest state.
- Replaced index-based mission keys with stable mission IDs.
- Exact-head CI run #759 passed both verification and database-migrations jobs for `f272e3a58cad413aa27736e60ec9c154e91a404a`. Vercel preview build generated all static pages; final READY state and authenticated visual/E2E checks tracked separately.
- No clinical content, answer keys, publication states, database schema, reward ledger or production learner records changed. No paid services/dependencies added.


## 2026-12-14 — Nori companion
- Introduced the shared Nori companion illustration and event-driven quest feedback.
- Added optional, user-initiated browser speech and opt-in sound effects; no paid services or dependencies.
- Replaced the dashboard's CSS placeholder character with the shared companion.

- Added a context-sensitive hint request to Nori that guides reasoning without revealing answers.

- Built a fresh READY Vercel preview for Nori companion integration; removed an unused voice-state variable in the follow-up source commit.

## 2026-12-14 — Consolidated MVP release gap audit
- Merged PR #86, adding disposable two-identity PostgreSQL RLS regression coverage. This is not represented as live Supabase REST/API isolation.
- Added `docs/RELEASE_GAP_AUDIT.md` with prioritized P0–P3 release gates, exact open PR dependencies, known deployment blockers, content status, security/PWA/QA gaps and completion criteria.
- Updated `docs/PROJECT_STATUS.md` to identify current main commit `009db6eb3b28196f23138d5d6a2a79dc7b427df3`, the merged learner experience/Nori work, production deployment mismatch and the outstanding MVP gates.
- No production data, clinical content, answer keys, review decisions, migrations or learner records changed in this documentation and test-only checkpoint.
- Budget remains $0 / ₦0.

## 2026-12-14 — Production migration ledger source reconciliation
- Recovered and renamed the 33 migration source files to match the live Supabase version/name ledger exactly.
- Added the seven applied Foundation importer/error-report migrations and the level-review batch migration that were absent from main.
- Updated the migration runbook with the full production ledger and explicit SQL-body verification caveat.
- No live SQL or production data was changed.

## 2026-12-14 — Production migration source reconciliation merged
- Merged PR #102 as `4fa9cab5498727aef297985d4d3db66fe8b39c9f`.
- Main now has 33 migration files matching all 33 live Supabase version/name ledger entries; no production SQL was executed.
- Recorded targeted Security Advisor checks and the remaining leaked-password-protection owner action.
- Post-merge CI and production deployment remain separate verification gates.


## 2026-12-14 — Foundations mapping ported to current main
- Ported the idempotent 12-level quest map, clinical-reference upsert, staff workbench actions, draft-only import manifest and CI validator onto a fresh current-main branch.
- Aligned medication and case reviewer metadata with the approved one-qualified-reviewer decision.
- Updated the clinical governance fixture to verify one reviewer for high-risk calculations.
- All imports remain draft-only; no production content or review state changed.


## 2026-12-15 — Nursing Journey profile and onboarding (feature branch)

- Expanded first-run onboarding with optional country, institution, study year/experience range, topic interests and learning goals while keeping account signup limited to name, email and password.
- Redesigned Profile as My Nursing Journey with identity summary, editable learner details, interest/goal chips and a direct link to the existing Progress screen.
- Added an additive profiles migration with bounded values and array allowlists; existing profile rows and the current ownership RLS model are preserved.
- Added profile/onboarding contract tests. Verification and isolated browser tests are pending CI; migration has not been applied to any Supabase environment.
- No production data, reviewer decisions, clinical content, rewards or publication state changed.

- **Verification completed:** added and passed a disposable Playwright onboarding/profile journey covering learner onboarding, profile read/edit persistence, progress navigation, and desktop/mobile signup/profile layouts. Exact-head browser workflow and CI passed; exact-head Vercel preview is READY. No production data or deployment changed.


## 2026-12-15 — Nursing Journey profile merged into integration

- Merged PR #108 as squash commit `e80309b7b075f7ed623d4f39206aa0bbe1b5a71b`.
- Exact-head CI run `49523569011` and isolated browser run `49523569018` passed on `8c94483643954f3691b779f3c2f58d3b9e019e43`.
- The matching Vercel preview reached READY. A new integration-branch deployment was triggered by the merge and must be checked separately.
- The profile schema migration remains unapplied to production; no production data or learner records were changed.
- No paid services or budget changes.
