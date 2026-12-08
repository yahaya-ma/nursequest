# Database Schema Plan

**Status:** Planning only. No Supabase project or database has been provisioned or inspected in this session. Do not run migrations until the actual schema, access model and project settings are reviewed.

Expected domains to model after requirements and threat review:
- User profiles and selected learning pathway.
- Worlds, regions, levels and quests.
- Lessons and versioned clinical content with review/publication metadata.
- Questions, question options, answer keys, rationales and format metadata.
- Clinical cases and case steps.
- Attempts, responses and learning activity.
- XP/coin ledger and achievement awards.
- Streaks, missions, unlock state and mastery evidence.
- Spaced-repetition schedule.
- Clinical content error reports.

Design constraints:
- Use stable identifiers and explicit relationships.
- Keep clinical content publication state auditable.
- Keep theoretical progress separate from assessor-recorded procedural assessment.
- Use append-only or otherwise auditable reward events where appropriate; never trust client-submitted reward totals.
- Enforce per-user access with RLS and test negative access cases.
- Avoid storing unnecessary sensitive health or patient data.

This is not a final schema. Produce migrations only after the detailed blueprint and access rules are reconciled.
