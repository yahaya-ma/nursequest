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
