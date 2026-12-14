# Testing Checklist

## Phase 0 — Initialization
- [ ] Repository is separate from MedSurg Mentor.
- [ ] No secrets committed; `.env.example` contains placeholders only.
- [ ] Dependencies install from the lockfile in a clean environment.
- [ ] TypeScript check passes.
- [ ] Lint passes.
- [ ] Production build passes.
- [ ] App loads at mobile and desktop breakpoints.
- [ ] Supabase Auth endpoint is reachable (does not substitute for flow testing).
- [ ] Signup, login, logout, session persistence and refresh are tested through the application.
- [ ] Database connection is tested through the application using the publishable key.
- [x] Free-tier production deployment succeeds without enabling paid services; latest deployment is READY. Live app flow verification remains pending.
- [x] Deployed environment variables are configured without exposing secrets (Production scope; values not exposed).

## Database and authorization
- [ ] Migrations apply to a clean Supabase project in order.
- [ ] Migration state is recorded and a documented recovery/rollback approach exists.
- [ ] RLS is enabled on every table exposed through the Supabase API.
- [ ] Learner A cannot read or modify Learner B's profile, attempts, progress, rewards or assessment records.
- [ ] Learners cannot read draft, in-review or retired clinical content.
- [ ] Learners cannot read private answer keys, scoring secrets or staff review notes.
- [ ] Learners cannot grant roles, publish content, alter review decisions or create formal assessor records.
- [ ] Content editors cannot approve their own submissions.
- [ ] Reviewers cannot grant themselves publisher or administrator roles.
- [ ] Published content versions and review history cannot be silently overwritten.
- [ ] Duplicate completion/retry requests cannot award duplicate XP or coins.
- [ ] Client requests cannot choose arbitrary reward amounts, event types, mastery values or unlock states.
- [ ] Privileged database functions validate caller identity, role, ownership, input and state transitions.
- [x] CI simulates two distinct authenticated JWT subjects against disposable PostgreSQL and checks own-profile/reward-ledger isolation, cross-user profile update denial, and protected answer-key/role/reward-ledger grants. This is a database-level regression test, not a live Supabase REST/API test.
- [ ] RLS is tested through the actual Supabase API with separate test identities, not only SQL Editor queries.
- [ ] Account deletion and audit-record retention behavior is tested against the approved retention policy.

## Learning and progression (later phases)
- [x] Seven scored formats have server-side evaluation: MCQ, true/false, multiple-select, matching, ordering, calculation and image-identification.
- [x] Structured clinical-case brief presentation is implemented as a non-scored content item; PR #36 CI contract check passed.
- [x] Dedicated role-checked clinical-case bundle authoring RPC and disposable PostgreSQL regression test added in PR branch; clinical review/publication remain separate.
- [ ] Case decision-point sequencing/branching and dedicated adaptive evaluator (not implemented).
- [x] Image-identification question contract, attributed image presentation, HTTPS/alt/source/licence validation and server-side option-ID evaluator merged in PR #38; CI run #149 passed.
- [ ] Verify actual image source rights and clinical correctness for each image before publication.
- [ ] Correct answers are evaluated on a trusted server-side path.
- [ ] Attempts persist correctly and are isolated by user.
- [ ] Repeating a question does not falsely establish mastery.
- [ ] Mastery evidence includes varied items, formats, application and retention.
- [ ] XP, coins, streaks, unlocks and mastery are validated server-side.
- [ ] Clinical content cannot be published without qualified review.
- [ ] Medication calculations, emergency/resuscitation content and invasive-procedure content receive heightened review.
- [x] Learners have a content-version-linked issue-report form with server-side authentication, category/description validation and own-report RLS insertion. Automated CI and live submission verification are pending.
- [ ] Procedural assessment is not conflated with quiz scores.

## PWA and release (later phases)
- [x] PWA manifest, app icons, service-worker registration and offline fallback implemented; PR #33 CI passed. PR #34 source-level PWA validator also passes in CI.
- [ ] Installation tested on real Android devices.
- [ ] Offline shell tested in browser/device airplane mode.
- [x] Selected published lesson text can be explicitly saved to device-local IndexedDB and opened from the offline lesson library; PR #40 CI run #153 passed source validation.
- [ ] Verify save/read/remove and offline route/client asset behavior in real browsers and Android airplane mode.
- [ ] Offline progress synchronization handles conflicts and failures safely (not implemented; no offline writes are currently cached).
- [ ] Functional, security, clinical and responsive checks completed.
- [ ] Pilot feedback reviewed before public launch.


## Phase 0 additions — pending execution
- [ ] Run clean `npm ci` on the migration branch.
- [ ] Run typecheck, lint, production build and npm audit on the migration branch.
- [x] Confirm GitHub Actions CI workflow executes and passes (main CI run #175 passed for commit `86142d91e6ecd66db4d1595971f2740ddbf2c05b`).
- [ ] Test sign-up with email confirmation enabled and disabled.
- [ ] Test sign-in, sign-out, session refresh and expired-session behavior.
- [ ] Confirm unauthenticated users cannot access the dashboard.
- [ ] Apply migrations to a disposable Supabase project and inspect all constraints, triggers, grants and RLS policies.
- [ ] Test all allowed/denied RLS cases using separate real Auth identities through the API.
- [ ] Confirm learner answer-key queries are denied.
- [ ] Confirm staff roles cannot be self-assigned and content/reward writes are only possible through future trusted server paths.


## Production deployment checkpoint — 2026-12-09
- [x] Vercel Production contains `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- [x] Fresh production deployment from main commit `08285a1007c9ebac62701cdfb7d8b80fcd6148b1` reached `READY`.
- [ ] Verify public landing page access and deployment-protection behavior from a normal signed-out browser.
- [ ] Complete production signup, email confirmation, login, logout, session refresh and profile persistence.
- [ ] Submit a test clinical-content report through the production learner UI.
- [ ] Test learner A/B isolation and denial of draft content and answer-key reads through the live Supabase API.
- [ ] Apply reviewed migrations 016–017 to live Supabase after confirming a recoverable database export; verify remote migration history and live evaluator/boss-battle behavior.
- [ ] Test production learning sessions and all seven scored formats with published test fixtures; no clinical content is currently published.


## Latest production checkpoint — 2026-12-09
- [x] Latest main commit `86142d91e6ecd66db4d1595971f2740ddbf2c05b` passed GitHub Actions CI run #175.
- [x] Vercel Production deployment `dpl_CZoybY5EdRM57Z8iBrB2xBnQT5Gv` reached `READY` and carries the stable production alias.
- [ ] This does not replace signed-out browser visual review, live Auth/RLS tests, Android install/offline tests, clinical review or pilot acceptance.


## Verified repository milestone — 2026-12-10

- [x] PR #59 merged after GitHub Actions CI and Vercel check passed; content remains draft.
- [x] PR #61 merged at `b5f786e346d43aafdbed51867d0d03211eab6c9e`.
- [x] PR #61 CI run #195 passed: TypeScript, lint, clinical draft validation (including structured case packages and approved level slugs), PWA shell, clinical-case contract, image-identification contract, production build, npm audit, and disposable PostgreSQL migration/RLS/evaluator assertions.
- [x] All 12 Foundations levels have draft lesson packages; 95 standalone questions plus 8 case decision questions; 8 fictional/composite case briefs.
- [ ] Independent qualified clinical review and publisher release for every level and case.
- [ ] One qualified independent reviewer with medication-safety competence for Medication Safety Fundamentals and medication-related cases.
- [ ] Enter each case brief as a non-scored clinical_case item and its decision point(s) as separate required question items through the authenticated workbench; verify live player retrieval and server-side evaluation.

## Live database and security — still blocked on owner-controlled access

- [ ] Confirm recoverable database export/backup using an approved free method before further live migrations.
- [ ] Reconfirm exact NurseQuest Supabase project and remote migration history.
- [ ] Apply migrations 016–017 only after backup, SQL review, dry run and explicit owner approval.
- [ ] Verify live schema objects, RLS policies, grants, Auth profile trigger and role bootstrap.
- [ ] Test learner A/B isolation and denial of draft content, answer keys, reward-ledger writes and staff-role changes through the authenticated Supabase API using separate test accounts.
- [ ] Verify editor/reviewer/publisher separation and reviewer independence using real qualified staff accounts.
- [ ] Verify clinical error-report submission and review workflow in production.

## Real-device and pilot gates

- [ ] Verify the latest main deployment reaches Vercel READY and inspect production build/runtime status.
- [ ] Test signed-out desktop access, signup, email confirmation, login, logout, session refresh and learner profile persistence in a real browser.
- [ ] Test desktop responsive layout and full learner quest flow with reviewed/published test content.
- [ ] Install the PWA on at least two real Android devices; verify install prompt, app icon/name, launch, navigation and update behavior.
- [ ] Test saved lesson open/read/remove in airplane mode; confirm no offline progress writes are falsely shown as synchronized.
- [ ] Complete accessibility, functional, privacy and security checks before recruiting pilot participants.
- [ ] Conduct the 20–30-person pilot using `docs/PILOT_PLAN.md`; collect consented, minimal feedback and log defects.
- [ ] Resolve all critical/high-severity defects and review pilot findings before public launch.


## Fresh production audit — 2026-12-11
- [ ] Apply migration 022 only after explicit owner approval; it fixes the malformed learner clinical-reference policy. Verify policy definition and learner-visible reference behavior afterward.
- [ ] Apply migration 023 only after explicit owner approval; it adds the clinical-case authoring RPC. Verify authenticated editor authorization and draft-only atomic bundle creation against the production project only after approval.
- [x] Read-only audit confirmed production migration history through 021; 022/023 remain unapplied.
- [x] Read-only audit confirmed production hierarchy has 8 worlds (1 published), 4 published regions, 12 draft levels, 1 draft quest and 2 content versions (1 published, 1 reviewed). The single published version is not sufficient to make the Foundations Realm learner-ready.
- [x] Read-only audit confirmed learner clinical-reference policy currently compares reference FK to content-version ID; this is a release-blocking policy defect tracked by migration 022.
- [ ] Do not mark content delivery or clinical references ready until the policy fix is applied and the full parent publication hierarchy plus live learner API access are verified.



## Learner dashboard correction checkpoint — 2026-12-14
- [x] Exact-head CI run #749 passed TypeScript, lint, clinical/PWA/case/image validators, production build, dependency audit and database migration/evaluator regression tests for `391b5e2c431b2ce3b37cefd782d8f0e951039b8f`.
- [x] Exact-head Vercel preview deployment reached READY.
- [x] Preview landing page, manifest, service worker, offline fallback routes and 192/512 SVG icons return HTTP 200.
- [x] Unauthenticated dashboard access redirects to /login.
- [ ] Inspect authenticated dashboard/navigation at 320px, 360px, 390px, tablet and desktop widths.
- [ ] Verify staff-only workbench visibility with separate learner and authorized staff identities.
- [ ] Run authenticated learner quest start/resume, correct/incorrect submission, explanation, attempt persistence, reward idempotency and revision scheduling tests.
- [ ] Install on real Android device(s) and test saved lesson read/remove in airplane mode.
- [ ] Complete separate-identity API isolation, live clinical issue-report submission/review, backup/restore and pilot acceptance.



## Latest learner dashboard and MVP inventory checkpoint — 2026-12-14
- [x] Exact-head CI run #754 passed both verification and database-migrations jobs for `92ea4f69e268c9b4ca38085b25baf878d35c4f21`.
- [x] Exact-head Vercel preview deployment reached READY.
- [x] Production read-only inventory: 12 published levels, 12 published quests, 117 published content versions (12 lessons, 105 questions).
- [x] Confirmed eight clinical-case packages are repository drafts, not published production case content; no boss-battle quest is published.
- [ ] Import cases through authorized draft workflow, obtain qualified clinical review and publish only after approval; implement/verify case decision flow.
- [ ] Prepare, clinically review and publish the boss-battle package through the approved workflow.
- [ ] Authenticated owner visual review and learner/staff E2E on latest preview.
- [ ] Owner enablement of leaked-password protection; function-by-function SECURITY DEFINER audit and real separate-identity API isolation.
- [ ] Android install/offline tests, live clinical error-report submission/review, backup/restore and pilot gates.


## 2026-12-14 — dashboard layout polish checkpoint
- [x] Collapsible navigation drawer implemented and exact-head CI passed previously on commit `f878d3e02a45ef4ee380353b417323ceddcc0302`.
- [x] Dashboard header aligned to the left; spacing and stat/progress card proportions tightened.
- [x] Mission cards use responsive auto-fit columns; stable mission IDs used as React keys.
- [x] Foundations region cards display database-sourced descriptions, completion states, level counts and progress bars.
- [x] Stale active-session fallback now resolves the next eligible published quest; CTA label reflects the resolved active quest.
- [x] Exact-head GitHub Actions run #759 passed verify and database-migrations for `f272e3a58cad413aa27736e60ec9c154e91a404a`.
- [ ] Confirm final Vercel preview state and inspect authenticated dashboard at mobile/tablet/desktop widths.
- [ ] Complete authenticated learner quest start/resume, correct/incorrect submission, feedback, persistence, reward idempotency and revision scheduling tests.
- [ ] Complete remaining clinical cases/boss battle review/publication, security, Android/offline, backup/restore and pilot gates.


## Foundations import map
- [ ] Exact-head CI validates the 12-level/eight-case manifest and all draft packages.
- [ ] Verify the content-editor-only quest-map and reference-upsert actions in isolated Auth/browser tests.
- [ ] Verify package imports are idempotent and leave every item in draft.
- [ ] Confirm private answer keys are absent from public package files and are imported only through the protected overlay path.
- [ ] Complete qualified clinical review and separate publisher authorization before any import is submitted or published.


---

# Additional integration and reviewer test evidence from stacked implementation

## Level-based clinical reviewer workflow — CI run #106 / isolated browser run #106

- [x] Exact-head TypeScript, lint, production build and database-migrations CI passed.
- [x] Disposable Supabase starts with per-run ports; all migrations apply cleanly.
- [x] Disposable editor, two independent clinical reviewers and learner accounts are created with masked ephemeral passwords.
- [x] Incomplete level submission is rejected; no partial decisions are written.
- [x] One level submission records every item decision in one action.
- [x] First reviewer does not prematurely release content; second distinct reviewer satisfies both independent approval gates.
- [x] Content author can see item-specific comments, evidence, calculation working and overall level comments from both reviewers.
- [x] Calculation questions require independent working before approval submission.
- [x] Existing lost-response/retry browser test passes.
- [x] Learner sign-in and region → level → quest journey passes at desktop (1440×1000) and mobile (390×844); no staff-only navigation is exposed to learner.
- [x] Browser console, uncaught page errors and failed network requests are clear.
- [x] Disposable database reconciliation confirms both synthetic items are reviewed with two distinct approvals each and existing import/learner records match expected counts.
- [x] Disposable Supabase stack is stopped successfully.
- [ ] Apply `20261214000100_level_review_batch.sql` to production only after explicit owner approval.
- [ ] Review the protected exact-head preview and obtain owner approval before merging PR #97.

## Protected Foundations import pipeline — latest passing CI run #48873797252 (head e6ea08e7)
- [x] Clean locked dependency installation (`npm ci`) on `feat/foundations-private-content-import`.
- [x] TypeScript and lint on the importer branch.
- [x] Clinical draft, PWA, Foundations import-map, private-overlay generator, clinical-case and image-identification validators.
- [x] Generate all 20 empty private answer-key overlay templates in the CI workspace; `content/private/` remains gitignored.
- [x] Production build and high-severity dependency audit.
- [x] Apply all repository migrations in order to disposable PostgreSQL 16 in CI.
- [x] Atomic assessment bundle regression: one lesson and scored question persist as draft, private answer key is stored in the protected table, and a failed question causes the lesson write to roll back.
- [x] Clinical-case bundle regression: case brief remains a non-scored item and decision point is a separate question with private key.
- [ ] Obtain a passing Vercel deployment status for the exact PR head; currently blocked by the free-plan daily deployment limit.
- [ ] Test the importer through the live authenticated staff workbench and actual Supabase REST/Auth identities.
- [ ] Complete production draft import and exact content/reference/key reconciliation after deployment and owner approval.
- [ ] Complete qualified independent clinical review and publication gates.

 > CI run #48873797252 verifies the explicit case-level mapping, Level 1 idempotent reuse and corrected original case-authoring migration version/order, as well as the code and disposable PostgreSQL migrations. It does not verify production Vercel deployment or live Auth/REST behavior.

 It does not verify production Supabase API behavior, Vercel deployment, clinical correctness, real reviewer qualifications or publication readiness.

# Testing Checklist

## Phase 0 — Initialization
- [ ] Repository is separate from MedSurg Mentor.
- [ ] No secrets committed; `.env.example` contains placeholders only.
- [ ] Dependencies install from the lockfile in a clean environment.
- [ ] TypeScript check passes.
- [ ] Lint passes.
- [ ] Production build passes.
- [ ] App loads at mobile and desktop breakpoints.
- [ ] Supabase Auth endpoint is reachable (does not substitute for flow testing).
- [ ] Signup, login, logout, session persistence and refresh are tested through the application.
- [ ] Database connection is tested through the application using the publishable key.
- [x] Free-tier production deployment succeeds without enabling paid services; latest deployment is READY. Live app flow verification remains pending.
- [x] Deployed environment variables are configured without exposing secrets (Production scope; values not exposed).

## Database and authorization
- [ ] Migrations apply to a clean Supabase project in order.
- [ ] Migration state is recorded and a documented recovery/rollback approach exists.
- [ ] RLS is enabled on every table exposed through the Supabase API.
- [ ] Learner A cannot read or modify Learner B's profile, attempts, progress, rewards or assessment records.
- [ ] Learners cannot read draft, in-review or retired clinical content.
- [ ] Learners cannot read private answer keys, scoring secrets or staff review notes.
- [ ] Learners cannot grant roles, publish content, alter review decisions or create formal assessor records.
- [ ] Content editors cannot approve their own submissions.
- [ ] Reviewers cannot grant themselves publisher or administrator roles.
- [ ] Published content versions and review history cannot be silently overwritten.
- [ ] Duplicate completion/retry requests cannot award duplicate XP or coins.
- [ ] Client requests cannot choose arbitrary reward amounts, event types, mastery values or unlock states.
- [ ] Privileged database functions validate caller identity, role, ownership, input and state transitions.
- [ ] RLS is tested through the actual Supabase API with separate test identities, not only SQL Editor queries.
- [ ] Account deletion and audit-record retention behavior is tested against the approved retention policy.

## Learning and progression (later phases)
- [x] Seven scored formats have server-side evaluation: MCQ, true/false, multiple-select, matching, ordering, calculation and image-identification.
- [x] Structured clinical-case brief presentation is implemented as a non-scored content item; PR #36 CI contract check passed.
- [ ] Case decision-point sequencing/branching, dedicated adaptive evaluator and clinical-case assessment tests (not implemented).
- [x] Image-identification question contract, attributed image presentation, HTTPS/alt/source/licence validation and server-side option-ID evaluator merged in PR #38; CI run #149 passed.
- [ ] Verify actual image source rights and clinical correctness for each image before publication.
- [ ] Correct answers are evaluated on a trusted server-side path.
- [ ] Attempts persist correctly and are isolated by user.
- [ ] Repeating a question does not falsely establish mastery.
- [ ] Mastery evidence includes varied items, formats, application and retention.
- [ ] XP, coins, streaks, unlocks and mastery are validated server-side.
- [ ] Clinical content cannot be published without qualified review.
- [ ] Medication calculations, emergency/resuscitation content and invasive-procedure content receive heightened review.
- [x] Learners have a content-version-linked issue-report form with server-side authentication, category/description validation and own-report RLS insertion. Automated CI and live submission verification are pending.
- [ ] Procedural assessment is not conflated with quiz scores.

## PWA and release (later phases)
- [x] PWA manifest, app icons, service-worker registration and offline fallback implemented; PR #33 CI passed. PR #34 source-level PWA validator also passes in CI.
- [ ] Installation tested on real Android devices.
- [ ] Offline shell tested in browser/device airplane mode.
- [x] Selected published lesson text can be explicitly saved to device-local IndexedDB and opened from the offline lesson library; PR #40 CI run #153 passed source validation.
- [ ] Verify save/read/remove and offline route/client asset behavior in real browsers and Android airplane mode.
- [ ] Offline progress synchronization handles conflicts and failures safely (not implemented; no offline writes are currently cached).
- [ ] Functional, security, clinical and responsive checks completed.
- [ ] Pilot feedback reviewed before public launch.


## Phase 0 additions — pending execution
- [ ] Run clean `npm ci` on the migration branch.
- [ ] Run typecheck, lint, production build and npm audit on the migration branch.
- [x] Confirm GitHub Actions CI workflow executes and passes (main CI run #175 passed for commit `86142d91e6ecd66db4d1595971f2740ddbf2c05b`).
- [ ] Test sign-up with email confirmation enabled and disabled.
- [ ] Test sign-in, sign-out, session refresh and expired-session behavior.
- [ ] Confirm unauthenticated users cannot access the dashboard.
- [ ] Apply migrations to a disposable Supabase project and inspect all constraints, triggers, grants and RLS policies.
- [ ] Test all allowed/denied RLS cases using separate real Auth identities through the API.
- [ ] Confirm learner answer-key queries are denied.
- [ ] Confirm staff roles cannot be self-assigned and content/reward writes are only possible through future trusted server paths.


## Production deployment checkpoint — 2026-12-09
- [x] Vercel Production contains `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- [x] Fresh production deployment from main commit `08285a1007c9ebac62701cdfb7d8b80fcd6148b1` reached `READY`.
- [ ] Verify public landing page access and deployment-protection behavior from a normal signed-out browser.
- [ ] Complete production signup, email confirmation, login, logout, session refresh and profile persistence.
- [ ] Submit a test clinical-content report through the production learner UI.
- [ ] Test learner A/B isolation and denial of draft content and answer-key reads through the live Supabase API.
- [ ] Apply reviewed migrations 016–017 to live Supabase after confirming a recoverable database export; verify remote migration history and live evaluator/boss-battle behavior.
- [ ] Test production learning sessions and all seven scored formats with published test fixtures; no clinical content is currently published.


## Latest production checkpoint — 2026-12-09
- [x] Latest main commit `86142d91e6ecd66db4d1595971f2740ddbf2c05b` passed GitHub Actions CI run #175.
- [x] Vercel Production deployment `dpl_CZoybY5EdRM57Z8iBrB2xBnQT5Gv` reached `READY` and carries the stable production alias.
- [ ] This does not replace signed-out browser visual review, live Auth/RLS tests, Android install/offline tests, clinical review or pilot acceptance.


## Verified repository milestone — 2026-12-10

- [x] PR #59 merged after GitHub Actions CI and Vercel check passed; content remains draft.
- [x] PR #61 merged at `b5f786e346d43aafdbed51867d0d03211eab6c9e`.
- [x] PR #61 CI run #195 passed: TypeScript, lint, clinical draft validation (including structured case packages and approved level slugs), PWA shell, clinical-case contract, image-identification contract, production build, npm audit, and disposable PostgreSQL migration/RLS/evaluator assertions.
- [x] All 12 Foundations levels have draft lesson packages; 95 standalone questions plus 8 case decision questions; 8 fictional/composite case briefs.
- [ ] Independent qualified clinical review and publisher release for every level and case.
- [ ] Two distinct qualified reviewers for Medication Safety Fundamentals and medication-related cases.
- [ ] Enter each case brief as a non-scored clinical_case item and its decision point(s) as separate required question items through the authenticated workbench; verify live player retrieval and server-side evaluation.

## Live database and security — latest read-only checkpoint
- [x] Confirmed the NurseQuest Supabase project is ACTIVE_HEALTHY.
- [x] Confirmed production migration history contains versions 001–023, including migrations 022 and 023.
- [x] Confirmed migration 022's learner clinical-reference policy fix and migration 023's role-checked clinical-case authoring RPC were applied and verified in the prior owner-approved production checkpoint.
- [ ] Apply repository migrations 202612120002 (Foundations quest mapping/reference upsert), 202612120003 (atomic assessment package importer) and 202612120005 (clinical error report review workflow) only after exact-head CI, deployment gate, recoverable backup evidence and explicit owner approval.
- [x] Restore the case-authoring migration under its original version `20261211155704`, matching the already-applied production migration history; verify the CLI recognizes it as applied before pushing pending migrations.
- [ ] Confirm a recoverable database export and perform a restore test before further production migrations.
- [ ] Test learner A/B isolation and denial of draft content, answer keys, reward-ledger writes and staff-role changes through the authenticated Supabase API using separate real Auth identities.
- [ ] Verify editor/reviewer/publisher separation and reviewer independence using real qualified staff accounts.
- [ ] Verify clinical error-report submission and review workflow in production.
- [ ] Review the current Supabase security warnings individually: leaked-password protection is disabled and 23 authenticated-callable SECURITY DEFINER functions are reported. Do not blanket-revoke intentionally role-checked functions.

## Real-device and pilot gates

- [ ] Verify the latest main deployment reaches Vercel READY and inspect production build/runtime status.
- [ ] Test signed-out desktop access, signup, email confirmation, login, logout, session refresh and learner profile persistence in a real browser.
- [ ] Test desktop responsive layout and full learner quest flow with reviewed/published test content.
- [ ] Install the PWA on at least two real Android devices; verify install prompt, app icon/name, launch, navigation and update behavior.
- [ ] Test saved lesson open/read/remove in airplane mode; confirm no offline progress writes are falsely shown as synchronized.
- [ ] Complete accessibility, functional, privacy and security checks before recruiting pilot participants.
- [ ] Conduct the 20–30-person pilot using `docs/PILOT_PLAN.md`; collect consented, minimal feedback and log defects.
- [ ] Resolve all critical/high-severity defects and review pilot findings before public launch.


## Fresh production audit — 2026-12-11 (read-only recheck)
- [x] Production migration history includes 001–023; migrations 022 and 023 are present and were applied in the prior owner-approved checkpoint.
- [x] Read-only inventory: 8 worlds (1 published), 4 regions, 12 levels (0 published), 1 quest, 2 content items, 2 content versions, 0 private answer keys and 2 review-decision rows.
- [x] Confirmed the Level 1 published lesson content matches the public package exactly; its existing three references include the two package references plus an additional NICE reference.
- [x] Confirmed the Level 1 required MCQ item already exists at sort order 2 but has no content version or private answer key. The updated importer now reuses this item and the existing matching lesson rather than creating duplicates; exact-head CI remains pending.
- [ ] Apply repository migrations 202612120002, 202612120003 and 202612120005 only after exact-head CI, deployment gate, recoverable backup evidence and explicit owner approval.
- [x] Case-authoring migration file uses the original production version `20261211155704`; no duplicate migration version is pending.
- [ ] Do not mark Foundations content learner-ready until all packages are imported, every scored item has a private answer key, qualified reviews are complete, the full parent hierarchy is published and live learner API access is verified.

## 2026-12-11 — Foundations package import pipeline

- [x] CI: canonical import map validation for 12 level packages and eight case packages.
- [x] CI: database migration applies and tests quest mapping/reference registration idempotence.
- [x] CI: lesson bundle import persists draft lesson and reference link without public answer-key data.
- [x] CI: TypeScript, lint, content validators, PWA validator, case contract, image-identification contract, production build and dependency audit pass (run 48868669352).
- [ ] Vercel exact-head preview for PR #90 — blocked by free-plan build-rate limit; do not merge until required status passes.
- [ ] Apply repository migrations 202612120002, 202612120003 and 202612120005 to production only after exact-head CI, deployment gate, recoverable backup evidence and explicit owner approval; case-authoring migration `20261211155704` is already applied in production.
- [ ] Import the 12 lessons to production and verify draft inventory.
- [ ] Author and validate private answer-key/scoring-rule overlays for scored questions and case decisions.
- [ ] Import the 95 standalone questions and eight case decision questions; import eight case briefs as separate non-scored items.
- [ ] Submit selected versions for independent clinical review and verify real reviewer account sees review packets.
- [ ] Complete qualified review (two independent reviewers for medication content) before any publication.


## Explicit case destination mapping — CI run #48873010832
- [x] Every case package declares a production level that exists in the approved 12-level map and belongs to the same region.
- [x] The clinical-case staff action resolves exactly one quest using both region and level; ambiguous or missing mappings fail before case creation.


## Full-package importer reconciliation — CI run #48873010832
- [x] Existing matching lesson is reused without a duplicate version or content item.
- [x] Existing matching question item without a version receives its first version and protected answer key.
- [x] Existing completed question is reused only when content, private answer key, scoring rules, evaluator and required references match.
- [x] Conflicting existing content aborts the entire bundle without partial lesson/question writes.
- [x] Repeating an identical package import creates no duplicate items or versions.


## Latest live security and deployment checks — 2026-12-11
- [x] Read-only Supabase security check returned complete coverage; it reported leaked-password protection disabled and 23 authenticated-callable SECURITY DEFINER functions for targeted review.
- [x] Confirmed there is no Vercel deployment for the exact current PR #90 or PR #91 head. An earlier READY preview is from an older PR #91 commit and does not satisfy the current exact-head deployment gate.
- [ ] Obtain exact-current-head GitHub CI and Vercel status before merging either stacked PR.


## Case-authoring migration version reconciliation — CI run #48873797252
- [x] Repository migration file restored to original production version `20261211155704`; its SQL content is byte-identical to the migration already recorded in production.
- [x] Complete ordered migration suite passed on the corrected file order in disposable PostgreSQL 16.


## Private answer-key structural validator — CI run #48879393895
- [x] Synthetic tests accept valid MCQ, true/false, multiple-select, matching, ordering, calculation and image-identification keys.
- [x] Synthetic tests reject missing/extra slugs, unknown option IDs, duplicate selections, incomplete matching maps, invalid ordering permutations, mismatched calculation units and invalid tolerances.
- [x] Validator and regression tests pass in Node 22 GitHub Actions.
- [x] Validator is explicitly structural and does not claim clinical correctness or approval.


## Latest live Supabase access-control spot-check — 2026-12-11
- [x] Confirmed all 31 public tables have RLS enabled.
- [x] Confirmed anon and authenticated roles cannot directly SELECT private `question_answer_keys` or `user_roles`.
- [x] Confirmed zero authenticated-callable SECURITY DEFINER functions are executable by anon.
- [ ] Complete separate real Auth identity REST tests for learner A/B isolation and staff role boundaries.
- [ ] Enable leaked-password protection after confirming the owner-approved Auth policy and testing the sign-up/login impact.


## Dosage-calculation content gap — not complete
- [x] Confirmed the platform has a server-side calculation evaluator.
- [x] Confirmed the current dosage-calculation level package contains five questions.
- [ ] Add actual calculation-format questions only after specialist content design, jurisdiction-specific source review, explicit unit/tolerance rules and two independent qualified reviewers.
- [ ] Test numeric answer handling, units, tolerance boundaries, invalid tolerance rejection and learner feedback with synthetic fixtures before clinical content review.
- [ ] Do not represent the dosage-calculation level as complete until the above gates pass.


## Preliminary source jurisdiction/currency review — human review required
- [x] Official source landing-page/metadata audit recorded in `docs/FOUNDATIONS_REFERENCE_AUDIT.md`.
- [x] Confirm NAFDAC 2024 adverse-reaction reporting guideline is mapped to the medication error-reporting question.
- [x] Confirm NAFDAC GVP 2021 is not cited in the current package set; do not reintroduce it without current-status confirmation.
- [x] CHEW-only CHPRBN standing orders have been removed from the RN learning package.
- [ ] Verify UK NICE guidance is supplementary and not misrepresented as Nigerian policy.
- [ ] Check for newer Nigerian IPC guidance and attach exact source page/section for each clinical claim.


## Level 1 source-to-claim review — reviewer sign-off outstanding
- [x] Desk-check the assessment/process claims against the cited StatPearls and Open RN chapters.
- [x] Desk-check adult consent, autonomy and confidentiality statements against the current NMCN Code page.
- [x] Desk-check the six observations and individualized monitoring-plan factors against NICE CG50.
- [ ] Qualified Nigerian reviewer to confirm current NICE CG50 status and local applicability, or replace/supplement with current Nigerian guidance before approval.


## IPC source-to-claim desk check — qualified sign-off outstanding
- [x] Located the cited Nigerian manual sections for chain of infection, Standard Precautions, hand hygiene, PPE/gown selection, Transmission-based Precautions, aseptic technique and waste management.
- [ ] Confirm with NCDC/FMoH/IPC authority whether the 2021 manual has been reviewed or superseded since its stated three-year review cycle.
- [ ] Reviewer to check every distractor, answer key and rationale against exact page/table and current facility policy.


## Vital-signs and medication source review — sign-off outstanding
- [x] Desk-check temperature/pulse/BP/respiratory/SpO2 technique claims against OpenStax and Open RN educational chapters.
- [x] Record the Open RN vs OpenStax SpO2 reference-range difference; current questions do not test a normal-range threshold.
- [ ] Confirm current Nigerian/facility protocols before adding normal vital-sign thresholds or escalation rules.
- [x] NAFDAC 2024 reporting guideline is already mapped for suspected adverse-reaction reporting.
- [x] NAFDAC GVP 2021 is not cited in the current Foundations package set.
- [ ] Supply and review current facility medication administration/high-alert policies for medication-order questions.


## Basic Nursing Procedures source review — sign-off outstanding
- [x] Desk-check specimen collection, label verification, sharps disposal, hand hygiene and transport against WHO phlebotomy and Nigerian IPC manual.
- [x] Confirm tube colours/additives/order of draw are not treated as universal and require local laboratory confirmation.
- [ ] Retrieve and inspect FMoH National Patient Safety and Care Quality Policy 2024 PDF; map exact two-identifier and documentation claims to page/section.
- [ ] Confirm local facility identifier policy and specimen collection SOPs before clinical approval.


## Clinical-case source review — sign-off outstanding
- [x] Desk-check all eight case briefs and scored decision prompts against their assigned references.
- [x] Confirm cases are fictional and do not contain real patient identifiers, specific medication doses or treatment instructions.
- [ ] Inspect FMoH 2024 Patient Safety PDF and verify exact identity/identifier policy for Case 05.
- [ ] Qualified reviewers to verify each case, rationale, decision key and local escalation/policy language.


## Patient identification source jurisdiction correction
- [x] Excluded the similarly titled Ethiopian 2024 patient-safety guideline from Nigerian source authority.
- [ ] Inspect the official Nigerian FMoH 2024 policy PDF directly before verifying national two-identifier wording.


## Clinical error report review loop — CI run #48881549720
- [x] Disposable PostgreSQL migration applies cleanly after existing migration 202612120003.
- [x] Learner cannot resolve reports; reporter can read own report.
- [x] Clinical reviewer can read report queue and transition submitted → under_review → resolved/dismissed.
- [x] Reviewer identity and timestamps are recorded; reporter cannot review their own report.
- [x] Closed reports cannot be reopened.
- [x] Authenticated users cannot directly UPDATE reports; anon cannot execute the resolution RPC.
- [x] Staff dashboard lists reports and documents the action taken; TypeScript and production build passed.
- [x] Resolving a report does not automatically modify or publish content.


## Medication reference mapping
- [x] NAFDAC 2024 adverse-reaction reporting guideline checked for effective/review dates and scope; mapped to suspected ADR reporting education.
- [x] Removed non-supporting NAFDAC 2021 GVP citations from medication-order verification questions.
- [ ] Confirm the separate 2021 GVP guideline's current regulatory status before using it in any new content.
- [ ] Qualified reviewers must verify every medication claim and private answer key.


## Latest-head verification gate
- [x] Add test covering all 12 level packages and eight case packages against the private-overlay validator.
- [x] Remove stale lesson-level NAFDAC_GPV_2021 keys found by CI.
- [x] Current staff page includes `reportsResult` in Promise.all destructuring after CI's TypeScript finding.
- [ ] Obtain a fresh CI run on the exact latest PR head and confirm TypeScript, content validation, whole-catalogue overlay compatibility, production build and database migration/runtime suite all pass.


## Temperature and Pulse jurisdiction correction
- [x] Removed CHEW-specific CHPRBN standing orders from the registered-nurse learning package.
- [x] Added NMCN Code as Nigerian nursing-professional reference for documentation/accountability.
- [ ] Reviewer to confirm exact documentation clauses and local facility policy.


## Clinical reference mapping corrections — CI run #48881941719
- [x] Medication adverse-reaction reporting uses NAFDAC 2024 guidance (effective 14 October 2024; review due 13 October 2029).
- [x] Non-supporting NAFDAC GVP 2021 citations and stale lesson-level reference keys removed from medication-order packages.
- [x] CHEW-specific CHPRBN standing orders removed from RN learning content and replaced with NMCN professional nursing reference where relevant.
- [x] CI run #48881941719 passed the content-draft validator and full verification after these corrections.


## CI run #432 — passed
- [x] TypeScript and lint.
- [x] Content drafts, PWA shell and Foundations import map validators.
- [x] Generate all 20 private overlay templates in CI.
- [x] Synthetic private-overlay validator tests.
- [x] Whole-catalogue compatibility test across 12 level and eight case packages.
- [x] Clinical case and image identification validators.
- [x] Production build and high-severity dependency audit.
- [x] PostgreSQL migration/runtime regression suite.
- [x] Run #48882004159 passed both jobs on code head `26a0c14ab1bddb419330403a8e21c9585b80d102`.
- [ ] Fresh CI is required only if subsequent code changes are made; latest follow-up is documentation-only.


## Final source-correction and report-workflow CI — run #48882004159
- [x] Both `verify` and `database-migrations` passed on branch head `26a0c14ab1bddb419330403a8e21c9585b80d102`.
- [x] Validated whole-catalogue private-overlay compatibility across all 12 level and eight case packages without authoring answer keys.
- [x] Verified NAFDAC 2024 source mapping, stale 2021 lesson reference removal, and CHEW source removal from RN content.
- [x] Verified clinical error report migration and staff queue code in the same clean CI suite.


## Respiratory/BP/oxygenation source review
- [x] Checked respiratory assessment and distress-recognition claims against Open RN 2021.
- [x] Checked BP cuff sizing/position and pulse-oximetry limitations against OpenStax 2023.
- [x] Added WHO 2011 pulse-oximeter manual for probe fit/signal/interference details.
- [ ] Reviewer to confirm local Nigerian escalation pathways and verify that no anesthesia-only thresholds/treatments are applied to general ward patients.


## Pulse oximetry skin-pigmentation content
- [x] FDA device-safety source checked; current page documents ongoing accuracy concerns and contributing factors.
- [x] Lesson and artifact question include a cautious skin-pigmentation accuracy caveat.
- [ ] Qualified reviewer to verify exact wording and applicability; FDA 2025 performance guidance is draft, not final.


## Remaining MVP content gates
- [ ] Create and map one Foundations boss-battle quest/package; backend mechanics exist, but no Foundations boss-battle content is present in the current 12 level/eight case package manifest.
- [ ] Fresh CI for the latest WHO/FDA pulse-oximetry content/reference changes.
- [ ] Qualified clinical review for all content, private keys and source mapping.


## Specimen collection reference currency
- [x] Add FMoH National Guideline for Medical Laboratory on Biosafety and Biosecurity, First Edition March 2026, for Nigerian specimen/laboratory biosafety and transport.
- [x] Map FMoH 2026 guidance to specimen labelling, errors and dispatch content.
- [ ] Confirm receiving-laboratory SOPs for specimen-specific collection, storage and transport requirements.
- [ ] Inspect the actual FMoH 2024 Patient Safety Policy and NMCN Code clauses before approving patient-identification/documentation claims.


## NMCN / documentation source precision
- [x] Verify accessible official NMCN Code text and update source metadata to directly supported provisions.
- [x] Remove NMCN citation from Temperature and Pulse's route documentation item.
- [ ] Verify detailed charting rules against the full FMoH Patient Safety Policy or approved facility SOP; the Ministry's linked PDF is not yet readable in the audit.


## Documentation / record integrity source review
- [x] National Health Act 2014 checked: sections 25–29 mapped to record creation, confidentiality, access, protection and falsification/unauthorised alteration.
- [x] Documentation lesson correction wording narrowed to Act-supported record-integrity concepts.
- [ ] Reviewer to verify exact local SOP for timing, late-entry format, approved abbreviations and correction method.


## Medication safety source/wording review
- [x] WHO Medication Without Harm 2024 and WHO high-risk situations 2019 checked for scope.
- [x] Medication-error incident reporting distinguished from suspected ADR pharmacovigilance reporting.
- [x] Content-review two-reviewer requirement separated from bedside calculation verification.
- [ ] Two distinct qualified reviewers to validate all medication content and private answer keys.


## Foundations reference audit status matrix
- [x] 12-level source audit status consolidated in `docs/FOUNDATIONS_REFERENCE_AUDIT.md`.
- [ ] Complete remaining preliminary source checks for hand hygiene/PPE, aseptic practice/waste, patient identification/preparation and medication-order checks.
- [ ] Complete specialist dosage-calculation content with two independent reviewers.
- [ ] Complete independent clinical review for all levels and cases before any publication.


## Hand hygiene/PPE source mapping
- [x] WHO 2022 source mapped to handrub/handwash durations, visible soiling and glove-use questions.
- [ ] Confirm NCDC/FMoH IPC manual review status after its three-year review cycle.


## Aseptic practice source metadata
- [x] Correct WHO injection toolkit reference to the official publication page.
- [ ] Qualified reviewer to verify each aseptic/sharps/waste question against exact WHO/NCDC sections and local waste policy.


## CI run #471 — passed
- [x] Exact-head run #48884090482 passed `verify` and `database-migrations` on `1402fda76f7614b824cb9ec343a1d9991ee3863f`.
- [x] WHO injection toolkit URL correction included.
- [x] WHO hand hygiene, NHA, NAFDAC, FMoH 2026, private-overlay and full catalogue compatibility checks passed.
