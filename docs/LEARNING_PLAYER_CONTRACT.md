# Learning Player Contract

**Status:** Initial learner-player implementation contract. This is not clinical approval or permission to publish content.

## Learner route and access

- Quest routes are nested under the published region and level: `/regions/[regionSlug]/levels/[levelSlug]/quests/[questSlug]`.
- Authentication and completed onboarding are required.
- The route resolves only published region, level, quest, content item and content version records.
- The server selects only learner-facing fields from `content_json`. It never selects `question_answer_keys`.
- The latest published version is displayed. Published content remains immutable under the database trigger.

## Supported interactions in this milestone

- Lesson text: title/heading, body and ordered sections with heading/body.
- Single-answer MCQ and true/false: options with stable IDs and visible labels.
- Multiple-select: checkbox selection submits an array of stable option IDs.
- Matching: each left item is paired with one right-option ID; submission is blocked until every left item has a selection.
- Ordering: learners reorder stable item IDs using accessible up/down controls; the displayed sequence is submitted.
- Calculation: numeric input submits a finite number and the exact configured unit ID. No client-side conversion or tolerance is applied.
- The learner submits an option ID. The server action validates identifiers and input bounds, confirms the authenticated session, and calls `submit_question_attempt`.
- Correctness and XP are taken only from the server function response. The browser cannot set score, correctness or rewards.
- The same question remains locked after a successful response in the current player view. A failed network submission can be retried with a new idempotency UUID.
- The database has tested server evaluators for all six formats exposed by the player. Browser interactions submit structured JSON responses through the same authenticated server action; correctness and XP remain server-derived.
- Clinical-case and image-identification formats remain disabled at the database evaluator level as well as in the player.

## Explicit limitations

- Authenticated learners create or resume one active session per quest. Every submitted question attempt must belong to that learner-owned, in-progress session.
- Quest completion requires at least one submitted attempt for every required question's latest published version in the active session. Incorrect answers count as attempts; correctness is feedback, not a completion gate.
- Completed quests award a fixed 10 XP bonus once per quest. Repeated completion cannot duplicate the reward, and completed quests cannot be replayed for repeat XP.
- A level completes only when every published quest in that level is complete. The next published level in the same region is then unlocked.
- The player restores submitted-question feedback when a learner resumes an active session.
- It does not establish topic mastery or schedule spaced repetition.
- Clinical cases are not rendered as questions in this initial player.
- No clinical content is authored or published by this implementation.
- Game results are learning feedback, not proof of procedural competence.


## Session and completion lifecycle (PR #16)

- The quest player starts or resumes a session through the authenticated `start_quest_session` function. A partial unique index allows only one active session per learner and quest.
- Session creation verifies the published world → region → level → quest path and checks that the previous published level in the region is complete.
- The question submission RPC now requires a non-null session ID; `question_attempts.session_id` is non-nullable. The database verifies session ownership, quest association and `in_progress` status.
- The player reloads prior attempts for the resumed session and prevents already-submitted questions from being answered again in that session.
- Completion is server-validated against all required questions' latest published versions. It does not require correct answers; the learner receives feedback and may review explanations.
- Quest completion and the 10 XP completion bonus are idempotent. Level completion and the next-level unlock are calculated server-side.
- Clinical-case and image-identification formats remain disabled. No clinical content is published by this milestone.
- CI uses temporary PostgreSQL and does not constitute live Supabase verification.


## Spaced-review player (PR #19)

- The authenticated `/review` queue lists only the learner's due review items.
- A review route starts/resumes a distinct review session tied to exactly one scheduled content item.
- The shared question player supports review mode without invoking quest completion.
- Review attempts are scored server-side but do not award per-attempt XP. Completing the review awards 5 XP once and reschedules the item.
- Correct review doubles the interval up to 60 days; incorrect review resets to one day and increments lapse count.
- The daily review mission completes only after the server validates a completed review session; it awards 5 coins once per learner-local day.
- The review session cannot be used to answer another item in the same quest or complete the quest itself.


## Structured clinical case briefs

- The quest route now retrieves published `clinical_case` content items in addition to lessons and questions.
- The player renders a case title, summary, non-identifying patient context, presenting concern, relevant history, and labelled assessment findings.
- A case brief is contextual teaching material, not a scored assessment and does not award XP.
- Case decision points are separate required question items in the same quest and use existing tested evaluators. The dedicated `clinical_case` question evaluator remains disabled; branching/adaptive cases and partial credit are not supported.
- Only published learner-facing fields are selected. Private answer keys remain server-only.
- No case content has been clinically reviewed or published as part of this implementation.
