# Project Status

**Last updated:** 2026-12-09  
**Current phase:** Phase 4 — Clinical content and governance. Clinical governance, staff workbench, gamification, mastery, spaced reviews and the first Foundations Realm draft package are implemented.  
**Status:** PRs #8–#28 are merged. PR #27 hardens profile updates by requiring a returned updated row before success; PR #28 records the Vercel GitHub integration blocker. PR #28 CI run #109 passed both jobs. Main-branch CI run #110 on merge commit 92a365ed8fd382d98707a81327358efb480cb880 was in progress at last check. The latest repository main commit `00972739fccc001bcafe9c7cb1985de03848a4af` passed GitHub Actions CI run `48176154790` (run #104): TypeScript, lint, production build, dependency audit, ordered PostgreSQL migrations, RLS/database assertions, staff-role tests and public content-draft validation. On 2026-12-08, all 15 migrations (001–015) were successfully applied to the live NurseQuest Supabase project `siuwpuftfvvsiwsyqzaf`; a subsequent `supabase migration list --remote` showed every version recorded locally and remotely. Live API/RLS and authentication verification remain pending. One seven-question Purpose of Patient Assessment package exists as an unreviewed draft, with no public answer keys; it is not clinically reviewed or published.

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

- Live Supabase migrations 001–015 have been applied and confirmed in remote migration history for project `siuwpuftfvvsiwsyqzaf`. The complete migration plan passed CLI dry-run first. Live API/RLS behavior and authentication flows still require verification.
- User completed a real local-browser signup/login flow, opened the dashboard and learning map, saved profile changes, saw the success confirmation, refreshed the profile, and confirmed the changed display name remained visible on both profile and dashboard. This verifies the tested learner-facing profile flow against the configured Supabase project; cross-user RLS isolation and broader Auth lifecycle checks remain outstanding.
- Profile-update hardening is merged in PR #27: the action requires the updated learner row to be returned before redirecting with `saved=1`. The user's successful local-browser profile save/persistence test remains valid; cross-user isolation is still unverified.
- Verify RLS using separate learner and staff identities through actual APIs.
- Create and verify a Vercel free-tier deployment. The Vercel Hobby team is available, but project creation for `yahaya-ma/nursequest` was blocked because the Vercel GitHub integration is not installed/authorized for this repository. Do not reconnect or alter the existing MedSurg Mentor project. Owner must install/authorize the Vercel GitHub App for the NurseQuest repository, then retry a separate `nursequest` project.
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
- No live staff roles have been granted. The first administrator must still be bootstrapped by the project owner in the live Supabase SQL Editor after creating and confirming the intended owner account. No clinical reviewer, publisher or assessor roles should be assigned until qualifications and responsibilities are verified.
- Mastery and spaced-repetition review are implemented; broader retention QA remains.
- Procedural assessments remain separate from gamification and require verified assessor permissions.
- PWA installation/offline sync is not implemented.
- No Vercel deployment is verified.

## Budget

**Approved:** $0 / ₦0.  
**Actual spend:** $0 / ₦0.  
No paid services, upgrades, APIs, domains or packaging have been enabled.

## Last verified commit

`70a9226af164076cf7567bb75b187a7fa74c83e0` — PR #27 merge commit; main CI run `48184398965` passed both jobs. PR #28 was subsequently merged as `92a365ed8fd382d98707a81327358efb480cb880`; PR CI run #109 passed and main CI run #110 was in progress at last check. Live Supabase migration versions 001–015 were subsequently applied and confirmed remotely on 2026-12-08. The migration operation itself is evidenced by the user's CLI output; live API/RLS checks are not yet verified.

## Next single action

Complete live Auth lifecycle and cross-user RLS isolation checks through separate learner identities and actual APIs. Then verify that the Vercel GitHub integration is authorized for `yahaya-ma/nursequest` before creating the separate Hobby project. Record that no pre-migration backup/export evidence was captured and check available free-tier recovery/export options. Only after those checks, create and confirm the intended owner account, then perform the owner-controlled first-administrator bootstrap. Assign clinical roles only to verified qualified people. This is a genuine owner/clinical-governance gate: CI cannot create production roles or perform clinical approval. Afterward, enter private answer keys through the staff workbench, submit the draft for independent review, resolve reviewer feedback and publish only after required human approvals.
