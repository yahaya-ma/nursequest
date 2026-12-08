# Decisions Log

## 2026-12-08 — Separate codebase
**Decision:** NurseQuest will use an independent repository and application configuration, separate from MedSurg Mentor.  
**Reason:** Explicit product requirement and data/code isolation.

## 2026-12-08 — No paid services
**Decision:** Maintain a $0 / ₦0 budget.  
**Reason:** Explicit approved budget. Free tiers only; no paid upgrades or usage without explicit approval.

## 2026-12-08 — Master Blueprint import gate (superseded)
**Original decision:** Do not reconstruct or silently replace the canonical Master Product Blueprint while the exact source file is unavailable.  
**Status:** Superseded on 2026-12-08 by the import decision below. Retained for decision history; it is no longer an active blocker.

## 2026-12-08 — Imported updated Master Product Blueprint
**Decision:** Use `docs/MASTER_BLUEPRINT.md` as the working product source of truth, imported from the owner's uploaded `NurseQuest_Master_Product_Blueprint_Updated.docx`.  
**Qualification:** The source document itself says it is a consolidated reconstruction of prior approved decisions and should be reconciled against any more detailed original source later supplied. Preserve this caveat; do not describe it as an independently verified original.  
**Reason:** Owner explicitly supplied this file as the approved baseline for implementation.

## 2026-12-08 — Supabase client configuration
**Decision:** Use `@supabase/ssr` for browser and server Supabase clients in the Next.js application, with `@supabase/supabase-js` as the underlying client library.

**Environment variables:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

**Security requirements:**
- Keep actual local environment values in `.env.local`, which must remain excluded from Git.
- Keep `.env.example` limited to placeholders.
- Never expose a Supabase secret/service-role key through a `NEXT_PUBLIC_` variable.

**Reason:** Support secure server/browser integration and session handling without introducing a paid dependency.

## 2026-12-08 — Supabase schema implementation gate
**Decision:** Do not apply application migrations until the database structure, access model, RLS policies and migration SQL have been reviewed.  
**Clarification:** Schema design documents and unapplied migration drafts may be prepared in a separate branch. No database objects may be created until the implementation gate is cleared.  
**Reason:** NurseQuest contains user progress, reward records and clinically governed educational content. These require deliberate ownership, authorization and audit controls.

## 2026-12-08 — Database design principles
**Decision:** Separate learner-editable profile data from protected authorization roles; separate learner-readable question content from private answer keys; preserve immutable reviewed/published clinical content versions; use append-only reward events and server-validated progression; keep formal procedural assessments distinct from game progress.  
**Status:** Design baseline documented in `DATABASE_SCHEMA.md`; SQL generation and application remain gated on review.  
**Reason:** Minimize privilege escalation, answer leakage, reward manipulation and loss of clinical review history.


## 2026-12-08 — Quest completion criteria and progression rewards

**Decision:** A quest completes when the learner has submitted at least one attempt for every required question's latest published version within their authenticated quest session. An incorrect response still counts as an attempt; correctness is learning feedback, not a progression gate. A completed quest awards 10 XP once, and a level completes only after all published quests in that level are complete. The next published level in the same region is then unlocked.

**Security:** Every question attempt must belong to an authenticated learner-owned in-progress session. The database enforces session ownership, quest association, valid status and idempotent completion rewards. Completed quests cannot be replayed for repeat completion XP.

**Reason:** Progression should reward engagement with the required learning material without confusing game correctness with clinical competence. Server-side enforcement prevents client-controlled completion and reward manipulation.

**Status:** Implemented in migration 010 and learner player PR #16; temporary PostgreSQL CI passed. Not yet applied to live Supabase.


## 2026-12-08 — Server-side gamification reward rules

**Decision:** The trusted reward ledger is the only source of XP and coin balances. A completed quest earns 5 coins once per quest. Completing the daily quest mission earns 5 coins; completing the three-distinct-question recall mission earns 3 coins. Each achievement awards 25 coins once. These rewards are appended by a database trigger reacting to server-created XP events; no client may submit a reward amount or achievement claim.

**Mission availability:** The due spaced-repetition review mission remains inactive until the review scheduler and due-review completion workflow are implemented and tested. It must not be presented as an actionable mission before then.

**Achievement evidence:** First Quest requires one published quest completion; Curious Learner requires five distinct published quests; Steady Progress requires submitted learning on three distinct local calendar days; Foundations Explorer requires completed quests across all four published Foundations Realm regions; Safety First requires every published quest in Medication Safety Fundamentals to be complete.

**Reason:** Rewards must reflect persisted learning activity and be idempotent. A mission should never claim completion for a workflow the product cannot yet validate. Game rewards do not establish clinical competence.

**Status:** Implemented in migration 011 and PR #17; awaiting CI verification. No live Supabase migration applied.
