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
