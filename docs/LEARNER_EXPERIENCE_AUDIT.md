# Learner Experience Audit — 2026-12-14

## Product direction
NurseQuest should feel like a gamified nursing learning academy, not a conventional website with lessons and quizzes. The curriculum remains the learning substance; the interface should make the next action obvious and reward consistent learning without implying clinical competence.

## Implemented in PR #99
- Shared role-aware learner navigation across dashboard, learning worlds, region, level, quest, revision practice, progress and profile. Staff content workbench appears only for authorized staff roles.
- Learner-facing spaced repetition is named **Revision practice**. It is separate from the professional content-review and publication workflow.
- Dashboard includes a next-learning action, Nori companion illustration, persisted XP/coins/streak, due revision count, level completion, daily missions and Foundations region shortcuts.
- Continue action resumes the most recent in-progress quest; otherwise it selects an incomplete quest in the next eligible published level, using persisted learner progression.
- Learning map and region/level pages display actual completed, in-progress, available and locked states from user progress records and curriculum unlock rules.
- World cards show persisted level-completion counts; quest cards show status; quest player shows answered-question progress.
- Visual styling supports mobile and desktop, focus visibility and reduced-motion preferences.

## Guardrails preserved
- XP, coins, streaks and quiz results remain learning rewards/records, never evidence of clinical competence.
- Level unlocking and quest completion continue to be server-governed; UI states reflect persisted records and the existing session RPC checks.
- Answer keys remain server-side; no answer keys are passed to learner pages.
- No clinical content, evaluator, reviewer decision, publication status, database schema or production learner record was changed.
- Revision practice retains the existing spaced-repetition session and interval scheduling actions.
- No paid dependency, API or service added.

## Verification
- Exact-head CI run #736 passed TypeScript, lint, clinical content/PWA/case/image validators, production build, dependency audit, database migration tests, RLS/grant checks and question-submission/reward regression checks.
- Vercel preview deployment `dpl_BZnevLaC7mCJ7PXezDizoXSvRwSV` is READY for commit `42ab1e667f46afb3086536e2b38a11b543fb69a7`.
- Automated browser visual inspection was redirected to Vercel sign-in by Deployment Protection. Authenticated desktop/mobile visual inspection is therefore not verified.
- PR #99 remains draft/open; no production merge or promotion occurred.

## Remaining work
1. Owner visually reviews preview on desktop and mobile, including dashboard, region/level progression, quest player, revision practice, progress and staff workbench.
2. Run authenticated learner E2E: resume/start quest, submit supported question formats, inspect feedback/explanation, verify rewards and revision scheduling.
3. Check staff-role visibility and ensure standard learner cannot see the content workbench link.
4. Improve progress recommendations/history after verifying available persisted data; keep mastery evidence distinct from clinical competence.
5. Replace the CSS Nori illustration with a separately approved original mascot asset when artwork is ready.

