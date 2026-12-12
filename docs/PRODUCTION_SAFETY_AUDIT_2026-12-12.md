# NurseQuest production-safety audit — 2026-12-12
**Environment:** NurseQuest Supabase project, read-only inspection.  
**Plan/budget:** Supabase Free; approved project budget remains $0 / ₦0.  
**No production writes were performed during this audit.**

## 1. Current production state observed

- Project status: `ACTIVE_HEALTHY`.
- Database engine: PostgreSQL 17.12.
- Organisation plan: Free.
- No Supabase development branches are currently listed.
- Production migration history contains 23 entries: migrations 001–020 plus three timestamped migrations (`20261211142443`, `20261211155648`, `20261211155704`).
- The integration branch contains additional Foundations import/review migrations that are not yet in production. Do not apply them until backup, restore and owner-approval gates pass.

## 2. Security Advisor and database inspection

### Positive observations
- Security Advisor returned no critical-severity security findings at this inspection.
- All 31 inspected public tables have RLS enabled.
- Read-only SQL confirmed no `anon` role can execute any inspected public `SECURITY DEFINER` function.
- The inspected staff-sensitive functions (`grant_staff_role`, `revoke_staff_role`, content creation, review decisions and publishing) check the authenticated actor and the required staff role. `has_role` derives role membership from `auth.uid()`; authors cannot review their own content; publishing requires the publisher/administrator role and the required distinct reviewer approvals.
- Learner submission/session functions inspected use `auth.uid()` and check ownership of the relevant learning session before accepting attempts/completion.

### Warnings requiring deliberate disposition
- Security Advisor reports 23 public `SECURITY DEFINER` functions callable by `authenticated`. This is a warning requiring continued function-by-function authorization review, not proof that every function is vulnerable. The inspected role-gated/learner-owned functions have explicit checks. Keep a regression test for every exposed RPC; do not blindly revoke execution or change them to `SECURITY INVOKER` without verifying call paths.
- Twelve multiple-permissive-policy warnings affect authenticated SELECT policies on published content/staff views and clinical-error/review tables. They are performance/maintainability warnings; consolidate only after proving the combined predicates preserve intended learner, author and staff access.
- Leaked Password Protection is disabled. Supabase documents this feature as Pro-plan-and-above; do not upgrade or incur cost under the current $0 budget. Keep strong password requirements, email confirmation and MFA where available, and record the plan limitation.

### Not yet verified
- A read-only production SQL role-impersonation test was run for two existing Auth identities. For each actor, `auth.uid()` resolved to that actor, exactly one own profile row was visible, and zero other-user profile, reward-ledger, question-attempt or quest-progress rows were visible. The test ran in rolled-back read-only transactions; no rows were changed.
- This is database-role/RLS evidence, not a full HTTP/API test using two real signed Auth JWTs. Cross-account REST requests and write-denial tests remain open.
- RLS is enabled but not forced on the inspected public tables. This is typical for Supabase table ownership; it reinforces why tests must use actual `anon`/`authenticated` roles and not the postgres/service-role bypass.
- Storage object access and actual bucket/file recovery were not tested.

## 3. Backup and restore — BLOCKED

A dedicated zero-cost runbook is now committed at `docs/PRODUCTION_BACKUP_RESTORE_RUNBOOK.md`. It prepares a fresh custom-format export using the owner's local PostgreSQL 18.7 tools, verifies the archive TOC and checksum, and defines an isolated restore checklist. The export and restore have not yet been executed.

- Supabase Free does not provide automatic daily database backups or PITR. The official guidance recommends regular manual exports using the Supabase CLI.
- The previously recorded `nursequest-full-pre-migrations-016-017.dump` predates later production migrations and has not been superseded by a verified current export.
- The prior local restore was partial: application schema/data counts were recovered, but the exercise stopped because local `supabase_vault` was unavailable; managed services, ownership/grants and related configuration were not fully restored.
- Therefore there is no verified, current, complete production recovery point. Do not run production migrations/imports or publish content.

### Required zero-cost backup work
1. From a trusted, up-to-date NurseQuest checkout on the owner's machine, create a fresh production export using the current Supabase CLI and/or the existing PostgreSQL 18.7 tooling. Verify the command's resolved target is the NurseQuest project before dumping.
2. Preserve database schema and data, roles/privileges where available, Auth-related recovery requirements, Storage object files, Storage metadata, extension inventory, Auth configuration, Edge Function source/configuration and environment/secret inventory separately. A Supabase CLI `db dump` excludes Supabase-managed schemas such as `auth` and `storage` and does not include data/custom roles by default; do not label a schema-only dump as a full backup.
3. Store encrypted copies in at least two owner-controlled locations. Never commit dumps, credentials, service-role keys or private answer keys to Git.
4. Restore to a genuinely isolated local/disposable target. Verify schema, migration history, row counts, RLS/policies/grants, Auth-user recovery, extensions, storage objects and app login. Document limitations where managed services cannot be reproduced locally.
5. Record checksum, export timestamp, source project ref, CLI/pg_dump versions, restore target and verification results in the recovery log.

## 4. Cost and operational limits

- Supabase Free has no automatic daily backup or PITR; paid plan/add-ons are not approved.
- Supabase Free supports two active projects; NurseQuest and MedSurg Mentor are active. Do not pause either, commandeer an unrelated project or create a billable branch.
- Keep using ephemeral GitHub Actions infrastructure for CI; it is not a substitute for a recoverable production backup.
- No production migration, content import, review submission, approval, publication or deployment was executed during this audit.

## 5. Production release gate

**NOT READY FOR PRODUCTION MIGRATION, CONTENT IMPORT OR PUBLIC PILOT.**

Close these gates in order:
1. Current recoverable production export and a documented restore test.
2. Two-account production Auth/RLS isolation test with non-privileged JWTs.
3. Resolve the security advisor warnings with evidence-based decisions and regression tests.
4. Complete independent human clinical reviews and private key verification.
5. Obtain explicit owner approval for each production migration/import action.
6. Complete manual desktop and real Android/PWA QA.
7. Only then proceed to the controlled pilot.
