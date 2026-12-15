# Product Requirements — NurseQuest

**Authority:** Reconciled against `MASTER_BLUEPRINT.md`, imported 2026-12-08.

## Product identity
- Name: NurseQuest
- Positioning: The Nursing Skills Academy
- Tagline: Every challenge makes you a better nurse.
- Companion: Nori; predefined contextual messages in MVP, AI companion deferred.

## Audience and pathways
Nursing Students; Intern Nurses; Newly Qualified Nurses; Experienced Nurses. Initial pathway personalizes onboarding but does not restrict access to other content.

## Learning structure
Worlds → Regions → Levels → Quests.

## Planned worlds
1. The Foundations Realm
2. The Clinical Skills Realm
3. The Pharmacology Kingdom
4. The Medical-Surgical Territory
5. The Maternal & Child Realm
6. The Emergency Arena
7. The Professional Practice World
8. The Mastery Realm

## MVP: The Foundations Realm
Regions:
1. Vital Signs and Patient Assessment
2. Infection Prevention and Control
3. Basic Nursing Procedures
4. Medication Safety Fundamentals

Content targets: 12–16 levels; 60–100 clinically reviewed questions; 8–10 clinical case challenges; at least five genuinely distinct interactive question formats; one boss battle. Quality and review take priority over numerical targets.

Question formats: single-answer MCQ, multiple-select, true/false, matching, ordering/sequencing, numeric calculations, clinical case/decision challenges and image identification. Audio recognition is later/optional.

## Core screens
Welcome/onboarding; pathway selection and appropriate diagnostic assessment; learner dashboard; world/learning map; region overview and level introduction; lesson player; results/explanations/rewards; Play Arena and daily missions; achievements and progress/mastery; profile/settings; administrative content management.

## Learning, progression and mastery
XP, coins, achievements/badges, level unlocking, daily missions, streaks/freezes, boss battles, topic mastery, personalized revision and spaced repetition. Rewards must be recorded through server-validated transactions/ledgers. Mastery requires evidence across varied items, formats, attempts, application and retention; repetition of one item cannot establish mastery. Distinguish theoretical knowledge, a procedure studied in-app and a procedure formally assessed by a qualified clinical assessor. Game scores are not proof of clinical competence.

## Clinical governance
Use authoritative, current, traceable references and identify jurisdiction-specific differences. Apply heightened scrutiny to medication dosages, emergency/resuscitation protocols and invasive procedures. Content lifecycle: Draft → Reviewed → Published. AI must never approve or publish clinical content. Provide a clinical error-reporting mechanism. NurseQuest does not replace supervision, professional judgment, facility protocols or formal competency assessment.

## Content administration
Authorized editors/reviewers manage worlds, regions, levels, lessons, questions, options, explanations, media, cases, references, review records and publication status. Maintain version history/audit trail for corrections and retirement.

## Security and data
Supabase PostgreSQL/Auth/Storage; RLS for user-owned data; server-side authorization and validation for rewards/progression; never expose service-role secrets in the browser; validate untrusted input and uploaded data.

## MVP exclusions
AI Nori, multiplayer/friend challenges, global leagues/leaderboards, advanced virtual-patient simulation, interactive 3D anatomy, voice recognition, specialty certifications, institution dashboards, subscriptions and payment processing.

## Platform and budget
Mobile-first web/PWA; Next.js, React, TypeScript, Tailwind, Supabase, GitHub and Vercel free tier. Approved budget $0 / ₦0. No paid service, subscription, upgrade, domain, API or paid packaging without explicit prior approval.


## Learner profile and onboarding
- Account creation remains intentionally short: display name, email and password.
- First-run onboarding captures the learner pathway and offers optional country, institution, study year or nursing-experience range, topic interests and learning goals.
- Users can skip optional fields and edit them later from My Nursing Journey.
- Profile progress details link to the existing Progress screen rather than duplicating a second source of truth for XP, streaks, achievements and mastery.
- Do not collect date of birth, home address, phone number or professional registration number for MVP profile personalization.
- Profile data is learner-editable and never grants clinical or staff authorization.
