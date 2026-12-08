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