# Development Roadmap

| Phase | Scope | Exit evidence |
|---|---|---|
| 0 — Initialization | Separate repository, docs, Next.js setup, Tailwind, Supabase configuration, environment, initial deployment | Repository isolated; docs present; migrations pass temporary PostgreSQL CI; free-tier deployment READY; live Supabase Auth/RLS verification outstanding |
| 1 — Foundation | Design system, branding, Nori, responsive layout, navigation, authentication, onboarding, profiles, dashboard | Responsive flows and production Auth/onboarding/profile persistence tested (local profile flow verified; production flow outstanding) |
| 2 — Learning Engine | Worlds, regions, levels, learning map, lesson player, seven scored question formats, feedback, explanations, persistence; clinical-case and image-identification extensions | Seven scored formats implemented; structured non-scored case briefs supported with separately scored decision questions; adaptive case evaluator remains disabled; image-identification support merged and CI-verified; boss battle challenge mode is implemented and CI-verified; licensed clinical image content and review remain outstanding |
| 3 — Gamification | XP, coins, achievements, unlocking, missions, streaks, mastery | Server-validated rewards and progression tests pass |
| 4 — Content | Foundations Realm lessons, questions, cases, visuals, references, clinical review and publishing workflow | Content reviewed and publication controls tested |
| 5 — Progress | Performance dashboard, topic mastery, spaced repetition, weakness identification, recommendations | Progress calculations and retention behaviour tested |
| 6 — PWA | Installable manifest, icons, service-worker shell, selected offline lesson text, progress synchronization | Installable shell and CI source validation merged; selected lesson text can be saved locally in the offline library (PR #40 merged); real Android/offline tests pending; offline question/answer flow and progress sync not implemented |
| 7 — QA | Functional, security, clinical, responsive, production-build and Android testing | Release checklist signed off; critical defects closed |
| 8 — Launch | Personal test, 20–30-person pilot, improvements, expanded pilot, public launch | Pilot findings reviewed and launch decision recorded |
