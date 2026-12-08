# Project Status

**Last updated:** 2026-12-08  
**Current phase:** Phase 2 — Learning Engine (in progress)  
**Status:** Phase 1 onboarding/profile foundation has been merged to `main`. Phase 2 has started on `phase-2/learning-engine-foundation` with a database-driven learning map and region routes. CI verification for this Phase 2 branch is pending.

## Completed and verified

- Separate NurseQuest repository: `yahaya-ma/nursequest`; independent of MedSurg Mentor.
- Product and engineering documentation maintained under `docs/`.
- Supabase free-tier project provisioned; credentials remain in ignored local configuration.
- Supabase browser/server clients use the publishable key and session cookies; no service-role key in browser.
- Public landing page, signup, login, logout, email confirmation callback, session refresh and protected dashboard implemented.
- Learner onboarding collects display name and one of four approved pathways; dashboard requires completed onboarding.
- Profile settings allow learners to update display name and pathway using authenticated, validated server action.
- Dashboard/profile navigation implemented.
- Phase 1 PR #8 merged to main: `32126cf157c629f79c7fede613b594a8c25995b6`.
- Phase 1 CI passed TypeScript, lint, production build, dependency audit and temporary PostgreSQL migration tests.
- Three initial migrations define identity/catalogue, clinical content/review and learning/progression structures.
- Migration CI applies migrations in a temporary PostgreSQL/Supabase-compatible environment and checks seed data, RLS and protected grants.
- Phase 2 branch adds migration 004 to publish only the Foundations Realm map shell and its four region records; no lessons or clinical content are published.
- Phase 2 branch adds authenticated database-driven `/worlds` and `/regions/[regionSlug]` routes and links the dashboard to the learning map.
- Latest main commit after Phase 1 merge: `32126cf157c629f79c7fede613b594a8c25995b6`.

## Phase 0 outstanding — not formally closed

- Apply migrations to the live Supabase project only after migration review and a rollback/backup plan. No live migration has been applied.
- Test real signup, email confirmation, login, logout, session persistence and profile operations against live Supabase.
- Verify RLS using separate learner and staff identities through actual APIs.
- Create and verify a Vercel free-tier deployment; GitHub integration authorization/repository access remains a user-controlled prerequisite.
- Configure production environment variables without exposing secrets and test deployed desktop/mobile behavior.

## Phase 1 status

- Implemented and merged: landing page, responsive auth shell, signup/login/logout, email confirmation callback, session refresh, protected dashboard, onboarding, four pathway selection, profile editing and account navigation.
- CI passed on the merged PR.
- Remaining real-world verification is grouped with Phase 0: live Supabase auth/profile tests, Vercel deployment and real-device responsive checks.
- Nori's current representation is a visual placeholder, not approved final mascot artwork.

## Phase 2 progress

- Implemented on `phase-2/learning-engine-foundation`: database-driven worlds and regions map, region detail route, dashboard learning-map entry point and responsive map styling.
- Migration 004 publishes the Foundations Realm world and four region catalogue records only. It does not publish unfinished lessons, levels or quests.
- Next: define lesson/quest content contracts and a safe question player with server-side answer evaluation; connect published levels to learner navigation after content review.
- Do not seed fake questions or label unreviewed clinical material as published.

## Known risks and limitations

- The uploaded master blueprint identifies itself as a consolidated reconstruction; reconcile against a more detailed original if one is supplied later.
- Temporary PostgreSQL CI does not prove live Supabase behavior.
- Clinical content has not yet been authored, clinically reviewed or published.
- XP/reward and progression services are not implemented; never award client-controlled XP.
- PWA installation/offline sync is not implemented.
- No Vercel deployment is verified.

## Budget

**Approved:** $0 / ₦0.  
**Actual spend:** $0 / ₦0.  
No paid services, upgrades, APIs, domains or packaging have been enabled.

## Last verified commits

- Main: `32126cf157c629f79c7fede613b594a8c25995b6` — Phase 1 onboarding/profile merged.
- Phase 2 branch: pending CI verification.

## Next single action

Run and pass CI for the Phase 2 learning-map branch before adding level catalogue and quest-player functionality.
