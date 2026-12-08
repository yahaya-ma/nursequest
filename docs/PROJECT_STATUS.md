# Project Status

**Last updated:** 2026-12-08  
**Current phase:** Phase 4 — Clinical content and governance. Clinical governance, staff workbench, gamification, mastery, spaced reviews and the first Foundations Realm draft package are implemented.  
**Status:** PRs #8–#25 are merged. Runbook PR #25 merged as `280299c7e0b25d85c39ce17941cd393d97fd9361`; its PR CI run `48175594134` passed. The latest application main-branch CI recorded before the runbook-only merge was `48168820650`: TypeScript, lint, production build, dependency audit, ordered PostgreSQL migrations, RLS, question submission/evaluator, session lifecycle, gamification, mastery/review, clinical governance, staff roles and public content-draft validation. One seven-question Purpose of Patient Assessment package exists as an unreviewed draft. It has no public answer keys and is not clinically reviewed or published.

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

- Live Supabase migrations have not been applied. The reconciled runbook now covers all migrations 001–015 and uses `supabase migration list --remote` plus `supabase db push --dry-run --remote` before any actual push.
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
- PR #16 merged authenticated session creation/resumption, session-bound submissions, attempt-based quest completion, idempotent quest XP, level completion and next-level unlocking. Main-branch CI passed.
- No clinical lessons, quests or questions are published. Do not create or imply approved clinical teaching content.

## Phase 3 status

- Merged: progress dashboard, achievement catalogue, daily mission catalogue, idempotent mission assignment and validated question submission with server-side XP.
- PR #16 merged server-validated quest/level progression and a 10 XP quest-completion bonus, protected by idempotency.
- PR #17 merged server-side coin rewards for quest completion and supported daily missions, achievement awards from persisted learning events, suppression of the unsupported review mission, and earned/locked achievement plus mission progress UI. Main CI passed.
- PR #18 merged first-attempt/diversity-gated topic mastery and first-attempt review scheduling. Main CI passed.
- PR #19 merged isolated authenticated review sessions, a due-review queue/player, review-only completion, XP protection against repeat-review farming, interval rescheduling and the daily review mission. CI passed.
- Remaining: broader retention QA, streak/timezone edge-case tests, live Supabase validation and content/topic mapping.
- Format-specific evaluators are implemented for six formats. Multiple-select is order-insensitive with duplicates rejected; matching uses exact key/value mappings; ordering preserves sequence; calculation requires identical explicit units and supports a bounded private absolute tolerance. Partial credit and unit conversion are not implemented. Clinical-case and image-identification are disabled.

## Known risks and limitations

- The uploaded master blueprint identifies itself as a consolidated reconstruction; reconcile against a more detailed original if supplied later.
- Temporary PostgreSQL CI does not prove live Supabase behavior.
- PR #23 adds one seven-question learner-visible draft package for Purpose of Patient Assessment and a structural validator. It is not clinically reviewed or published. PR #20 establishes the database governance workflow; PR #21 adds the staff workbench. Qualified independent Nigerian clinical reviewers are still required.
- The first administrator role must be bootstrapped by the project owner in the live Supabase SQL Editor after signup. No live roles or migrations have been applied.
- Mastery and spaced-repetition review are implemented; broader retention QA remains.
- Procedural assessments remain separate from gamification and require verified assessor permissions.
- PWA installation/offline sync is not implemented.
- No Vercel deployment is verified.

## Budget

**Approved:** $0 / ₦0.  
**Actual spend:** $0 / ₦0.  
No paid services, upgrades, APIs, domains or packaging have been enabled.

## Last verified commit

`280299c7e0b25d85c39ce17941cd393d97fd9361` — PR #25 documentation-only merge; PR CI run `48175594134` passed. Application code is unchanged from main commit `2333c44b8503de557a4ca79a13c409a8c099c902`, whose main-branch CI run `48168820650` passed.

## Next single action

Run the owner-controlled live Supabase preflight: verify the project reference, inspect remote migration history, and review the dry-run output for all pending migrations. Do not apply migrations until the project target and complete 001–015 plan are confirmed. After successful migration and API/RLS verification, complete the owner-controlled first-administrator bootstrap and assign only appropriately qualified independent clinical reviewers. This is a genuine owner/clinical-governance gate: CI cannot create production roles or perform clinical approval. After that, enter private answer keys through the staff workbench, submit the draft for review, resolve reviewer feedback and publish only after the required human approvals.
