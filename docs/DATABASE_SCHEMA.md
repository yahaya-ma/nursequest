# Database Schema and Security Design

**Status:** Current schema/security reference for the implemented NurseQuest database. Production migration history and live content inventory are recorded in `PROJECT_STATUS.md`. Live RLS/Auth verification remains incomplete.  
**Reviewed against:** `MASTER_BLUEPRINT.md`, `PRODUCT_REQUIREMENTS.md`, and the current `ARCHITECTURE.md`.  
**Database inspection:** The initial 2026-12-08 empty-schema observation is historical, not the current production state.  
**Implementation gate:** Migration `20261214000100_level_review_batch.sql` is present on PR #97 and has passed disposable CI migration/browser verification only. Do not apply it to production until explicit owner approval. CI PostgreSQL tests are not live Supabase verification.

## 1. Design principles

1. Use PostgreSQL UUID primary keys and explicit foreign keys.
2. Keep the four learner pathways as controlled values: `nursing_student`, `intern_nurse`, `newly_qualified_nurse`, and `experienced_nurse`.
3. Keep learner-editable profile data separate from authorization roles.
4. Separate public learning content from private answer keys and scoring data.
5. Version clinical content. A published version is immutable; corrections create a new version and review record.
6. Only authorized reviewers can record review decisions. Only an explicitly authorized publisher can publish.
7. Keep learner activity and progress owned by the learner and protected by RLS.
8. Treat XP and coins as append-only ledger events. Do not accept client-supplied balances or reward amounts.
9. Keep theoretical learning, procedure study, and formal assessor-recorded procedural assessment distinct.
10. Do not store identifiable patient information. Clinical cases must use fictional or properly de-identified scenarios.
11. Use server-side operations for answer evaluation, rewards, unlocks, mastery updates, and streak calculations where client manipulation could affect outcomes.
12. Avoid speculative tables for excluded MVP features.

## 2. Identity and authorization

### `profiles`
One row per Supabase Auth user. Primary key is also a foreign key to `auth.users(id)`.

Proposed fields:
- `id uuid primary key references auth.users(id) on delete cascade`
- `display_name text`
- `pathway text` constrained to the four approved pathway keys
- `avatar_key text null` (a controlled asset key, not an arbitrary upload URL)
- `onboarding_completed_at timestamptz null`
- `created_at`, `updated_at`

A profile pathway is a learning preference, not a clinical credential.

### `user_roles`
Authorization grants are separate from profiles:
- `user_id uuid references auth.users(id)`
- `role text` constrained to `content_editor`, `clinical_reviewer`, `publisher`, `assessor`, `administrator`
- `granted_by uuid`, `granted_at timestamptz`, `revoked_at timestamptz null`

No learner-facing policy may insert or update role grants. Role assignment is an owner-controlled administrative operation using a trusted server context. Do not infer authorization from a profile field, email address, or client claim.

## 3. Learning catalogue

Use stable slugs plus UUID identifiers. Suggested tables:

- `pathways`: the four onboarding pathways. Content may be shared across pathways; pathway selection does not restrict access.
- `worlds`: the eight planned worlds, with display order and publication state.
- `regions`: belongs to a world.
- `levels`: belongs to a region; contains order, difficulty metadata and unlock requirements.
- `quests`: belongs to a level; contains order, quest type and completion requirements.
- `learning_topics`: reusable topic taxonomy for mastery and revision.
- `quest_topics`: many-to-many mapping between quests and topics.

Seed the eight world records and four initial Foundations Realm regions only after the base catalogue migration is reviewed. Do not seed empty placeholder lessons as published content.

## 4. Clinical content and versioning

Use a content parent/version model so a reviewed release can be preserved:

### `content_items`
Stable identity and placement for a lesson, question, or clinical case:
- `id`, `quest_id`, `item_type` (`lesson`, `question`, `clinical_case`), `slug`, `sort_order`, `is_required`, `created_at`, `created_by`.

### `content_versions`
Immutable snapshot of an item:
- `id`, `content_item_id`, `version_number`, `status` (`draft`, `in_review`, `reviewed`, `published`, `retired`), `content_json jsonb`, `rationale text null`, `created_by`, `created_at`, `published_at null`, `supersedes_version_id null`.
- Unique constraint on (`content_item_id`, `version_number`).
- Published versions cannot be edited in place. A correction creates a new version.
- `content_json` is validated against a versioned application schema before submission and publication.

### `content_review_decisions`
Append-only review history:
- `id`, `content_version_id`, `reviewer_id`, `decision` (`approved`, `changes_requested`, `rejected`), `review_notes`, `reviewed_at`.
- A reviewer cannot approve their own submission.
- A version must have the required approval before publication. The required reviewer qualification and any second-review rule must be explicitly configured for high-risk content.

### `clinical_references` and `content_version_references`
Store source title, issuing organization, jurisdiction, publication/update date, URL, access date and relevant notes. Map references to the exact content version they support. References must be reviewed for currency; a URL alone is not evidence of review.

### Private answer and scoring data
Correct answers and scoring keys must not be embedded in learner-readable content rows.

Use separate protected tables:
- `question_answer_keys`: one record per question content version; answer key JSON, scoring rules JSON, evaluator version.
- `question_options` or learner-visible option data may be included in the public content payload, but must not include correctness flags or answer-key metadata.

Authenticated learners may read published question prompts and permitted options. They must not be able to select answer keys or unpublished content, even by direct API calls. Answer evaluation should run in a trusted server-side path.

## 5. Learning activity and progression

Proposed tables:

- `learning_sessions`: learner, quest, start/end timestamps, session status and server-derived completion metadata.
- `question_attempts`: learner, content version, session, attempt number, started/submitted timestamps, evaluation result and evaluator version.
- `attempt_responses`: submitted response JSON, server-evaluated correctness/score and feedback visibility state. Enforce ownership through the parent attempt.
- `user_quest_progress`: per-user quest state and completion timestamps.
- `user_level_progress`: per-user level state and unlock/completion timestamps.
- `topic_mastery`: per-user/topic estimate, evidence count, distinct-item count, formats represented, last assessed and next review timestamps.
- `spaced_repetition_items`: per-user/content item due date, interval, ease/difficulty metadata and lapse count.
- `user_streaks`: current/best streak and last qualifying activity date, computed using a defined timezone policy.
- `daily_missions` and `user_daily_missions`: mission definitions and per-user assignment/progress.
- `achievement_definitions` and `user_achievements`: achievement catalogue and awards.
- `unlock_events`: auditable server-generated unlock history.

Mastery must not increase merely because the same item is answered repeatedly. The calculation must account for distinct items, varied formats, application/case evidence and retention over time. Keep the scoring algorithm in versioned server-side code and store enough evidence to explain the estimate.

## 6. Rewards

### `reward_ledger`
Append-only source of truth for XP and coin changes:
- `id`, `user_id`, `currency` (`xp`, `coins`), `amount integer`, `event_type`, `source_type`, `source_id`, `idempotency_key`, `metadata jsonb`, `created_at`.
- Unique idempotency key per user and reward event.
- No learner insert/update/delete policy.
- Only trusted server-side functions may append validated reward events.
- Current balances are derived from ledger entries or maintained only as a server-updated cache that can be reconciled against the ledger.

Do not let the browser submit an arbitrary amount, event type or balance. Validate quest completion, eligibility, duplicate submissions and reward caps on the server.

## 7. Procedural assessment and clinical error reporting

### `procedural_assessments`
Keep formal assessment separate from game progress:
- learner, procedure/topic, assessor, assessment date, outcome, rubric/version, notes and verification metadata.
- Only an authorized assessor can create an assessment for a learner.
- Learners may read their own assessment records but cannot create or modify assessor decisions.
- An in-app lesson completion or badge must never create a formal competence record.

### `clinical_error_reports`
Allow authenticated users to report a content version, question or case, category, description and submission time. Include workflow status and authorized staff resolution notes. Do not collect patient identifiers or unnecessary sensitive information.

## 8. RLS and permission matrix

| Data | Anonymous | Authenticated learner | Authorized staff | Trusted server |
|---|---|---|---|---|
| Published catalogue/content | Read only if intentionally public | Read published only | Read permitted drafts | Full required access |
| Draft/in-review content | No access | No access | Role-scoped access | Full required access |
| Answer keys/scoring secrets | No access | No access | Only where role requires | Evaluation access |
| Own profile | No access | Read/update allowlisted fields | As required | Full required access |
| Other learners' profiles | No access | No access | Minimum required | Full required access |
| Own attempts/progress | No access | Read own; writes through validated operations | Minimum required | Validated writes |
| Other learners' attempts | No access | No access | No routine access | Full required access |
| Reward ledger | No access | Read own only | No direct mutation | Append validated events |
| Role grants | No access | No access | No self-grant | Owner-controlled grant/revoke |
| Review decisions | No access | No access | Reviewer role only | Required access |
| Publication state | No access | Read published state only | Publisher role only | Required access |
| Procedural assessments | No access | Read own only | Authorized assessor workflow | Required access |
| Error reports | No access | Create and read own submission status | Authorized resolution workflow | Required access |

RLS is not a substitute for server-side validation. Any function using elevated privileges must validate the caller, role, ownership, input and permitted state transition itself. Never expose a service-role key in browser code or public environment variables.

## 9. Indexes, constraints and deletion

- Index all foreign keys used for joins and all common user-scoped filters.
- Add unique constraints for slugs within their intended parent, content version numbers, user/topic mastery rows, user progress rows, achievement awards and reward idempotency keys.
- Use check constraints for enum-like values, positive version numbers, valid reward currencies and sensible timestamps.
- Use restrictive deletion for published clinical content and audit records. Prefer retirement/soft deletion over destructive deletion.
- Use cascade deletion only for user-owned data where legally and operationally appropriate; preserve de-identified aggregate metrics only if the privacy policy supports it.
- Avoid storing date-of-birth, phone number, address, patient data or professional registration numbers unless a separately approved requirement makes them necessary.

## 10. Migration sequence

1. **001_identity_catalogue.sql** — extensions if required, controlled types, profiles, protected roles, pathway/world/region/level/quest/topic catalogue, timestamps and base RLS.
2. **002_clinical_content.sql** — content items/versions, review decisions, references, question answer keys, publication safeguards and staff access policies.
3. **003_learning_progression.sql** — sessions, attempts/responses, progress, mastery, spaced repetition, missions, streaks, achievements, unlocks, reward ledger, procedural assessments and error reports.

Each migration must be transactional where supported, repeatable only through the migration runner's version tracking, and reviewed before application. Do not manually re-run partially applied SQL without checking migration state.

## 11. Required security verification before production

- Learner A cannot read or change Learner B's profile, attempts, progress, rewards or assessment records.
- A learner cannot read draft, in-review or retired content.
- A learner cannot read answer keys, scoring secrets or staff review notes.
- A learner cannot grant roles, publish content, alter review decisions or create formal assessment records.
- An editor cannot approve their own content or publish without the required approval.
- A reviewer cannot grant themselves publisher/administrator privileges.
- A duplicate completion request cannot award duplicate XP/coins.
- A client cannot submit an arbitrary reward amount or unlock state.
- An unauthorized user cannot invoke privileged database functions.
- Published content versions and their review/reference history cannot be silently overwritten.
- Error reports cannot be used to submit patient identifiers or executable content without validation.

Use separate test identities for learner, editor, reviewer, publisher, assessor and administrator. Test both allowed and denied access paths through the actual Supabase API, not only SQL editor queries.

## 12. Outstanding decisions before SQL generation/application

The following are implementation choices, not reasons to block the design:
- Whether high-risk content requires one or two independent clinical approvals.
- Exact assessor eligibility evidence and whether it is verified outside NurseQuest before granting the assessor role.
- Exact timezone policy for daily streak boundaries.
- Exact mastery formula and minimum evidence thresholds.
- Retention/deletion policy for account closure and audit records.

Default recommendation: use one qualified independent reviewer for ordinary content and a second independent review for medication calculations, emergency/resuscitation protocols and invasive procedures; verify assessor authorization outside learner-controlled profile data; use the learner's selected IANA timezone for streak boundaries; version the mastery algorithm; and define retention/deletion rules before launch.

**Gate:** This is a design specification, not applied SQL. Generate migration files only after the owner has reviewed this structure and the security model.


## 13. Migration draft status

Three initial migration drafts now exist: `001_identity_catalogue.sql`, `002_clinical_content.sql`, and `003_learning_progression.sql`. They have not been executed or parsed against a live PostgreSQL instance. Treat them as review candidates, not verified production migrations. The current RLS is a baseline: trusted server-side services and complete content review/publication controls still need implementation and testing. See `DATABASE_MIGRATION_RUNBOOK.md` before any database operation.


## 14. Implemented learning-session lifecycle (migration 010)

The initial progression schema has been extended by `010_learning_session_lifecycle.sql`:

- `question_attempts.session_id` is required. Every submitted question must be associated with an authenticated learner-owned session.
- A partial unique index permits one `in_progress` session per learner and quest.
- `start_quest_session(uuid)` validates the complete published catalogue path, enforces sequential level unlocking within a region, initializes learner progress and resumes an existing active session.
- `complete_quest_session(uuid)` locks and validates the learner-owned session, requires an attempt for each required question's latest published version, marks the session and quest complete, awards a fixed 10 XP completion bonus once per quest, and completes/unlocks levels server-side.
- Both functions use `SECURITY DEFINER`, an empty fixed search path, authenticated execution grants and explicit ownership/state checks.
- Completion is attempt-based, not correctness-based. This supports learning progression without treating a game score as clinical competence.
- Migration 010 and lifecycle tests pass in temporary PostgreSQL CI. They have **not** been applied to the live Supabase project.

The quest-completion bonus is a server-side product rule for this implementation: 10 XP, once per quest. It does not award coins. Coin rewards, full mission/achievement rules, mastery and spaced repetition remain separate work.


## 15. Secure gamification event processing (migration 011)

Migration `011_secure_gamification_rewards.sql` introduces an internal `SECURITY DEFINER` trigger function on the append-only reward ledger. It reacts only to trusted XP events created by the existing server-side question submission and quest completion functions.

- Question submission updates the assigned three-distinct-question recall mission using distinct content items for the learner's local calendar date.
- Quest completion updates the daily quest mission using persisted completed quest progress.
- The mission is marked complete once; its coin reward is appended with a unique learner-scoped idempotency key.
- Quest completion also awards 5 coins once per quest.
- Achievements are evaluated from persisted learning records: first published quest, five distinct published quests, three distinct local learning dates, all four Foundations Realm regions, and all published Medication Safety Fundamentals quests.
- Each achievement is awarded once and grants 25 coins through the reward ledger.
- The due-review mission is deactivated until the spaced-repetition scheduler and review completion validation exist.
- Mission assignment occurs on qualifying learning events, not only when the learner visits the Progress page.
- Authenticated users cannot execute the internal trigger function directly. Reward ledger writes remain server-controlled.

Current reward schedule:
| Event | Reward |
|---|---:|
| Correct question | 10 XP |
| Incorrect question | 2 XP |
| Quest completion | 10 XP + 5 coins |
| Daily quest mission | 5 coins |
| Three distinct questions mission | 3 coins |
| Achievement unlocked | 25 coins |

Temporary PostgreSQL CI tests assert the mission state, achievement state, reward totals and idempotency. Migration 011 has not been applied to live Supabase. No coin redemption/store is implemented.


## 16. Topic mastery and initial review scheduling (migration 012)

- `refresh_topic_mastery(user_id, topic_id)` is an internal security-definer function. It selects the chronologically first submitted attempt per distinct content item mapped to the topic through `quest_topics`.
- Mastery algorithm version: `first-attempt-diversity-v1`.
- Score = first-attempt accuracy × `min(1, distinct_items / 5)` × `min(1, distinct_formats / 2)`. Five unique items and two formats are needed for full evidence weight.
- Repeated attempts on the same content item cannot increase evidence count or change the first-attempt score.
- Mastery refresh runs only from trusted server-created question-submission ledger events and only for mapped topics.
- The first submitted attempt creates one spaced-repetition item per learner/content item: correct → 3-day initial interval; incorrect → 1-day initial interval. Later attempts do not reset the due date.
- Topic mastery is read through existing own-row RLS. Internal refresh and trigger functions are not executable by authenticated clients.
- The Progress page shows score and evidence counts when topic mappings and learning attempts exist.
- This migration establishes initial scheduling only. Learner-facing due-review sessions, validated review attempts and interval rescheduling are still required. The due-review daily mission remains inactive.

Migration 012 and the CI fixture tests are pending CI verification. No live Supabase migration has been applied.


## 17. Validated spaced-review sessions (migration 013)

- `learning_sessions.session_type` distinguishes `quest` and `review`; `review_item_id` links review sessions to one learner-owned `spaced_repetition_items` row.
- Active quest sessions are unique per learner/quest; active review sessions are unique per learner/review item.
- `start_spaced_repetition_session(review_item_id)` validates ownership, due date, question item and published catalogue path before creating/resuming a review session.
- `submit_question_attempt` validates review session ownership and requires the submitted content item to match the session's scheduled review item. Review attempts award no per-attempt XP and do not count toward the ordinary distinct-question mission.
- `complete_quest_session` rejects review sessions.
- `complete_spaced_repetition_review(session_id)` requires a submitted attempt for the scheduled item, uses the latest review answer, marks the session completed, and updates the schedule atomically.
- Correct review: double current interval (minimum 3, maximum 60 days) and reduce difficulty slightly. Incorrect review: reset to 1 day, increment lapse count and increase difficulty slightly.
- Review completion awards 5 XP once per session. The daily review mission is completed once per local day and awards 5 coins once.
- Review sessions are idempotent; a completed review cannot be completed again for additional rewards.
- Learner-facing queue and player use authenticated reads and server actions; private answer keys remain server-only.

Migration 013 and review lifecycle tests are pending CI verification. No live Supabase migration has been applied.


## 18. Clinical content governance (migration 014)

- `create_content_quest`, `create_content_item`, `create_clinical_reference` and `create_content_version` are authenticated, content-editor-only security-definer functions.
- Content creation is restricted to draft quests and levels. Content versions are immutable after publication under the existing publication guard.
- Every version requires at least one registered HTTPS clinical reference. Question versions require a private answer key and one of the implemented evaluator formats; unsupported clinical-case/image-identification formats are rejected.
- `submit_content_for_review` is author-only and moves a draft version into `in_review`.
- `record_content_review_decision` is clinical-reviewer-only, append-only, and rejects author self-review. A reviewer may submit only one decision per version.
- `record_level_content_review(p_level_id uuid, p_reviews jsonb)` is a clinical-reviewer-only SECURITY DEFINER RPC with an empty search path. It verifies the complete eligible item set for one level, rejects duplicate/cross-level/stale/incomplete bundles, and calls `record_content_review_decision` for every item inside one transaction. It is executable by `authenticated`, not `anon` or `PUBLIC`.
- Review notes remain stored on each `content_review_decisions` row as structured JSON text: reviewer designation, question assessment, item comment, suggested correction, evidence, calculation working and optional overall level comment. Authors can read decisions for their own versions under the existing author-read RLS policy.
- Migration `20261214000100_level_review_batch.sql` is validated in disposable CI Supabase only. It has not been applied to production.

- Routine content requires one independent approval. Calculation questions, Medication Safety Fundamentals content and explicitly high/critical-risk content require two distinct clinical reviewers.
- Requested changes or rejection return the version to draft; the author must create a new version before resubmission.
- `publish_content_version` requires publisher/administrator role, reviewed status, the latest version, required independent approvals, references and a private answer key for questions.
- `publish_level_bundle` atomically publishes the level and its quests only when every quest has content, every quest has a required question, all latest versions are published and all question answer keys exist.
- Authors can read decisions on their own versions; answer keys remain inaccessible to authenticated clients.
- CI uses synthetic staff identities and fixture content only. No real clinical content is published.

Migration 014 and governance tests are pending CI verification. No live Supabase migration has been applied.


## 19. Staff role management (migration 015)

- `list_staff_roles()` is administrator-only and returns active staff role assignments with account email and display name.
- `grant_staff_role(user_id, role)` is administrator-only and validates the user and allowed role set.
- `revoke_staff_role(user_id, role)` is administrator-only and preserves history by setting `revoked_at`.
- A partial unique index enforces one active assignment per user/role. An advisory transaction lock serializes grant/revoke operations.
- The final active administrator cannot be revoked.
- Authenticated users cannot directly select or mutate `user_roles`; role management occurs through guarded functions.
- First-administrator bootstrap is a one-time project-owner SQL Editor operation documented in `STAFF_ROLE_BOOTSTRAP.md`.
- Migration 015 does not seed a production administrator or assign any live roles.

Migration 015 and staff-role CI tests are pending verification. No live Supabase migration has been applied.


## 20. Staff workbench integration

- The staff workbench reads draft catalogue/content records through staff-only RLS policies.
- `get_content_review_packet(uuid)` exposes private answer keys and scoring rules only to authorized clinical reviewers, publishers and administrators; it rejects an author reviewing their own version.
- Staff workbench server actions invoke the role-checked migration 014 and 015 functions. The browser cannot directly write protected content or staff role tables.
- The first administrator is not seeded. The owner bootstrap process is documented in `STAFF_ROLE_BOOTSTRAP.md`.


## Learner journey profile extension

The additive migration `20261215130000_extend_learner_profiles.sql` extends `profiles` with optional `country`, `institution`, `study_year`, `years_experience`, `learning_interests` and `learning_goals`. Existing profile rows remain valid; no backfill or reset is required. Study-year and experience values are constrained to the supported options, and interest/goal arrays are constrained to approved slugs. The existing profile ownership RLS policy remains the access boundary. `pathway` remains an educational personalization choice, not a credential. Email remains in Supabase Auth and is displayed read-only from the authenticated user object.
