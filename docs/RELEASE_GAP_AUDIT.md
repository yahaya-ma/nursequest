# NurseQuest — Release Gap Audit

**Audit date:** 2026-12-14  
**Repository:** `yahaya-ma/nursequest`  
**Default branch at audit:** `main`  
**Budget ceiling:** $0 / ₦0  
**Authority:** `MASTER_BLUEPRINT.md`, `PRODUCT_REQUIREMENTS.md`, `DEVELOPMENT_ROADMAP.md`, `TESTING_CHECKLIST.md`, current source and verified CI/deployment records.

This is an implementation audit, not a declaration of launch readiness. A feature is only complete when its required behavior is implemented, tested at the relevant boundary, and documented. CI success does not substitute for live Auth, clinical review, Android, or pilot evidence.

## Latest verification update — 2026-12-14

The earlier baseline and PR/deployment references below are historical snapshots. Use this update for current production and branch status.

- Current `main`: `d9bbfe4874d92138434c625beba2b8378db034fa`.
- Latest verified production Vercel deployment: READY at `85702c60d882a9dc9a39d21afd880f697eedc337`. Production remains behind current main; the stable alias has not been verified against the current main commit.
- PR #103 is the current-main-based Foundations mapping/import port. It is mergeable and still draft. The code head immediately before this audit update was `3b91b0ca05bb02cf307896d63badaac1809a91f3`, with CI run #896 in progress. This audit section and any subsequent documentation updates advance the branch; exact-head CI must pass on the final branch head before merge. The branch includes one-reviewer policy alignment and atomic, receipt-aware lesson package import. No current-head preview deployment has been verified.
- PRs #92/#96/#97 remain a stacked branch chain based on older migration history. Do not force-merge them or reintroduce duplicate migration filenames. Their unique importer, boss-battle, reviewer and learner changes must be ported onto current main after the mapping milestone is verified.
- Read-only production database snapshot: 8 worlds, 4 pathways, 4 regions, 12 published Foundations levels, 12 published regular quests, 117 published content items (12 lessons and 105 questions), 118 content versions, 105 private question answer keys and 118 review decisions. One version remains in reviewed status. No boss-battle quest or Foundations import receipt exists in production.
- Production has one active clinical-reviewer role row, one content-editor role row and one admin role row. The reviewer's identity, registration, competence, independence and consent are not verified.
- Read-only privilege checks confirm anon/authenticated cannot directly SELECT private answer keys or import receipts; direct INSERT/UPDATE/DELETE on learner-attempt tables is denied. RLS policies scope learning sessions, question attempts and attempt responses to `auth.uid()`; content review decisions are visible only to the author or authorized reviewer/publisher/admin roles; content versions are visible only when published or to authorized staff. The boss-battle import RPC is not executable by anon and enforces a content-editor check. Live two-user JWT/REST isolation testing remains outstanding.
- Supabase Security Advisor reports 34 authenticated-callable SECURITY DEFINER functions and leaked-password protection disabled. Catalog screening confirms all 34 have an empty `search_path`, none is executable by `anon`, and 33 reference `auth.uid()` or `has_role`; the sole exception, `is_published_learning_item(uuid)`, returns only a publication-state boolean. This is an inventory/source screen, not a complete function-by-function authorization audit. The three RLS-enabled/no-policy tables (`question_answer_keys`, `foundation_import_receipts`, `user_roles`) have no direct anon/authenticated table privileges. Performance Advisor reports 24 unindexed foreign keys, 12 multiple permissive policy pairs and 3 unused indexes; Health Advisor has no findings. Leaked-password protection remains disabled.
- A local database archive restore was completed with Vault excluded; full platform recovery, Realtime restoration and independent off-device backup remain unverified.
- No production migration, import, reviewer decision, clinical approval or publication occurred during this continuation. Automated reviewer/learner browser tests remain disposable evidence only.
- New case, medication and boss-battle packages remain drafts. The new boss-battle private answer-key overlay is not available for import. Real human clinical review, real learner submissions, physical Android/offline verification and the 20–30-person pilot remain outstanding.
- Approved budget remains $0 / ₦0. NurseQuest is **not launch-ready**.

**Next single action:** pass exact-head CI run #896 and the current disposable browser recovery checks, then port the remaining stacked work onto current main without duplicating migrations.


## Current verified baseline

- PR #99 (learner experience refresh and Nori) is merged to `main` as `03ba477da11e6196257c2442a45944e538e70c79`.
- PR #86 (two-identity PostgreSQL RLS regression test) is merged as `009db6eb3b28196f23138d5d6a2a79dc7b427df3`. Its exact PR-head CI run #48811124942 passed both `verify` and `database-migrations`. This is a disposable PostgreSQL/JWT-claim simulation, not proof of real Supabase REST isolation.
- Main CI run #49355997486 passed on parent main commit `03ba477da11e6196257c2442a45944e538e70c79`. A post-merge push run for merge commit `009db6eb3b28196f23138d5d6a2a79dc7b427df3` was not returned by the current workflow-run lookup; verify again before calling that merge commit CI-verified.
- Production remains on older commit `34cf2cc550478e2f50f88125eb0bd41c2c5837bb`. The permanent alias is `https://nursequest-rho.vercel.app`. The new main commit is not yet confirmed deployed to production.
- Production Foundations inventory is documented as 12/12 levels, 12/12 quests and 117/117 latest content versions published. The published content includes 12 lessons and 105 standalone questions.
- Seven scored formats have implementation support: MCQ, true/false, multiple-select, matching, ordering, calculation and image-identification. Their existence does not prove every live learner path has passed E2E.
- Nori is a predefined, event-driven companion, not an AI tutor. The implementation includes a vector illustration, expression states, dashboard/quest-player presence, contextual hints, optional browser speech synthesis and opt-in sound effects. It is not a fully rigged 3D avatar or a professionally recorded voice; neither is an MVP requirement.

## Release blockers and work remaining

### P0 — Production release and real learner journey

- [ ] Deploy the merged `main` commit to the existing Vercel production project when the free daily deployment limit permits.
- [ ] Verify the stable production alias resolves to the exact new main commit and READY deployment.
- [ ] Sign in with a real non-staff learner account and complete: dashboard → region → level → quest → question submission → explanation → completion → rewards → review queue.
- [ ] Reconcile persisted attempts, completion, XP/coin ledger entries and idempotency; do not fabricate production rows or write directly to protected tables.
- [ ] Verify private answer-key reads are denied through the authenticated learner API.
- [ ] Inspect authenticated dashboard and lesson player at 320, 360, 390 px, tablet and desktop sizes.

**Constraint:** Owner-controlled authentication is required for real learner account testing. Never request the password or OTP in chat.

### P1 — Content import, cases and boss battle

- [ ] Resolve the stale/diverged Foundations mapping/import PR chain before merging: PR #90 is dirty/diverged from current main; PR #91 and #92 are stacked on it.
- [ ] PR #90 contains the package mapping/reference registration workflow and canonical manifest. Its exact head CI run #48868933801 passed, but current mergeability is dirty and it is not merged.
- [ ] PR #91 contains protected private answer-key/scoring overlay, atomic assessment import and clinical-case importers. Exact head CI run #48884394098 passed; it is stacked on PR #90 and remains unmerged.
- [ ] PR #92 contains the separate Foundations Guardian boss-battle draft package/importer and expanded dosage-calculation draft package. Exact head CI runs #49022451547 and #49022451689 passed; it is stacked on PR #91 and remains unmerged.
- [ ] Import the eight fictional/composite case briefs and their separately scored decision points through the authorized draft workflow. Confirm mappings, references, private keys, idempotency and rollback.
- [ ] Implement/verify case decision sequencing and an appropriate evaluator. The current ordinary question submission RPC does not score an adaptive clinical-case flow; do not imply otherwise.
- [ ] Import the boss-battle package as draft and test its dedicated completion flow. It must not become published until the content receives the required qualified human review and publisher action.
- [ ] Reconcile dosage-calculation draft content and private scoring keys against authoritative sources and any required local SOPs before clinical review.

**Clinical gate:** Automated validators and CI are not clinical approval. Never invent answer keys or reviewer decisions. Preserve the approved one-qualified-reviewer policy currently recorded in DECISIONS.md unless a later authorized decision changes it.

### P1 — Clinical review and staff workflow

- [ ] Resolve and test the stacked reviewer workflow PRs #95, #96 and #97 against the current main codebase.
- [ ] PR #95 adds disposable two-reviewer workflow coverage; exact-head CI runs #49026120825 and #49026120819 passed.
- [ ] PR #96 adds consistency validation for reviewer decisions; exact-head CI runs #49073039061 and #49073039056 passed.
- [ ] PR #97 adds level-based review submission, atomic batch decisions and learner next-step/staff navigation behavior; exact-head CI runs #49182333907 and #49182333893 passed. Its description records an isolated browser recovery run on an earlier application head; repeat the browser test against the rebased/current exact head.
- [ ] Resolve branch dependencies: PR #95/#96/#97 currently sit on PR #92/#96; do not merge them out of order or bypass exact-head checks.
- [ ] Confirm reviewer submission works, lost-response retry is idempotent, incomplete batches create no partial decisions, and author feedback is complete.
- [ ] Verify real reviewer credentials, qualifications, independence and consent before any actual clinical approval. A software test account is not a clinical reviewer.

### P1 — Security, recovery and privacy

- [ ] Complete real Supabase REST/API isolation using two distinct real Auth identities (learner A/B, learner/staff). PR #86 only provides disposable PostgreSQL/JWT-claim regression coverage.
- [ ] Verify denial of draft/in-review content, answer keys, staff role changes, reward ledger writes and cross-user records through the actual API.
- [ ] Review SECURITY DEFINER functions individually for identity, role, ownership, search_path and state-transition checks; do not blanket-revoke functions.
- [ ] Enable Supabase leaked-password protection in the owner-controlled Auth settings and verify the resulting behavior. This requires owner action.
- [ ] Complete a recoverable backup and restore rehearsal using an approved free method before further production migrations/imports.
- [ ] Verify account deletion and audit-retention behavior against the documented policy.

### P2 — PWA and offline

- [x] Manifest, icons, service-worker registration and offline fallback source implementation exist.
- [x] Selected published lesson text can be saved to device-local IndexedDB and opened in the offline library.
- [ ] Test installability and update behavior on real Android devices.
- [ ] Test offline shell, cached routes/assets and saved lesson open/read/remove in airplane mode.
- [ ] Implement offline question/answer attempt queuing and safe progress synchronization only if it can preserve server-authoritative scoring, idempotency and conflict handling. Currently offline progress writes/sync are not implemented.
- [ ] Do not show offline attempts as synchronized or award client-side XP/coins.

### P2 — Reporting, accessibility and operational QA

- [ ] Verify the clinical content issue-report form through the real learner UI, then verify staff review/inbox handling and audit history. The authenticated form and database path have source implementation, but live submission/review is not evidenced.
- [ ] Test screen-reader labels, keyboard navigation, focus states, reduced motion, contrast and audio controls.
- [ ] Verify Nori voice availability and sound controls across supported browsers. Browser speech voice/locale depends on the device; no professional recording is currently included.
- [ ] Test loading, empty, error, retry, expired-session and small-screen states.
- [ ] Run production build, dependency audit and exact-head CI after each code change.

### P3 — Pilot and launch

- [ ] Complete all critical/high-severity functional, clinical and security defects.
- [ ] Prepare pilot consent, feedback and incident-reporting process.
- [ ] Run the planned 20–30-person pilot; review feedback and defects.
- [ ] Re-test fixes, decide pilot expansion and record the public-launch decision.

## Open implementation branches requiring reconciliation

| PR | Scope | Current state | Key issue |
|---|---|---|---|
| #90 | Foundations package mapping | Open, dirty/diverged | 40 ahead / 8 behind main; requires careful rebase/conflict resolution |
| #91 | Protected assessment and case importers | Open, stacked | Depends on #90 |
| #92 | Boss battle and dosage package | Open, stacked | Depends on #91; draft clinical content |
| #95 | Reviewer workflow test | Open, stacked | Depends on #92 |
| #96 | Reviewer decision consistency | Open, stacked | Depends on #92 |
| #97 | Level-based review UX | Open, stacked | Depends on #96 |
| #94 | Production migration ledger reconciliation | Open, dirty/diverged | 11 ahead / 7 behind main; migration renames require exact ledger preservation |
| #88 | Clinical reviewer handover docs | Open | Documentation; verify if still useful/current before merging |
| #86 | Two-identity RLS regression | Merged | PostgreSQL simulation only; live API test remains |

Do not force-merge dirty PRs. Do not blindly merge the migration-ledger rename PR: compare the current production migration history and repository migration filenames first.

## Execution order

1. Keep this audit and PROJECT_STATUS aligned with current main and production.
2. Verify the new main merge commit CI; verify the production deployment quota reset and deploy the exact main commit when available.
3. Complete the real learner E2E with the owner-authenticated learner session.
4. Reconcile the Foundations mapping/importer PR chain (#90 → #91 → #92), resolve stale branch conflicts, and rerun exact-head CI.
5. Import case/boss packages only as drafts; complete qualified clinical review and authorized publication separately.
6. Reconcile reviewer workflow PR chain (#95/#96/#97), run exact-head CI and isolated browser recovery on current code.
7. Complete API security, backup/restore, issue reporting, Android/offline and accessibility checks.
8. Run the 20–30-person pilot and close launch blockers.

## Completion rule

NurseQuest MVP is not complete until the learner can sign up/sign in, follow the Foundations learning map, complete all published quests using supported formats, receive explanations and server-validated progression rewards, revise due topics, view meaningful progress, report clinical errors, use the installable PWA, and do so under verified authorization controls. The Foundations cases and boss battle must be clinically reviewed and published through the approved workflow. Real-device, backup/restore, pilot and launch gates must have evidence.

The $0 / ₦0 budget remains binding. If a free-tier quota blocks deployment, wait or use an already-authorized free path; do not silently upgrade or buy services.


## New production audit findings — 2026-12-14 (read-only)

### Migration ledger/source drift
- Live Supabase `list_migrations` currently returns **33 applied versions**.
- The prior `main` migration directory contained 26 files. It had stale 021–023 prefixes, a lesson-bundle file prefix that did not match the applied ledger version, and eight applied migration source files absent from main.
- Reconciliation branch `fix/reconcile-production-migration-ledger-current` now contains 33 migration filenames matching the live version/name ledger exactly: **33 matches, 0 missing, 0 extras**.
- PR #102 is open for this recovery. It restores seven 2026-12-13 migration sources and the level-review batch source from their corresponding implementation branches, and renames the three 2026-12-11 sources plus the lesson-bundle source to exact ledger version/name filenames.
- Important limitation: the Supabase ledger records version/name, not a SQL body hash. Exact filename match does not prove the recovered SQL body is byte-identical to the production backup. Exact-head CI and careful body review are required before merge. No live migration was applied.

### Current Supabase Security Advisor
- Read-only Security Advisor returned a leaked-password-protection warning: **disabled**. This is an owner-controlled Auth setting and remains outstanding.
- Advisor reported **34 authenticated-callable SECURITY DEFINER functions**. This is an inventory warning, not proof that all 34 are exploitable. Each function requires a targeted review of `auth.uid()`, role/ownership checks, search_path, accepted inputs and state transitions. Do not blanket-revoke or disable required server-side operations.
- Advisor reported three RLS-enabled tables with no direct RLS policies: `foundation_import_receipts`, `question_answer_keys` and `user_roles`. Their intended service/RPC-only access must be verified through effective grants, function checks and actual API tests. Do not add broad policies simply to silence the advisor.
- These advisor findings were observed at 2026-12-14 21:19 UTC. Re-run after any targeted fixes.



## Post-merge migration and security verification — 2026-12-14

- PR #102 merged to main as `4fa9cab5498727aef297985d4d3db66fe8b39c9f`.
- Main now contains 33 migration files. Read-only comparison with the live Supabase ledger returned **33/33 exact version/name filename matches, zero missing and zero extra**.
- No production migration was executed during this source reconciliation. Post-merge CI for `4fa9cab5498727aef297985d4d3db66fe8b39c9f` is still running; do not mark the merge CI-verified until it completes successfully.
- Security Advisor read-only follow-up: all 34 inventoried SECURITY DEFINER functions have a blank/empty search_path setting. None is executable by `anon`. Among authenticated-executable SECURITY DEFINER functions, only `is_published_learning_item(uuid)` does not reference `auth.uid()` or `has_role`; it returns only a boolean for whether the item's complete world→region→level→quest→content hierarchy is published. This is a targeted source screen, not a full formal audit of all functions.
- `foundation_import_receipts`, `question_answer_keys` and `user_roles` have RLS enabled and no direct anon/authenticated SELECT/INSERT/UPDATE/DELETE table privileges. The no-policy advisor notices therefore do not indicate direct table access, but their RPC-only access paths still require ongoing verification.
- Leaked-password protection remains disabled and requires owner-controlled Auth configuration.
- No production data or clinical review state changed.


## Clinical reviewer threshold consistency finding — 2026-12-14

- The current approved decision in `docs/DECISIONS.md` is **one qualified clinical reviewer for every content type**, including medication safety and high-risk calculations. This supersedes earlier two-reviewer draft assumptions.
- The stacked Foundations import branch PR #90 contained stale metadata requesting two reviewers for the three medication levels and two medication cases. Its import map/validator and those five package metadata records have now been corrected on the branch to the approved one-reviewer threshold.
- PR #90 remains dirty/diverged from current main, and the stacked PR #91/#92/#95/#96/#97 branches do not yet inherit this correction. Do not merge the stack until all manifests, package metadata, reviewer handovers, validator expectations and PR descriptions agree with the approved one-reviewer policy.
- This metadata correction does not mean medication content is clinically approved. Every package still requires a qualified independent reviewer and separate authorized publication.


## Latest main and production checkpoint — 2026-12-14 21:36 UTC

- Current main: `416be28240f9741c089f963d4bdb277e4ae5b18e`.
- Exact-head main CI run #49397461426 completed successfully on this SHA.
- Production deployment history now shows latest READY production deployment `dpl_2VpwJCgZaVVfegzmNBBRRNFFtbhM`, commit `85702c60d882a9dc9a39d21afd880f697eedc337`. This commit is the base of PR #102 and already includes the merged PR #99 learner dashboard/Nori work. The subsequent commits after it are documentation/migration-source reconciliation; the production learner-facing code is not behind the PR #99 merge. The stable alias returned HTTP 200 and rendered the NurseQuest landing page.
- The production deployment is not at the very latest documentation-only main SHA `416be282...`; no application code change is pending between production commit `85702c60...` and current main. Do not spend a production deployment solely to publish documentation changes.
- PRs #90/#91/#92 remain open and stacked/dirty. Their Foundations package mapping, clinical case importer, private answer-key overlays, boss-battle importer and supporting draft packages are not yet merged into main or imported to production. They require branch-chain reconciliation, exact-head CI and human review; do not force-merge.
- Security Advisor still reports 34 authenticated-callable SECURITY DEFINER functions and leaked-password protection disabled. Read-only catalog review found empty search_path settings and no anon execution; the exposed functions still require targeted API authorization tests. Three no-policy tables have no direct anon/authenticated table privileges.
- No live learner attempt, clinical review decision or production content import was performed in this checkpoint.
