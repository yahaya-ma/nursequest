# Learner Experience Audit — 2026-12-14

## Product direction
NurseQuest should feel like a gamified nursing learning academy, not a conventional website with lessons and quizzes. The curriculum remains the learning substance; the interface should make the next action obvious and reward consistent learning without implying clinical competence.

## Implemented in PR #99
- Shared role-aware navigation across dashboard, learning worlds, region, level, quest, revision practice, progress and profile. The staff content workbench is shown only to users with an authorized staff role.
- Learner spaced repetition is labelled **Revision practice** and remains separate from professional content review and publication.
- Dashboard provides a data-backed next-learning action, Nori companion illustration, persisted XP/coins/streak, due-revision count, published-level completion, daily missions and Foundations shortcuts.
- Continue action resumes the latest in-progress quest; otherwise it selects an incomplete quest in the next eligible published level, based on persisted learner progression.
- Learning-world cards show completed-level counts; region/level screens show completed, in-progress, available and locked states based on user progress and the existing server-side unlock rule.
- Quest cards display real completion state; quest player displays question progress without changing server-side evaluation.
- Progress page surfaces XP/coins/streaks, due revisions, daily missions, mastery evidence, achievements and recent validated reward-ledger events.
- Generic placeholder-style description fallbacks are replaced with neutral, accurate learner guidance. Authored clinical content remains unchanged.
- Visual treatment supports responsive desktop/mobile layouts, focus visibility and reduced-motion preferences.

## Guardrails preserved
- XP, coins, streaks and quiz results are learning rewards/records, never proof of clinical competence.
- Level unlocking and quest completion remain server-governed.
- Answer keys remain server-side; no answer keys are passed to learner pages.
- Revision practice retains existing spaced-repetition session and interval-scheduling actions.
- No clinical content, evaluator, reviewer decision, publication state, database schema, Supabase policy or production learner record was changed.
- No paid dependencies, APIs or services added.

## Verification
- Exact-head CI run #740 passed TypeScript, lint, clinical-content/PWA/case/image validators, production build, dependency audit, migration tests, RLS/grant assertions and question-submission/reward regression tests.
- Vercel preview deployment `dpl_89mQTczJLyuov8MFmBWdHxNAmw8J` is READY for commit `7a3f05e443bd581173dc0bcd4ed7414964e2115a`.
- Automated browser visual inspection is redirected to Vercel sign-in by Deployment Protection. Authenticated desktop/mobile review is not yet verified.
- PR #99 remains draft/open; no production merge or promotion occurred.

## Remaining work
1. Owner reviews the preview on desktop and mobile: dashboard, learning map, region/level progression, quest player, revision practice, progress and staff workbench.
2. Run authenticated learner E2E: start/resume quest, submit supported formats, inspect feedback/explanation, verify reward records and revision scheduling.
3. Verify role-specific navigation for learner versus staff accounts.
4. Continue deeper learning-history recommendations only where backed by persisted data.
5. Replace the CSS Nori illustration with a separately approved original mascot artwork asset when available.



## Follow-up corrections — 2026-12-14
- Mobile navigation now switches to a compact two-column layout rather than relying on a horizontally overflowing row. The staff workspace remains role-gated and is visually separated from learner destinations.
- Dashboard missions are limited to the learner's current local date and de-duplicated by mission definition; prior-day assignments no longer appear as today's missions.
- Foundations region cards display persisted published-level completion counts and visual progress bars.
- Still required before acceptance: inspect widths at 320px, 360px, 390px and tablet/desktop; verify staff/learner role navigation; run real authenticated quest start/resume/submission/reward/revision tests; verify revision practice, progress and PWA installation/offline behaviour.
