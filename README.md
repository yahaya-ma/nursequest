# NurseQuest

**The Nursing Skills Academy**  
*Every challenge makes you a better nurse.*

NurseQuest is a mobile-first nursing education platform, designed as a guided learning journey through worlds, regions, levels and quests. This repository is intentionally separate from MedSurg Mentor.

## Current status

- Phase 0 application and database foundation is merged to `main`.
- Phase 1 is in progress on the onboarding/profile branch.
- The application includes a public landing page, Supabase sign-up/sign-in, email confirmation callback, protected learner dashboard, learner pathway onboarding and profile settings.
- Three ordered Supabase migrations define identity/catalogue, reviewed clinical content and learning/progression data.
- GitHub Actions verifies TypeScript, lint, production build, dependency audit and applies the migrations to a temporary PostgreSQL test database with seed/RLS assertions.
- **The live Supabase migrations have not yet been applied.** Live signup, email confirmation and RLS behavior still require verification.
- Vercel deployment has not yet been created or verified.

## Approved stack

- Next.js 15 / React 19 / TypeScript
- Tailwind CSS
- Supabase Auth and PostgreSQL
- GitHub
- Vercel free tier
- Progressive Web App (planned)

## Local setup

1. Install Node.js 22 LTS or a compatible supported release.
2. Run `npm ci`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` using the values from your Supabase project. Never commit real credentials.
5. Set `NEXT_PUBLIC_SITE_URL` to the app's canonical URL when it differs from localhost. Vercel deployments fall back to the platform-provided `VERCEL_URL`.
6. Run `npm run dev`.

Before considering a change verified, run:

```bash
npm run typecheck
npm run lint
npm run build
npm audit --audit-level=high
```

Database migrations are in `supabase/migrations/`. Do not apply them to the live Supabase project until the migration runbook, permissions and backup/rollback approach have been reviewed.

## Clinical safety

NurseQuest is an educational tool, not a substitute for clinical supervision, professional judgment or institutional protocols. Clinical content must pass Draft → Clinically Reviewed → Published. AI must not approve or publish clinical content. Game scores are not proof of clinical competence. Avoid patient-identifiable data.

## Budget and security

The approved budget is **$0 / ₦0**. No paid services, subscriptions, custom domains, hosting upgrades or paid packaging may be introduced without explicit approval.

Never commit `.env.local`, service-role keys, passwords or other secrets. Browser operations use the Supabase publishable key and user-scoped RLS. Protected rewards and progression must be validated server-side.

## Project documentation

See `docs/` for the product source of truth, requirements, roadmap, architecture, database schema, content standards, testing checklist, changelog, project status and decisions.

`docs/MASTER_BLUEPRINT.md` was imported from the owner's uploaded `NurseQuest_Master_Product_Blueprint_Updated.docx`. That source describes itself as a consolidated reconstruction of prior approved decisions; reconcile it against any more detailed original if one is later supplied.
