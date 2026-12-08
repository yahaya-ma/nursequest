# Architecture

**Status:** Initial target architecture; implementation details require verification during Phase 0 and Phase 1.

- Web application: Next.js App Router, React and TypeScript.
- Styling: Tailwind CSS.
- Backend platform: Supabase Auth, PostgreSQL and Storage.
- Database security: Row Level Security plus server-side authorization and validation.
- Source control: separate NurseQuest Git repository.
- Hosting: Vercel free tier, subject to current free-tier limits.
- Delivery: responsive web first, then PWA capabilities in Phase 6.

## Security boundaries
- Never expose Supabase service-role credentials to the browser.
- Validate XP, coins, streaks, unlocks and mastery on trusted server-side paths.
- Apply least-privilege RLS policies and test cross-user isolation.
- Do not store secrets in Git.
- Treat uploaded content and user-generated data as untrusted input.

## Explicit exclusions
No paid services, AI Nori, multiplayer, global leagues, advanced simulation or institutional dashboard in the MVP.
