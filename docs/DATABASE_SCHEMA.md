# Database Schema Plan

**Status:** Planning only. Supabase free-tier project provisioned and inspected on 2026-12-08. The public schema currently contains no application tables. No application migrations have been applied.

## Expected domains

- User profiles and selected learning pathway.
- Worlds, regions, levels and quests.
- Lessons and versioned clinical content with review and publication metadata.
- Questions, question options, answer keys, rationales and format metadata.
- Clinical cases and case steps.
- Attempts, responses and learning activity.
- XP/coin ledger and achievement awards.
- Streaks, missions, unlock state and mastery evidence.
- Spaced-repetition schedule.
- Clinical content error reports.

## Design constraints

- Use stable identifiers and explicit relationships.
- Keep clinical content publication state auditable.
- Separate theoretical progress from assessor-recorded procedural assessment.
- Use auditable reward events; never trust client-submitted XP, coin totals or progression claims.
- Enforce per-user access with Row Level Security.
- Prevent ordinary users from publishing clinical content or changing protected reward records.
- Test both permitted and denied access cases.
- Avoid storing unnecessary sensitive health or patient data.
- Use server-side validation for rewards and progression.

## Security and implementation gates

Before creating or applying migrations:

1. Reconcile the schema against the approved Master Blueprint and Product Requirements.
2. Define table ownership and relationships.
3. Define roles and permissions.
4. Review every RLS policy.
5. Identify privileged server-side operations.
6. Define audit requirements for clinical content review and publication.
7. Prepare migration and rollback procedures.
8. Test access restrictions using representative user roles.

**Important:** Supabase project provisioning and Auth endpoint reachability do not mean the application database schema or authentication flows are complete.
