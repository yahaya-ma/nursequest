# NurseQuest

**The Nursing Skills Academy**  
*Every challenge makes you a better nurse.*

NurseQuest is a mobile-first nursing education platform. This repository is intentionally separate from MedSurg Mentor.

## Current state

Phase 0 initialization scaffold. The first page is a minimal application shell; it is not the MVP and does not claim that learning, authentication, rewards, database persistence, or PWA installation are implemented.

## Stack

- Next.js 15 / React 19 / TypeScript
- Tailwind CSS
- Supabase (to be configured after account/project access is confirmed)
- GitHub for source control
- Vercel free tier for hosting, subject to free-tier limits

## Local setup

1. Install Node.js 22 LTS or a compatible supported release.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` when a Supabase project has been provisioned.
4. Run `npm run dev`.
5. Run `npm run typecheck` and `npm run build` before treating a change as verified.

No paid services are required or approved. Never commit `.env.local`, service-role keys, passwords, or other secrets.

## Project documentation

See `docs/` for the project source-of-truth handoff, requirements, roadmap, architecture, schema plan, content standards, testing checklist, changelog, status and decisions.

`docs/MASTER_BLUEPRINT.md` is currently a controlled placeholder because the full blueprint attachment was not discoverable in the available Project files. Do not replace it with assumptions; import the approved document before marking source-of-truth verification complete.
