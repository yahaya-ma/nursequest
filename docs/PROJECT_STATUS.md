# Project Status

**Last updated:** 2026-12-08  
**Current phase:** Phase 3 — Learning events and gamification (in progress)  
**Status:** Phases 1 and 2 are merged. The Phase 3 progress dashboard and mission/achievement catalogue are merged in PR #10. A follow-up milestone is implementing server-evaluated question submissions, idempotent XP rewards, timezone-aware streaks and CI coverage. No clinical questions have been authored or published.

## Completed and verified

- Separate NurseQuest repository: `yahaya-ma/nursequest`, independent of MedSurg Mentor.
- Product and engineering documentation maintained under `docs/`.
- Supabase free-tier project provisioned; credentials remain in ignored local configuration.
- Supabase browser/server clients use the publishable key and session cookies; no service-role key in browser.
- Public landing page, signup, login, logout, email confirmation callback, session refresh and protected dashboard.
- Learner onboarding for all four pathways, profile editing and responsive account navigation.
- Phase 1 merged to main in PR #8.
- Phase 2 merged to main in PR #9: database-driven worlds/regions map, region detail route, twelve draft level outlines and published-level route.
- Foundations Realm map shell and four regions are published in catalogue; twelve curriculum level outlines remain draft.
- Phase 3 progress foundation merged to main in PR #10. CI passed TypeScript, lint, production build, dependency audit and temporary PostgreSQL migration/RLS tests.
- Phase 3 includes a progress page, five achievement definitions, three daily mission definitions, timezone-aware idempotent mission assignment and a read-only reward summary.
- Migration 008 and the question content contract are under review on `phase-3/validated-learning-events`. The server function evaluates answers against private answer keys, persists attempts, prevents duplicate rewards using client submission IDs, awards server-calculated XP and updates local-day streaks.
- A PostgreSQL CI fixture tests answer evaluation, retry idempotency, reward amount, streak creation and answer-key access denial. This follow-up branch has not yet passed CI or merged.

## Phase 0 outstanding — not formally closed

- Live Supabase migrations have not been applied.
- Test real signup, email confirmation, login, logout, session persistence and profile operations against live Supabase.
- Verify RLS using separate learner and staff identities through actual APIs.
- Create and verify a Vercel free-tier deployment. GitHub integration authorization/repository access remains a user-controlled prerequisite.
- Configure production environment variables without exposing secrets and test deployed desktop/mobile behavior.

## Phase 1 status

- Implemented and merged: landing page, signup/login/logout, email confirmation callback, session refresh, protected dashboard, pathway onboarding, profile editing and account navigation.
- Real Supabase and production deployment verification remain outstanding.
- Nori's current representation is a visual placeholder, not final mascot artwork.

## Phase 2 status

- Implemented and merged: database-driven worlds/regions map, region route, dashboard entry point, responsive map styling, twelve draft level outlines and published-level route.
- Foundations Realm has four published region shells; twelve levels remain draft until reviewed curriculum content exists.
- No clinical lessons, quests or questions are published.
- No unreviewed clinical content may be presented as approved teaching.

## Phase 3 progress

- Progress dashboard, achievement catalogue, daily mission catalogue and idempotent local-time mission assignment are merged.
- Secure question submission service is in review: answer keys remain server-only; the database function verifies publication state, evaluates responses, stores attempts, awards XP and updates streaks.
- Same submission UUID returns the original result and prevents duplicate attempt/reward creation.
- CI fixture added to test correct answer scoring, XP amount, idempotency, streak creation and answer-key access denial.
- Remaining: run CI, review/fix any failures, merge only after all checks pass; implement mastery, spaced repetition, full mission/achievement rules and quest completion before calling Phase 3 complete.
- Strict JSONB answer comparison is the initial evaluator. Partial credit, numeric tolerance, unit conversion and unordered-set normalization are not enabled. Do not publish questions requiring those rules until implemented and tested.

## Known risks and limitations

- The uploaded master blueprint identifies itself as a consolidated reconstruction; reconcile against a more detailed original if supplied later.
- Temporary PostgreSQL CI does not prove live Supabase behavior.
- Clinical content has not yet been authored, clinically reviewed or published.
- Mastery algorithm and spaced-repetition scheduling need implementation and tests.
- Procedural assessments remain separate from gamification and require verified assessor permissions.
- PWA installation/offline sync is not implemented.
- No Vercel deployment is verified.

## Budget

**Approved:** $0 / ₦0.  
**Actual spend:** $0 / ₦0.  
No paid services, upgrades, APIs, domains or packaging have been enabled.

## Last verified commits

- Phase 1 merge: PR #8.
- Phase 2 merge: PR #9.
- Phase 3 progress foundation: PR #10, merge commit `53a7b7edd8a2eb4742bfa780d0cd1f4ee36acae3`.
- Follow-up branch: `phase-3/validated-learning-events`; CI pending.

## Next single action

Pass CI for the validated question-submission branch, fix any failures, and merge only after the full workflow succeeds.
