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

- This milestone does not create learning sessions; the submission RPC supports a null session.
- It does not mark quests/levels complete, unlock progression, award coins, or complete all daily missions.
- It does not establish topic mastery or schedule spaced repetition.
- Clinical cases are not rendered as questions in this initial player.
- No clinical content is authored or published by this implementation.
- Game results are learning feedback, not proof of procedural competence.
