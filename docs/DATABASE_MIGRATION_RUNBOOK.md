# Database Migration Runbook

**Status:** Prepared, not executed. No SQL in this directory has been applied to the live Supabase project.

## Migration order

Apply these files to a disposable Supabase project first, then to the intended project only after review and backup:

1. `001_identity_catalogue.sql`
2. `002_clinical_content.sql`
3. `003_learning_progression.sql`

Use the Supabase CLI migration workflow once the CLI is installed and linked to the correct project. Do not paste a partial migration into the SQL Editor or manually rerun a migration after an error. Check the migration state first.

## Before applying

- Confirm the project reference and environment are correct.
- Confirm the project is on the approved free tier.
- Export/backup the database before the first live schema change.
- Confirm the public schema is still empty or reconcile any objects that now exist.
- Review each migration in full.
- Apply to a disposable project and inspect the resulting schema, triggers, grants and RLS policies.
- Keep the Supabase service-role key out of the browser, Git, CI logs and project documentation.

## After applying

- Confirm all three migrations are recorded as applied.
- Confirm RLS is enabled on every application table.
- Confirm no authenticated/anonymous grants exist for answer-key tables.
- Confirm the auth-user trigger creates a profile and existing auth users have profiles.
- Confirm the four pathways, eight worlds and four Foundations Realm regions were seeded.
- Test with separate learner A, learner B, editor, reviewer, publisher and assessor accounts through the Supabase API.
- Verify cross-user reads/writes are denied, unpublished content and answer keys are inaccessible to learners, and learners cannot mutate rewards or role grants.
- Verify error reporting and assessor restrictions.
- Save the verification results in `PROJECT_STATUS.md`.

## Important limitations of this initial schema

- The migrations establish data structures and baseline RLS. They do not implement the application service layer, clinical content authoring UI, reviewer workflow, publisher workflow, server-side answer evaluator, reward engine, mastery algorithm, streak scheduler or assessor verification process.
- Staff content mutations and privileged progression writes must be implemented through authenticated server-side operations with explicit role/ownership/input validation. Do not expose service-role credentials to the client.
- The initial procedural-assessor role is only a protected authorization flag. NurseQuest must verify assessor eligibility outside learner-controlled profile data before granting it.
- Clinical error-report text must be accompanied by clear UI instructions not to submit patient-identifying information. Avoid collecting patient details.
- Account deletion, retention and audit-record policies still require a documented product/legal decision before public launch.
- Streak boundaries use the IANA timezone stored on the profile; validate timezone values in the application before accepting updates.
- High-risk clinical content must receive two independent qualified reviews before publication. The application must enforce this before enabling publication.

## Recovery

Do not improvise destructive rollback SQL against a live database. For a failed migration, capture the exact error, inspect which statements committed, inspect the migration history and schema state, then prepare a reviewed forward-fix or restore from the pre-migration backup. Keep migrations transactional and do not apply the next migration until the current one is verified.
