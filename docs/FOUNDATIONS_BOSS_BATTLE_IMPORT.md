# Foundations Guardian boss-battle import

## What this imports
The importer creates a separate `boss_battle` quest under the mapped draft level `basic-nursing-procedures/documentation-and-patient-comfort`. It never converts, renames or reuses the level's ordinary quest.

The database RPC `public.create_foundations_boss_battle_bundle` creates the quest and delegates the briefing/questions to the existing assessment-bundle importer in the same PostgreSQL transaction. If any question, private key, reference or content item fails validation, PostgreSQL rolls back the entire operation.

An identical re-import reuses the same boss quest and content versions. A conflicting quest with the same slug or sort order is rejected for manual reconciliation.

## Required local inputs
- The public boss package at `content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json`.
- A completed private overlay at `content/private/foundations-realm/foundations-boss-battle.private-overlay.json`. Generate an empty template with `mkdir -p content/private/foundations-realm
npm run generate:private-answer-key-template -- content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json > content/private/foundations-realm/foundations-boss-battle.private-overlay.json` and save it at that ignored path. Qualified humans must author and verify every answer key and scoring rule.
- An authenticated NurseQuest content-editor account. The editor role is checked inside the database function.

## Safe dry run
```bash
npm run import:foundations-boss-battle -- --dry-run
```

## Import
Set these environment variables in the local shell; do not commit them:
- `SUPABASE_URL` (or `NEXT_PUBLIC_SUPABASE_URL`)
- `SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- `NURSEQUEST_CONTENT_EDITOR_EMAIL`
- `NURSEQUEST_CONTENT_EDITOR_PASSWORD`
- Optional: `NURSEQUEST_BOSS_SORT_ORDER` (defaults to 2; must not conflict with another quest)

Then run:
```bash
npm run import:foundations-boss-battle
```

The script uses the public anon/publishable key and an authenticated editor session. It does not use or require a service-role key. It resolves the Foundations level map, upserts clinical references, maps references by their stable package keys, validates the private overlay and calls the atomic RPC.

## Safety boundaries
- Import status remains draft. No review submission, approval or publication is performed.
- The private overlay is ignored by Git and must never be committed or copied into learner-facing content.
- Never populate answer keys from guesses. A qualified reviewer must verify the clinical answer and rationale.
- Practical procedures and medication administration competence require supervised assessment; quiz scores are not competence certification.
- Do not apply the migration to the production Supabase project until the owner has explicitly approved migration deployment and the backup/restore checkpoint has been verified.
