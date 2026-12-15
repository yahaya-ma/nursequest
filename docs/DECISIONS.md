## 2026-12-14 — One qualified reviewer for all clinical content
**Decision:** Apply the approved threshold of one qualified clinical reviewer to every content type, including high-risk calculations and Medication Safety content.

**Preservation:** Existing review decisions and reviewer identities are immutable historical evidence. The production migration must preserve all 118 existing decision rows and the single distinct reviewer identity; reconciliation may only move already-approved `in_review` versions to `reviewed`.
**Publication boundary:** Review approval is not publication. Reviewed content and level bundles must still pass the existing publisher/administrator authorization checks, content readiness checks and publication RPCs. Never set publication statuses directly or use SQL identity impersonation as a substitute for authenticated staff actions.
**Verification:** CI must assert that one qualified reviewer is sufficient for high-risk calculations, while retaining author self-review prevention, private answer-key protection and publisher-only publication.
## 2026-12-14 — Boss battles remain separate from canonical level mapping
**Decision:** Each mapped Foundations level has one canonical ordinary learning quest. A `boss_battle` quest is a separate additional quest and must not make the ordinary quest map ambiguous.
**Implementation:** `ensure_foundations_quest_map` counts/selects only quests whose `quest_type <> 'boss_battle'`. The boss importer creates and retries its own boss quest atomically without renaming or reusing the ordinary quest.
**Verification:** Disposable database regression tests cover first import, exact retry, private-answer-key failure rollback, role authorization and preservation of the regular quest. Production content is not imported or published by these tests.
## 2026-12-14 — Synthetic reviewer verification follows one-reviewer policy
**Decision:** Automated reviewer tests must reflect the approved one-qualified-independent-reviewer threshold. A second synthetic reviewer may be used to verify queue exclusion after the first approval, but must not be required to submit a second approval.
**Qualification:** Synthetic reviewer identities prove software behavior only. Human identity, registration, competence, independence and consent remain separate clinical-governance requirements.
**Decision:** Apply one qualified independent clinical reviewer to every content type, including Medication Safety Fundamentals, dosage calculations, high-risk items and clinical cases. This supersedes the earlier 2026-12-08 two-reviewer threshold retained in the historical log below.
**Preservation:** Existing review decisions and reviewer identities are immutable historical evidence. Preserve all historical decisions; do not rewrite or delete reviewer identity records.
**Publication boundary:** Review approval is not publication. Reviewed content and level bundles must still pass readiness checks and explicit publisher/administrator authorization. Never set publication statuses directly or use SQL identity impersonation as a substitute for authenticated staff actions.
**Verification:** CI must assert that one qualified reviewer is sufficient for high-risk calculations while retaining author self-review prevention, private answer-key protection and publisher-only publication.
## 2026-12-14 — Level-scoped atomic clinical review
**Decision:** Present all submitted content in a learning level as one reviewer workspace. Require one assessment/decision per item, but allow the reviewer to submit the complete level with one action. Store item-specific comments and evidence with each decision, and an optional overall level comment with the same decisions. The server validates and records the entire bundle atomically through `record_level_content_review`.
**Reason:** Reduce repetitive administrative work for volunteer/non-profit reviewers while preserving item-level accountability, no-self-review, required independent reviewer counts, and all-or-nothing database integrity. Calculation questions require independent working.
**Qualification:** This workflow does not establish reviewer identity, professional registration, competence or independence. Those remain separate human governance requirements. The migration is tested only in disposable CI Supabase; production application requires explicit owner approval.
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

**Status:** Implemented in migration 011 and PR #17; PR and main CI passed. No live Supabase migration applied.


## 2026-12-08 — Mastery evidence and initial review intervals

**Decision:** Topic mastery uses the first submitted attempt for each distinct content item. Repeated attempts do not increase evidence count or alter the first-attempt result. The initial algorithm is versioned as `first-attempt-diversity-v1`.

**Evidence gate:** The raw first-attempt accuracy is weighted by `min(1, distinct_items / 5) × min(1, formats_represented / 2)`. Five distinct questions and at least two formats are required to reach the full raw score. Only quest-topic mappings contribute to a topic record; unmapped questions do not create misleading mastery data.

**Initial review scheduling:** The first submitted attempt schedules a correct item for review in 3 days and an incorrect item in 1 day. Further attempts on the same content item do not reset or accelerate its schedule. This is an initial scheduler only; no learner-facing review-completion flow or rescheduling is claimed yet.

**Reason:** The system must reward durable, varied evidence rather than repeated exposure to a single question. Review scheduling must not be manipulated by resubmitting the same item.

**Status:** Implemented in migration 012 and PR #18; CI passed. The due-review mission was subsequently enabled by PR #19 after validated review sessions were implemented.


## 2026-12-08 — Validated spaced-review workflow

**Decision:** A review session is a separate learning-session type tied to one learner-owned, due spaced-repetition item. It may submit only the scheduled content item. It cannot complete or replay a quest.

**Review interval:** On a correct review, double the current interval with a minimum of 3 days and a maximum of 60 days. On an incorrect review, reset the interval to 1 day and increment lapse count. The first-attempt schedule remains 3 days for correct and 1 day for incorrect.

**Review rewards:** Review question attempts award no XP. A successfully completed review session awards 5 XP once; completing the daily review mission awards 5 coins once per learner-local day. This prevents repeated attempts from becoming an XP farming route.

**Mission:** Reactivate the due-review daily mission only alongside the validated review completion workflow. It is completed by a server-validated review session, not by merely opening or attempting a question.

**Status:** Implemented in migration 013 and PR #19; awaiting CI. No live Supabase migration applied.


## 2026-12-08 — Clinical content authoring, independent review and publication

**Decision:** Clinical content must move through draft creation, submission for review, independent clinical review, and explicit publisher release. Authors cannot approve their own content. Review decisions are append-only.

**Historical review threshold (superseded 2026-12-14):** Routine content required one independent clinical reviewer. Medication Safety Fundamentals content, calculation questions, and content explicitly classified high/critical risk previously required two distinct clinical reviewers. The current policy is one qualified independent reviewer for every content type; risk classification increases scrutiny and competence requirements, not reviewer count.

**Publication gates:** Every version needs at least one recorded clinical reference. Question versions require a private answer key and a supported evaluator format. Only the latest reviewed version can be published. A publisher/admin must explicitly publish each version, then publish the level bundle; AI cannot approve or publish.

**After requested changes/rejection:** Create a new content version. Do not overwrite review history or reuse a version that already has a review decision.

**Status:** Implemented in migration 014 and PR #20; awaiting CI. No clinical content has been authored or published and no live migration has been applied.


## 2026-12-08 — Staff workbench and administrator bootstrap

**Decision:** Content workflow actions are exposed through a role-aware staff workbench. The database remains the authority for role checks; UI visibility is convenience only.

**Review packet:** Independent reviewers receive learner-visible content, rationale, private answer key, scoring rules and references through a dedicated security-definer RPC. The RPC rejects an author reviewing their own version. Learners and anonymous users cannot access this packet.

**Role management:** Only administrators can list, grant or revoke staff roles. Active user/role pairs are unique. Role changes are serialized, and the final active administrator cannot be revoked.

**Bootstrap:** The first administrator is inserted by the Supabase project owner in the SQL Editor after the account has signed up and confirmed its email. Subsequent role assignments use the administrator workbench. No role is silently granted by migrations.

**Status:** Implemented in migration 015 and PR #21; PR and main CI passed. No live migration or role assignment has occurred.


## 2026-12-08 — Staff workbench delivery

**Decision:** The staff workbench is the supported UI for content-editor, clinical-reviewer, publisher and administrator tasks. UI role visibility is not a security boundary; database functions re-check roles.

**Review workflow usability:** Review packets include source references, clinical rationale, learner-facing content, private answer key and scoring rules. A reviewer who authored a version or already submitted a decision cannot review it again.

**Role bootstrap:** The first administrator is provisioned manually by the Supabase project owner after confirmed signup. Thereafter role assignments are managed through the administrator workbench. Migrations never silently grant production staff roles.

**Status:** PR #21 merged. PR CI passed; main CI pending. Live roles and migrations remain unapplied.


## 2026-12-08 — Public draft content and private answer keys

**Decision:** The public NurseQuest repository may contain learner-visible draft content, rationales and source metadata, but must never contain private answer keys or scoring rules. Those remain in the protected Supabase `question_answer_keys` table and are created through the authenticated workbench.

**First content package:** Purpose of Patient Assessment has seven questions across five supported formats. NICE CG50 is clearly identified as UK adult acute-hospital guidance and is not represented as Nigerian national policy. NMCN Code of Professional Conduct is the primary Nigerian professional reference for consent, autonomy and confidentiality.

**Status:** PR #23 draft package is unreviewed and unpublished. Structural validation is not clinical approval.


## 2026-12-08 — First Foundations Realm draft package

**Decision:** The first content package is Purpose of Patient Assessment, consisting of one introductory lesson and seven required questions across MCQ, matching, multiple-select, true/false and ordering.

**Source handling:** Use the NMCN Code of Professional Conduct as the primary Nigerian professional reference for ethical duties. Use NCBI Bookshelf/StatPearls for general nursing-process education. NICE CG50 is explicitly labelled as UK adult acute-hospital guidance and must not be represented as Nigerian national policy.

**Repository boundary:** The public repository contains learner-visible draft content, rationale and reference metadata only. Private answer keys and scoring rules are entered through the authenticated staff workbench and stored in protected Supabase tables.

**Release gate:** The package is structurally validated but remains unreviewed and unpublished. Qualified independent Nigerian clinical reviewers must verify the lesson, options, rationales, answer keys and jurisdictional fit. AI and automated CI cannot approve or publish it.

**Status:** PR #23 merged; PR and main CI passed. No live migrations, staff roles, answer keys or clinical publication have been applied.


## 2026-12-08 — Live migration execution gate

**Decision:** The live migration procedure must apply and verify the complete committed migration sequence 001–015. Applying only 001–003 is incomplete because later application functionality depends on migrations 004–015.

**Safety boundary:** The disposable PostgreSQL CI run verifies migration syntax/order and automated assertions against its test Auth schema. It does not authorize production execution or prove live Supabase Auth/API behavior. Live migration requires project-owner preflight, backup/export, exact project-reference verification, migration-history reconciliation and reviewed CLI dry-run.

**Administrator sequence:** The first administrator is bootstrapped only after all fifteen migrations have been applied and verified. Clinical reviewer/publisher roles are then granted only to appropriately qualified people. AI and CI cannot assign qualifications, approve content or publish clinical content.

**Status:** Runbook reconciliation is documentation-only and pending PR CI. No live migration or role assignment has occurred.


## 2026-12-10 — Reuse the existing clinical content governance pipeline

**Decision:** Do not add a second answer-key schema, evaluator, or review workflow for the Level 1 preview. The existing `question_answer_keys` table, trusted server-side evaluators, version-creation RPC, reviewer packet, author/reviewer separation, risk-based approval counts and publisher gates remain the canonical implementation.

**Boundary:** The Level 1 staff preview is an interaction-only editorial surface. Private keys must be entered through the protected workbench and must never be committed to the public repository or returned to learner routes. AI-generated key proposals remain drafts and cannot count as clinical approval.

**Status:** Existing workflow verified at source level and in CI run #220's disposable PostgreSQL suite. Live Supabase staff workflow and API/RLS behavior still require controlled verification; no key records or reviewer decisions were created in this checkpoint.


## 2026-12-10 — Preserve the workbench as the authoring path

**Decision:** Use the existing staff workbench to create Level 1 quest, items, references and versioned content. Do not create a parallel package-import pipeline until actual live-data inspection demonstrates that the existing workbench is insufficient. This avoids a second content lifecycle and avoids non-atomic bulk writes.

**Answer-key policy:** Store answer keys only in the protected database table through the server-side version-creation RPC. Use exact-match scoring already implemented for the supported formats. Candidate keys remain unapproved until independently checked against current authoritative references by a qualified reviewer.

**Status:** Workbench source and CI test coverage inspected; no live content records or reviewer actions were created.


## Decision — 2026-12-10: Bulk question authoring
- **Decision:** Use a staff-only JSON bundle importer for repeated question authoring.
- **Security:** Authenticated role-checked action, transactional RPC, private answer keys via existing version creation, duplicate rejection and draft-only status.
- **Rejected:** Public repository answer-key seed files and client-side direct writes to protected tables.
- **Status:** Implemented on a main-based branch; pending CI and deployment.


## 2026-12-11 — Apply secure bulk question importer migration

**Decision:** Apply migration 019 to the NurseQuest production Supabase project only after confirming the linked project reference, reconciling local/remote migration history, reviewing the migration, completing a remote dry run and obtaining explicit owner approval.

**Result:** Migration 019 was applied successfully to project `siuwpuftfvvsiwsyqzaf`. A post-apply remote migration listing confirms local and remote versions 001–019 match.

**Boundary:** The migration installs a role-checked transactional RPC; it does not grant staff roles, import question records, approve answer keys, create reviewer decisions or publish clinical content. Production RPC/UI behavior and API/RLS isolation remain separate verification tasks.


## 2026-12-11 — Reuse the registered NMCN reference title

**Decision:** Align the staff bulk-import action with the exact existing `NMCN Code of Professional Conduct` catalogue title rather than creating another duplicate reference or changing production reference records.

**Result:** PR #69 merged after successful CI run #233. The branch preview deployment reached READY; merged-main production deployment still requires verification.

**Boundary:** This code fix does not import or approve clinical questions. Existing and imported candidate question versions remain subject to independent clinical review.


## 2026-12-11 — Preserve question-specific clinical references in bulk imports

**Decision:** New staff bulk imports use `create_content_question_bundle_v2` and require each question record to declare its own `reference_ids`. Do not attach a generic set of references to every question.

**Rationale:** The Level 1 questions draw on different sources. Automatically attaching the NICE UK adult acute-care guideline to unrelated ethics or nursing-process questions would misrepresent the evidence basis.

**Implementation:** PR #70 merged after all CI jobs passed. Migration 020 adds the v2 transactional RPC; the original migration 019 RPC remains for compatibility. Imported content remains draft and private answer keys continue through the protected version-creation function.

**Boundary:** Merge and CI do not apply migration 020 to production, import questions, validate clinical correctness, or approve/publish content. Production migration application and controlled live testing remain separate steps.


## 2026-12-11 — Require runtime coverage for the bulk-import RPC

**Decision:** Do not treat successful migration application in CI as sufficient verification for the v2 bulk importer. Exercise the RPC with authenticated CI fixtures before production migration approval.

**Verification:** PR #71 adds runtime checks for separate per-question reference attribution, protected answer-key persistence, draft-only status and duplicate-order rejection without partial content creation. All CI jobs passed and PR #71 was merged.

**Boundary:** CI fixtures do not represent production data. Migration 020 still requires explicit owner approval before application to production Supabase, followed by a controlled live smoke test.


## 2026-12-11 — Staff workbench section navigation

**Decision:** Keep the existing role-separated staff workflow and add role-aware jump navigation rather than rewriting the workbench or changing its permissions and database actions.

**Reason:** The workbench contains multiple lifecycle stages on one page. Section navigation improves discoverability and mobile usability with a small, low-risk change while preserving the existing reviewed security model.

**Verification:** PR #72 passed database-migrations and verify CI jobs and was merged to main. Production deployment and authenticated live workflow remain separate verification gates.


## 2026-12-11 — Foundations import mapping and reference reuse

**Decision:** Map packages to the existing 12 production level records by the approved region/level slug pairs. Reuse the existing Level 1 quest rather than creating a duplicate. Resolve clinical references by exact HTTPS source URL and preserve legacy duplicate rows pending a separate dependency audit.

**Reason:** The package's Level 1 slug differs from the production curriculum slug. Explicit mapping avoids duplicate levels and unsafe identifier mutation. Reference reuse avoids creating duplicate clinical reference records.

**Verification plan:** CI applies the migration and tests repeated quest-map/reference-upsert calls, exactly 12 levels and quests, no duplicate quests per level, and preservation of the existing Level 1 quest.


## 2026-12-15 — Keep registration short; build the nursing journey after signup
**Decision:** Signup collects only display name, email and password. The first-run onboarding step collects the required learning pathway plus optional professional/education context, topic interests and learning goals. The profile page is the editable home for those details.
**Data minimization:** Do not request date of birth, home address, phone number or professional registration number for profile personalization. Email is read from Auth and remains read-only in the profile.
**Progress display:** Profile links to the existing Progress screen rather than duplicating XP, streak, achievements or mastery calculations.
**Security:** New fields remain on the existing learner-owned `profiles` row, protected by its existing RLS ownership policy. These fields do not influence role or credential authorization.
**Status:** Implemented on isolated feature branch `feature/nursing-journey-profile`; disposable migration, CI and browser verification pending. No migration applied to Supabase.
