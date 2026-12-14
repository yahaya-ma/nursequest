# Learner Experience Audit — 2026-12-14

## Purpose
Refine NurseQuest into a cohesive, mobile-first, gamified nursing learning academy. The learning journey should make the next action obvious, show progress meaningfully, and make lessons and question interactions feel engaging without trivialising clinical education.

## Current learner surfaces inspected on main
- Public landing and authentication: `app/page.tsx`, `app/login/page.tsx`, `app/signup/page.tsx`.
- Dashboard: `app/dashboard/page.tsx`.
- Curriculum navigation: `app/worlds/page.tsx`, `app/regions/[regionSlug]/page.tsx`, `app/regions/[regionSlug]/levels/[levelSlug]/page.tsx`.
- Quest and lesson experience: `app/regions/[regionSlug]/levels/[levelSlug]/quests/[questSlug]/page.tsx`, `app/quests/quest-player.tsx`.
- Progress and account: `app/progress/page.tsx`, `app/profile/page.tsx`, onboarding and offline-library routes.
- Staff workbench and review surfaces are separate operational interfaces and must remain legible and functional.

## Audit findings
1. Learner navigation is repeated across routes and is not yet a unified app shell.
2. Dashboard's featured world and region links do not make the next learning action sufficiently prominent.
3. The worlds/regions/levels journey relies heavily on plain lists and cards; progression and completion context are limited.
4. XP, coins, streaks, missions, mastery and achievements exist, but the progress page reads more like a report than a motivational learning surface.
5. The question engine already supports multiple formats, session restore, server-evaluated submissions, explanations, feedback and quest completion. Presentation improvements must preserve these behaviours.
6. The current visual language has accumulated many route-specific CSS rules. A cohesive responsive layer is needed before deeper structural refactoring.

## First visual milestone
PR #99 adds a CSS-only visual layer across existing learner and staff surfaces:
- refined typography, spacing, surfaces, card hierarchy and color tokens;
- stronger dashboard/world hero panels and learning-map cards;
- clearer question options, selection, feedback and boss-battle treatment;
- consistent button, focus and responsive navigation states;
- mobile-specific spacing and reduced-motion support.

No page logic, Supabase queries, content, answer keys, review decisions, rewards, publication state or schema is changed.

## Verification and limitations
- Exact-head CI run #726 passed both `verify` and `database-migrations` on `0c82995a2fcc99bee69239bd97b3ab6d4e3b4fd0`.
- TypeScript, lint, clinical content/PWA/case/image validators, production build, dependency audit, ordered database migrations, RLS/grant assertions and database governance/submission tests passed.
- Vercel preview deployment `dpl_5bqqb6PZnaZ5wZeaWSuxQAqPxbQe` is READY for the same commit.
- Automated visual inspection was redirected to Vercel sign-in by Deployment Protection; authenticated desktop/mobile visual review remains pending.
- The screenshot of the remote browser viewer is not suitable evidence of the actual preview layout. The owner must inspect the preview in a browser authenticated to Vercel.

## Next UX milestones after preview review
1. Consolidate repeated learner navigation into a shared learner app shell without changing staff navigation or route authorization.
2. Make the dashboard a clear "continue learning" home with current world, next available quest, progress snapshot and restrained Nori guidance.
3. Make the world → region → level → quest path communicate locked, available, in-progress and completed states only when backed by real persisted data.
4. Improve lesson reading rhythm and question interaction states, including clear answer submission, feedback, explanation and retry behaviour.
5. Rework the progress page around learning history, mastery evidence and recommended revision while preserving the non-competence disclaimer.
6. Complete desktop/mobile route-by-route browser tests, including learner and staff-role visibility.

## Guardrails
- Do not invent completion states or progress values.
- Do not turn XP or quiz scores into claims of clinical competence.
- Do not alter clinical wording, answer keys, evaluators, publication gates or reviewer history during visual work.
- Do not merge or reuse draft PR #97 as a shortcut; review its learner changes independently because its reviewer workflow and migration are separate.
- Keep the budget at $0 / ₦0 and do not add paid dependencies.
