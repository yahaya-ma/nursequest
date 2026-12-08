# NurseQuest

**The Nursing Skills Academy**  
*Every challenge makes you a better nurse.*

NurseQuest is a mobile-first nursing education platform. This repository is intentionally separate from MedSurg Mentor.

## Current state

Phase 0 initialization is in progress. The repository is hosted on GitHub, the approved updated blueprint has been imported into `docs/MASTER_BLUEPRINT.md`, and the local starter application has passed dependency, typecheck, lint and production-build verification.

The application is still a minimal scaffold. Learning, authentication, rewards, database persistence, and PWA installation are not yet implemented.

## Stack

- Next.js 15 / React 19 / TypeScript
- Tailwind CSS
- Supabase Auth and PostgreSQL (free-tier project provisioned; schema migrations are drafted but not applied)
- GitHub for source control
- Vercel free tier for hosting, subject to free-tier limits

## Local setup

1. Install Node.js 22 LTS or a compatible supported release.
2. Run `npm ci` to install the exact dependency tree recorded in `package-lock.json`.
3. Copy `.env.example` to `.env.local` when a Supabase project has been provisioned.
4. Run `npm run dev`.
5. Before treating a change as verified, run `npm run typecheck`, `npm run lint`, `npm run build` and `npm audit`.

## Security and budget

No paid services are required or approved. The approved budget is $0 / ₦0. Never commit `.env.local`, service-role keys, passwords, or other secrets. Review dependency audit results before accepting dependency changes.

## Project documentation

See `docs/` for the product source of truth, requirements, roadmap, architecture, schema plan, content standards, testing checklist, changelog, status and decisions.

`docs/MASTER_BLUEPRINT.md` was imported from the owner's uploaded `NurseQuest_Master_Product_Blueprint_Updated.docx`. The source document describes itself as a consolidated reconstruction of prior approved decisions; reconcile it against any more detailed original if one is later supplied.
