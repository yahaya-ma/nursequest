# NurseQuest — Master Product Blueprint

> Imported from `NurseQuest_Master_Product_Blueprint_Updated.docx` on 2026-12-08. This attachment identifies itself as a consolidated reconstruction of previously approved decisions; reconcile against any more detailed original source supplied later.

# NURSEQUEST

## Master Product Blueprint

Product vision • Approved scope • Architecture • Roadmap • Delivery rules

Working source of truth for NurseQuest development

## Document purpose and authority

This document consolidates the NurseQuest product decisions and development constraints established in the project-planning conversation. It is the working product source of truth for implementation. If a later request appears to conflict with an approved decision here, pause and identify the conflict rather than silently changing scope. Record any explicitly approved change in DECISIONS.md.

The earlier in-chat blueprint was not available as a separately downloadable file in this conversation. This attachment is a consolidated reconstruction of the approved blueprint from the recorded decisions and handoff details; it should be treated as the project’s baseline and reconciled against any more detailed source material the owner later supplies.

## 1. Product identity and vision

Product name: NurseQuest

Positioning: The Nursing Skills Academy

Tagline: “Every challenge makes you a better nurse.”

NurseQuest is a gamified nursing education and clinical-learning platform inspired by the engagement model of Duolingo. It should make users want to return because learning feels interactive, rewarding, and progressively challenging—not because the product simply presents long blocks of formal study material.

The product aims to strengthen nursing knowledge retention, clinical reasoning, medication safety, patient assessment, professional confidence, and the ability to apply knowledge to realistic clinical situations.

Audience: nursing students and qualified nurses, including intern nurses, newly qualified nurses, and experienced registered nurses. The product should support different experience levels without assuming that every user has the same learning needs.

## 2. Product experience and learning model

Platform: mobile-first web application, designed to be installable as a Progressive Web App (PWA).

Learning architecture: Worlds → Regions → Levels → Quests.

Onboarding should let a learner select an initial pathway: Nursing Students, Intern Nurses, Newly Qualified Nurses, or Experienced Nurses. The initial choice personalizes the starting point; it must not prevent users from exploring other pathways and content.

Companion character: Nori. Nori should have a recognizable, consistent visual identity and a friendly, professional nursing presence.

Nori can provide contextual greetings, encouragement, brief tips, and celebration moments using predefined messages in the MVP. An AI-powered tutor/companion is a later feature, not an MVP dependency.

## 3. Planned learning worlds

The Foundations Realm

The Clinical Skills Realm

The Pharmacology Kingdom

The Medical-Surgical Territory

The Maternal & Child Realm

The Emergency Arena

The Professional Practice World

The Mastery Realm

## 4. MVP scope: The Foundations Realm

The MVP must launch with one coherent, high-quality learning world rather than many shallow or empty worlds. The first release is The Foundations Realm, containing four regions:

Vital Signs and Patient Assessment

Infection Prevention and Control

Basic Nursing Procedures

Medication Safety Fundamentals

Initial content target:

12–16 levels.

60–100 clinically reviewed questions.

8–10 clinical case challenges.

At least five genuinely distinct interactive question formats.

One boss battle.

These are content targets, not permission to publish incomplete or placeholder material. Quality, accuracy, explanations, and review take priority over hitting a numerical target.

## 5. Learning formats and lesson design

Single-answer multiple choice.

Multiple-select questions.

True/false.

Matching.

Ordering or sequencing.

Numeric calculations.

Clinical case scenarios and decision challenges.

Image identification.

Audio recognition may be considered later.

A learning interaction should explain why an answer is correct and, where useful, why alternatives are incorrect. Clinical cases should test application and prioritization rather than trivia alone.

## 6. Gamification and mastery

Experience points (XP) and coins.

Achievements and badges.

Level progression and unlocking.

Daily missions.

Learning streaks and streak freezes.

Boss battles.

Topic mastery and personalized revision recommendations.

Spaced repetition and review of weak areas.

XP and other reward changes must be recorded through server-validated transactions or ledgers. Never trust a client-side balance or allow a client to award itself arbitrary XP. Coins should primarily support cosmetic or low-risk rewards in the MVP.

Mastery must be based on evidence across varied questions, question formats, repeated attempts, application tasks, and retention over time. Repeatedly answering the same item must not create a false mastery signal.

Keep three concepts distinct: theoretical knowledge learned, a procedure studied in the app, and a procedure formally assessed by a qualified clinical assessor. A game score or in-app completion badge must never be represented as proof of clinical competence.

## 7. Core application screens

Welcome and onboarding.

Pathway selection and any appropriate diagnostic assessment.

Learner dashboard.

World and learning map.

Region overview and level introduction.

Lesson player and question interactions.

Results, explanations, and rewards.

Play Arena and daily missions.

Achievements and progress/mastery dashboard.

Profile and settings.

Administrative content management interface.

A simple primary mobile navigation can use Learn, Play, Progress/League, and Profile. The exact visual design should be validated during Phase 1.

## 8. Clinical governance, accuracy, and safety

Clinical accuracy is a release requirement, not a later enhancement. Use authoritative, current references and identify the jurisdiction where recommendations or protocols differ. Nigerian and NMCN-relevant context may be supported while clearly distinguishing it from other jurisdictions.

Medication dosages, emergency protocols, resuscitation, and invasive procedures require especially careful source verification and qualified review. Every published clinical lesson should have traceable references and a documented review status.

Required content lifecycle: Draft → Reviewed → Published. AI must never auto-approve or publish clinical content.

NurseQuest is an educational resource. It does not replace clinical supervision, institutional/facility protocols, professional judgment, or formal competency assessment. Provide a clear mechanism for users to report potentially unsafe or inaccurate content.

## 9. Content administration

Build an administrative interface for authorized content editors/reviewers to create and edit worlds, regions, levels, lessons, questions, options, explanations, images, clinical cases, references, review records, and publication status. Preserve version history or an equivalent audit trail so published content can be corrected and retired responsibly.

## 10. Technology direction and budget

Next.js, React, and TypeScript.

Tailwind CSS for styling.

Supabase for PostgreSQL database, authentication, and storage.

GitHub for source control.

Vercel free tier for initial deployment, subject to current free-tier limits and terms.

PWA manifest and service-worker capabilities for installability and later offline support.

Approved budget: $0 / ₦0.

Do not introduce paid APIs, paid subscriptions, hosting upgrades, domain purchases, paid design tools, or paid Android packaging without first explaining the exact cost and obtaining explicit approval. No paid upgrade is authorized. Begin with a free deployment URL and a PWA; APK packaging is not a launch dependency.

Maintain a separate NurseQuest repository and codebase from MedSurg Mentor. Reuse relevant technical knowledge where appropriate, but do not mix the projects or copy unverified code.

## 11. Architecture and data responsibilities

Users, profiles, preferences, and learning pathways.

Worlds, regions, levels, lessons, and learning content.

Questions, options, explanations, media, and clinical references.

Learning sessions, attempts, and submitted answers.

User progress, topic mastery, and spaced-repetition schedules.

XP/coin transactions, achievements, streaks, and daily missions.

Content reviews, versions, reviewer records, and publication state.

Use clear feature boundaries and reusable components. Apply Supabase Row Level Security to user-owned data. Enforce authorization and validate progression/reward mutations on trusted server-side code. Do not expose service-role secrets to the browser. Design for future extension without building excluded future features into the MVP.

Suggested code organization: routes/app shell; shared components; feature modules for onboarding, learning paths, lesson player, question engine, clinical cases, XP, streaks, mastery, and achievements; content schemas/validators/seed data; shared libraries for Supabase, offline support, analytics, and security; types; and public assets.

## 12. Features deliberately outside the MVP

AI Nori tutor.

Multiplayer and friend challenges.

Global leagues and leaderboards.

Advanced virtual-patient simulation.

Interactive 3D anatomy.

Voice recognition.

Specialty certifications.

Institution dashboards.

Paid subscriptions and payment processing.

Keep future extensibility in mind, but do not let these features delay the first complete, tested learning journey.

## 13. Development roadmap

### Phase 0 — Project Initialization

Create or verify a separate NurseQuest repository.

Inspect the available development environment and existing files before changing anything.

Create the project documentation set.

Initialize Next.js with TypeScript and configure Tailwind.

Connect Supabase and configure environment variables safely.

Deploy an initial working application.

Verify repository, build, database connection, and deployment.

### Phase 1 — Design System and Application Foundation

Establish identity, logo direction, colors, typography, and reusable design components.

Build responsive app shell, navigation, and Nori assets.

Implement onboarding, authentication, profiles, and dashboard.

Verify mobile layout, navigation, authentication, and profile persistence.

### Phase 2 — Learning Engine

Implement worlds, regions, levels, and learning map.

Build lesson player and reusable question engine.

Implement initial formats such as MCQ, matching, and ordering.

Add feedback, explanations, completion, and database persistence.

Verify answer evaluation, results, and progress persistence.

### Phase 3 — Gamification

Implement server-validated XP and coin ledgers.

Add achievements, unlocking, daily missions, streaks/freezes, and mastery.

Add Nori feedback and appropriate animations.

Verify duplicate prevention, progression, streak persistence, and mastery logic.

### Phase 4 — Educational Content

Develop the Foundations Realm curriculum and learning objectives.

Create lessons, questions, explanations, clinical cases, and visuals.

Attach authoritative references and qualified review records.

Publish only approved content; do not use placeholders as published lessons.

### Phase 5 — Progress and Retention

Build performance and topic-mastery dashboards.

Add spaced repetition, weakness identification, learning history, and recommendations.

Measure whether users retain and apply knowledge, not only whether they complete lessons.

### Phase 6 — PWA and Offline Support

Implement manifest, icons, service worker, and installability.

Add offline application shell and selected downloadable learning content.

Persist offline progress and implement safe synchronization/conflict handling.

Verify no lost progress or duplicate reward transactions.

### Phase 7 — Quality Assurance

Run type checks, lint, and production builds.

Test authentication, authorization, RLS, question evaluation, rewards, and persistence.

Test offline behavior, responsive layouts, and a real Android device.

Complete clinical review and resolve critical issues before release.

### Phase 8 — Pilot and Launch

Conduct personal testing.

Run a closed pilot with approximately 20–30 learners.

Collect structured feedback, fix issues, and review product metrics.

Expand to approximately 100–200 learners before considering public launch.

## 14. Success measures

Track Day 1/7/30 retention, weekly active learners, lessons per learner, completion and abandonment, knowledge retention, mastery improvement, repeated incorrect answers, satisfaction, and clinical error reports. The north-star outcome is weekly active learners demonstrating measurable improvement in knowledge retention and clinical reasoning.

## 15. Mandatory development and collaboration rules

Inspect the repository, files, dependencies, current architecture, and database before coding. Never assume something is absent without checking.

Work in small, complete milestones. Verify each milestone before moving to the next.

Do not repeat completed work or rebuild functioning components unnecessarily.

Preserve existing work; inspect dependencies before overwriting or deleting anything.

Do not silently change approved product scope, architecture, or decisions. Explain conflicts and obtain approval when a genuine product decision is required.

Code written is not a completed feature. Verify actual behavior with appropriate tests.

Keep the application deployable. Commit stable milestones to GitHub.

Avoid overengineering and large unverified code dumps. Build a working vertical slice and expand systematically.

Explain genuine blockers and any potential cost immediately. Do not spend money without explicit approval.

Make routine engineering decisions independently. Ask the owner only for real product decisions, external permissions, clinical judgment, irreversible actions, or spending approval.

Communicate concisely: what was implemented, what was tested, test results, outstanding issues, and the next single action.

## 16. Required project documentation and status control

MASTER_BLUEPRINT.md — approved product direction and scope.

PRODUCT_REQUIREMENTS.md — functional and non-functional requirements.

DEVELOPMENT_ROADMAP.md — phases and milestones.

ARCHITECTURE.md — application structure and technical boundaries.

DATABASE_SCHEMA.md — tables, relationships, and security model.

CONTENT_STANDARDS.md — educational quality, references, review, and publishing rules.

TESTING_CHECKLIST.md — repeatable verification requirements.

CHANGELOG.md — significant implementation changes.

PROJECT_STATUS.md — current verified state and next action.

DECISIONS.md — dated record of approved decisions and changes.

After every significant milestone, update PROJECT_STATUS.md with the current phase/milestone, completed and verified work, in-progress work, outstanding tasks, known issues, approved and actual budget, next single action, and last verified commit hash.

## 17. Initial execution instruction

Begin in implementation mode with Phase 0. First inspect the available development environment and GitHub/repository state, then report what already exists and what is genuinely missing. Establish the documentation and separate codebase before building application features. Do not restart planning, re-propose the product, or write application features on unverified assumptions.

Build it once, build it properly, verify everything, and maintain a clear record of progress.

## 18. Cost-Conscious Development and Phased Integration Strategy

NurseQuest must be developed using a zero-cost-first strategy. The currently approved development budget is $0 / ₦0. The MVP must be genuinely usable, testable, and valuable without depending on paid AI services, email providers, payment gateways, external APIs, premium analytics, or other paid integrations.

### 18.1 Three feature classifications

Every proposed feature and integration must be classified before implementation:

BUILD NOW: Implement as a working feature using available free resources. The feature must function without a paid external service.

PREPARE FOR LATER: Design modular interfaces, data structures, and integration points where justified, but do not activate or depend on a paid service.

DEFER: Do not implement in the MVP when the feature is nonessential, creates avoidable complexity, or requires funding.

### 18.2 AI and intelligent features

AI is optional for the MVP, not a launch requirement. Nori must provide a complete useful experience through predefined messages, contextual rules, and ordinary application logic. Personalised learning recommendations should initially use transparent rule-based logic where practical. Question banks, explanations, and clinical cases must be authored and clinically reviewed; AI-generated content must never bypass clinical review.

AI may be integrated during initial development only if its actual usage is verified as genuinely free, with no unexpected billing, mandatory paid plan, or unsustainable trial-credit dependency. Otherwise, document the future AI capability and its integration boundary, then defer activation until funding is available.

### 18.3 External services and future integrations

Email delivery, payment processing, paid analytics, premium APIs, advanced notification services, and other external integrations must not become dependencies of the MVP if they introduce costs. Where useful, prepare clean integration boundaries so a future provider can be connected without rewriting core application features. Do not build elaborate abstractions for speculative integrations.

### 18.4 Security is not deferred

Essential security engineering must be implemented from the beginning using available free resources. This includes secure authentication, authorization, appropriate database access controls and Row Level Security, server-side validation, secret management, input validation, and safe handling of user data. Deferring paid security products does not justify deferring fundamental security controls.

### 18.5 Cost approval and sustainability checks

Before proposing any service that could incur a cost, document its pricing, usage limits, billing requirements, credit-card requirements, free-tier conditions, and viable free alternatives. Obtain the owner's explicit approval before enabling paid usage, upgrading a plan, or committing to a recurring charge. A free trial, promotional credit, or temporary allowance is not automatically a sustainable free solution.

Maintain a deferred-integrations register in project documentation. For each deferred item, record its purpose, why it is not in the MVP, the integration boundary or preparation required, likely cost/billing dependency if known, and the condition for reconsideration.

### 18.6 Acceptance principle

The MVP must remain useful and operational if no paid integration is ever activated. Build the core product experience first; add intelligence and external services incrementally when funding, verified economics, and user value justify them.
