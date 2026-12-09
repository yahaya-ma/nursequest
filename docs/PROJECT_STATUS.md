# Project Status

**Last updated:** 2026-12-09  
**Current phase:** Phase 4 — Clinical content and governance. Clinical governance, staff workbench, gamification, mastery, spaced reviews, three Foundations Realm draft packages and the installable PWA shell are implemented.  
**Status:** PRs #8–#43 are merged. PR #30 records the separate Vercel production deployment; PR #31 adds learner-facing clinical issue reporting. Main-branch CI run #116 (`48275200024`) passed on commit `0f6064b592964109d9474d60aa503eb974ee6720`. The separate Vercel Hobby project `nursequest` is linked to `yahaya-ma/nursequest`; its production build is `READY` at `nursequest-yahaya-ma.vercel.app`. Vercel still has zero environment variables, so production Supabase-backed runtime functionality is not configured. Migrations 001–015 are applied to live Supabase project `siuwpuftfvvsiwsyqzaf`; new migrations 016–017 are merged but not yet applied to live Supabase. Live API/RLS isolation and production Auth verification remain pending. Three draft packages now exist: seven questions for Purpose of Patient Assessment, eight for Principles of Infection Prevention and twelve for Hand Hygiene and PPE. All remain unreviewed and unpublished.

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
- Question evaluators merged in PR #13: multiple-select set comparison, matching maps, ordering sequences and numeric calculations with explicit same-unit bounded tolerance; adaptive clinical-case scoring and image-identification remain disabled.
- Expanded learner player merged in PR #14: multiple-select, matching, ordering and calculation interactions; bounded structured JSON responses; learner-safe content field allowlist; server-only correctness and XP. PR CI passed all checks.

## Phase 0 outstanding — not formally closed

- Live Supabase migrations 001–015 have been applied and confirmed in remote migration history for project `siuwpuftfvvsiwsyqzaf`. The complete migration plan passed CLI dry-run first. Live API/RLS behavior and authentication flows still require verification.
- User completed a real local-browser signup/login flow, opened the dashboard and learning map, saved profile changes, saw the success confirmation, refreshed the profile, and confirmed the changed display name remained visible on both profile and dashboard. This verifies the tested learner-facing profile flow against the configured Supabase project; cross-user RLS isolation and broader Auth lifecycle checks remain outstanding.
- Profile-update hardening is merged in PR #27: the action requires the updated learner row to be returned before redirecting with `saved=1`. The user's successful local-browser profile save/persistence test remains valid; cross-user isolation is still unverified.
- Verify RLS using separate learner and staff identities through actual APIs.
- A separate Vercel Hobby project is created and linked to `yahaya-ma/nursequest`. The first production deployment is `READY`, built from main commit `06c2ef3b83605b64b0d4237dbd1a9412479d4131`; aliases include `nursequest-yahaya-ma.vercel.app` and `nursequest-git-main-yahaya-ma.vercel.app`.
- Vercel project inspection most recently found zero environment variables. Owner must add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from Supabase project settings; optionally set `NEXT_PUBLIC_SITE_URL` to `https://nursequest-yahaya-ma.vercel.app`. Never add service-role keys to client-exposed variables. Then redeploy and test deployed Auth/database flows.
- Vercel project reports SSO deployment protection enabled for all deployments except custom domains; inspect access behavior before sharing the preview/production URL publicly. Do not purchase a custom domain or upgrade.

## Clinical draft validation

- Strengthened the draft validator to reject missing/duplicate item IDs, empty labels, malformed matching/ordering structures and incomplete calculation unit metadata. Main CI runs #129–#132 passed after the expanded Hand Hygiene package and documentation updates; structural checks do not constitute clinical review.

## Foundations Realm draft content

- Added a Principles of Infection Prevention package: one lesson and eight questions on the chain of infection and standard/transmission-based precautions, grounded in the Nigerian NCDC/Federal Ministry of Health IPC Manual (2021) and WHO Standard Precautions aide-memoire (2022).
- Added a Hand Hygiene and PPE package: one lesson and twelve questions, grounded in the Nigerian IPC Manual (2021) and WHO references (2021, 2022).
- All three packages are draft only, contain no public answer keys/scoring rules, and are not clinically reviewed or published. Advanced PPE selection and transmission-based precautions remain outstanding. The PWA installable shell merged in PR #33. PR #33 CI passed TypeScript, lint, production build, dependency audit and disposable PostgreSQL migration/RLS checks. PR #34 added a source-level PWA validator to CI and merged after all checks passed, including manifest/icon existence, service-worker registration, offline disclosure and API/auth route exclusions. Real Android installation/offline verification remains pending.
- The Principles and expanded twelve-question Hand Hygiene packages passed CI. Main CI runs #129–#132 passed for content and documentation.

## Learner clinical-content reporting

- Added a report action and per-content form for clinical accuracy/safety, outdated references, unclear explanations, answer/rationale concerns, technical issues and other.
- Reporter identity is derived server-side from the authenticated session; content version, category and description are validated before insert. The existing RLS policy limits report insertion to the reporter's own user ID and submitted state.
- Patient-identifying information is explicitly prohibited in the report text. Automated CI and real live submission verification remain pending.

## Phase 1 status

- Implemented and merged: landing page, signup/login/logout, email confirmation callback, session refresh, protected dashboard, pathway onboarding, profile editing and account navigation.
- Real Supabase and production deployment verification remain outstanding.
- Nori's current representation is a visual placeholder, not final mascot artwork.

## Phase 2 status

- Implemented and merged: database-driven worlds/regions map, region route, dashboard entry point, responsive map styling, twelve draft level outlines and published-level route.
- Learner player supports published lesson text, MCQ, true/false, multiple-select, matching, ordering and calculation submissions through the server evaluator.
- Structured non-scored clinical case briefs are now supported. Case decision points use separate required questions with existing evaluators; branching/adaptive clinical-case scoring and image-identification remain disabled.
- PR #16 merged authenticated session creation/resumption, session-bound submissions, attempt-based quest completion, idempotent quest XP, level completion and next-level unlocking. Main-branch CI passed.
- No clinical lessons, quests or questions are published. Do not create or imply approved clinical teaching content.

## Phase 3 status

- Merged: progress dashboard, achievement catalogue, daily mission catalogue, idempotent mission assignment and validated question submission with server-side XP.
- PR #16 merged server-validated quest/level progression and a 10 XP quest-completion bonus, protected by idempotency.
- PR #17 merged server-side coin rewards for quest completion and supported daily missions, achievement awards from persisted learning events, suppression of the unsupported review mission, and earned/locked achievement plus mission progress UI. Main CI passed.
- PR #18 merged first-attempt/diversity-gated topic mastery and first-attempt review scheduling. Main CI passed.
- PR #19 merged isolated authenticated review sessions, a due-review queue/player, review-only completion, XP protection against repeat-review farming, interval rescheduling and the daily review mission. CI passed.
- Remaining: broader retention QA, streak/timezone edge-case tests, live Supabase validation and content/topic mapping.
- Format-specific evaluators are implemented for seven scored formats. Multiple-select is order-insensitive with duplicates rejected; matching uses exact key/value mappings; ordering preserves sequence; calculation requires identical explicit units and supports a bounded private absolute tolerance. Partial credit and unit conversion are not implemented. Structured clinical case briefs are rendered as non-scored items; adaptive clinical-case question scoring remains disabled. Image-identification question support is implemented and merged in PR #38; no image content is approved or published. Boss battle challenge mode is implemented and merged in PR #43; no boss battle clinical content is approved or published.

## Known risks and limitations

- The uploaded master blueprint identifies itself as a consolidated reconstruction; reconcile against a more detailed original if supplied later.
- Temporary PostgreSQL CI does not prove live Supabase behavior.
- PR #23 adds one seven-question learner-visible draft package for Purpose of Patient Assessment and a structural validator. It is not clinically reviewed or published. PR #20 establishes the database governance workflow; PR #21 adds the staff workbench. Qualified independent Nigerian clinical reviewers are still required.
- No live staff roles have been granted. The first administrator must still be bootstrapped by the project owner in the live Supabase SQL Editor after creating and confirming the intended owner account. No clinical reviewer, publisher or assessor roles should be assigned until qualifications and responsibilities are verified.
- Mastery and spaced-repetition review are implemented; broader retention QA remains.
- Procedural assessments remain separate from gamification and require verified assessor permissions.
- PWA manifest, branded icons, service-worker registration, static asset caching and an offline fallback page merged in PR #33. PR #34 added automated PWA source validation to CI; all PR checks passed. Selected published lesson text can be saved locally in IndexedDB and read in the offline lesson library (PR #40 merged; CI run #153 passed). Offline question access, answer submission and progress synchronization remain unimplemented. Real Android installation and airplane-mode testing remain outstanding.
- First Vercel production build is verified `READY`; production Supabase environment variables and runtime behavior are not yet verified.

## Budget

**Approved:** $0 / ₦0.  
**Actual spend:** $0 / ₦0.  
No paid services, upgrades, APIs, domains or packaging have been enabled.

## Last verified commit

Main CI runs #129–#132 passed for the expanded Hand Hygiene draft and documentation. PR #35 merged as commit `41a179ef8adbc0a431e42b73d8b58525a7f85c8e` after CI run #138 passed. PR #36 merged as commit `cf1d2de0c111951a930cd094e88e3808af2bec59` after CI run #140 passed. PR #33 merged as commit `2e204f0fea7846f8ac10d4e4d2a4da768a8a0082`; PR CI passed TypeScript, lint, production build, dependency audit and disposable PostgreSQL migration/RLS checks. PR #34 merged as commit `b3b1b46f9b8089aa92ef7646dacb99f4878181cd`; CI run #136 passed the new PWA validator, TypeScript, lint, production build, dependency audit and disposable PostgreSQL migration/RLS checks. PR #35 merged as commit `41a179ef8adbc0a431e42b73d8b58525a7f85c8e`; its documentation CI passed. PR #36 merged as commit `cf1d2de0c111951a930cd094e88e3808af2bec59`; CI run #140 passed TypeScript, lint, draft validation, PWA validation, clinical-case contract validation, production build, dependency audit and disposable PostgreSQL migration/RLS tests. PR #38 merged as commit `7afe4e5bfe9676f583922ebc97413ef314b1502a`; CI run #149 passed all checks, including the image-identification PostgreSQL evaluator test. PR #40 merged as commit `fcbd7a390d58fa3fd490f9dd0506e59b72d7c287`; CI run #153 passed all checks, including the offline-library PWA source validation. PR #43 merged as commit `c9e726c087f7e283a28110588b61509733d2e6cc`; CI run #158 passed TypeScript, lint, all source validators, production build, dependency audit and disposable PostgreSQL migration/RLS/boss battle tests. Vercel production deployment `dpl_CNwvrgVoiTjt8WLFhVRUN1nDGbvm` is `READY`. Supabase environment variables are not yet configured in Vercel; deployed runtime/Auth checks remain outstanding. Live Supabase migration versions 001–015 are confirmed remotely; migrations 016–017 are not yet applied live. Live API/RLS isolation is not yet verified.

## Next single action

Owner: add the Supabase Project URL and publishable key to Vercel's Production/Preview/Development environments, then redeploy. Next, verify deployed signup/login/profile and submit a test clinical-content report. Complete live cross-user RLS isolation checks with separate learner identities. Record the missing pre-migration backup evidence and inspect free-tier recovery/export options. Owner-controlled administrator bootstrap and independent clinical reviewer onboarding remain gated; do not publish clinical content before qualified review.
