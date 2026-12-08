# Project Status

**Last updated:** 2026-12-08  
**Current phase:** Phase 2 — Learning Engine (authenticated sessions and quest completion implemented in PR #16); Phase 3 submission/evaluator foundation is merged.  
**Status:** PRs #8–#15 are merged. PR #16 is open; its latest tested commit `5ba9c32aa4e20479f75dd7e09a1e9a5007ad86e7` passed TypeScript, lint, production build, dependency audit, ordered PostgreSQL migrations, RLS, question evaluator and session lifecycle tests. No clinical lessons or questions have been authored or published.

## Completed and verified

- Separate NurseQuest repository: `yahaya-ma/nursequest`, independent of MedSurg Mentor.
- Product and engineering documentation maintained under `docs/`.
- Supabase free-tier project provisioned; credentials remain in ignored local configuration.
- Supabase browser/server clients use the publishable key and session cookies; no service-role key in browser.
- Public landing page, signup, login, logout, email confirmation callback, session refresh and protected dashboard.
- Learner onboarding for all four pathways, profile editing and responsive account navigation.
- Phase 1 merged in PR #8.
- Phase 2 map foundation merged in PR #9: database-driven worlds/regions map, region detail route, twelve draft level outlines and published-level route.
- Foundations Realm map shell and four regions are published in catalogue; twelve curriculum level outlines remain draft.
- Phase 3 progress foundation merged in PR #10: progress dashboard, five achievement definitions, three daily mission definitions, timezone-aware idempotent mission assignment and read-only reward summary.
- Phase 3 validated question submission merged in PR #11. The database function checks publication state, reads private answer keys server-side, stores attempts, prevents duplicate submissions/rewards, awards server-calculated XP, updates streaks and tracks the distinct-question recall mission.
- Main commit `bc56326fc41e099bfbd201045e816f69cf4562eb` passed CI: TypeScript, lint, production build, dependency audit and temporary PostgreSQL migration/RLS/submission tests.
- Initial learner player merged in PR #12: published quest route, learner-safe content retrieval, lesson text sections, single-answer MCQ/true-false interaction and authenticated server submission.
- Question evaluators merged in PR #13: multiple-select set comparison, matching maps, ordering sequences and numeric calculations with explicit same-unit bounded tolerance; clinical-case and image-identification remain disabled.
- Expanded learner player merged in PR #14: multiple-select, matching, ordering and calculation interactions; bounded structured JSON responses; learner-safe content field allowlist; server-only correctness and XP. PR CI passed all checks.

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
- Learner player supports published lesson text, MCQ, true/false, multiple-select, matching, ordering and calculation submissions through the server evaluator.
- Clinical-case and image-identification remain disabled pending dedicated interaction/evaluator design and tests.
- PR #16 implements authenticated session creation/resumption, session-bound submissions, attempt-based quest completion, idempotent quest XP, level completion and next-level unlocking. It remains unmerged pending documentation updates and final CI.
- No clinical lessons, quests or questions are published. Do not create or imply approved clinical teaching content.

## Phase 3 status

- Merged: progress dashboard, achievement catalogue, daily mission catalogue, idempotent mission assignment and validated question submission with server-side XP.
- PR #16 implements server-validated quest/level progression and a 10 XP quest-completion bonus, protected by idempotency. Coins, full mission/achievement rules, mastery and spaced repetition remain outstanding.
- Remaining: complete quest/level progression, coins, all mission and achievement rules, mastery, spaced repetition and thorough timezone/idempotency edge-case tests.
- Format-specific evaluators are implemented for six formats. Multiple-select is order-insensitive with duplicates rejected; matching uses exact key/value mappings; ordering preserves sequence; calculation requires identical explicit units and supports a bounded private absolute tolerance. Partial credit and unit conversion are not implemented. Clinical-case and image-identification are disabled.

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

## Last verified commit

`c9da341a6ca7943e2540b28611d41d4d0e487dd5` — PR #15 merge; main-branch CI passed. PR #16 test commit `5ba9c32aa4e20479f75dd7e09a1e9a5007ad86e7` passed all current CI jobs.

## Next single action

Merge PR #16 after the documentation update passes CI, then implement remaining Phase 3 gamification rules (coins, missions, achievements, mastery and spaced repetition).
