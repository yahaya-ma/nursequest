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


## Database backup and migration checkpoint — 2026-12-10
- [x] Create a full Docker-free PostgreSQL custom-format export before migrations 016–017.
- [x] Confirm the archive can be read by `pg_restore --list` (739 archive-list lines).
- [ ] Test restoring the archive into a separate disposable database; archive listing alone is not a restore test.
- [ ] Store a second secure copy of the backup.
- [ ] Confirm direct read-only `psql` authentication using the newly reset NurseQuest database password.
- [ ] Run and inspect the explicit custom-pooler migration dry run; the latest attempt failed authentication (SQLSTATE 28P01).
- [ ] Obtain explicit owner approval before applying migrations 016–017 to production.
