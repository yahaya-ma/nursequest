# NurseQuest MVP Pilot Plan

**Status:** Planned; not conducted.  
**Target:** 20–30 volunteer nursing learners across the approved pathways.  
**Duration:** Two weeks after all release gates are met.  
**Budget:** $0 / ₦0. No paid recruitment, analytics or testing service.

## 1. Preconditions — do not start before these are met

- The Foundations Realm content used in the pilot has been independently reviewed by appropriately qualified clinicians and published through the authenticated governance workflow.
- Medication content has one qualified independent reviewer with medication-calculation competence; no draft dosage calculation item is eligible for publication until specialist review and verification are complete.
- Live Supabase migrations, RLS, Auth and cross-user isolation tests are complete and documented.
- The production deployment is READY and normal signed-out browser access, signup, email confirmation, login, logout and session refresh work.
- Desktop responsive QA and real Android installation/offline tests pass.
- The clinical error-report mechanism works in production.
- A clear pilot support contact and incident escalation route are available.

If any precondition fails, postpone recruitment rather than exposing participants to an unverified build or unreviewed clinical content.

## 2. Recruitment and participant safeguards

Recruit 20–30 volunteers from nursing students, interns and newly qualified nurses where feasible. Participation is voluntary and may be stopped at any time without penalty.

Before onboarding, explain:
- NurseQuest is an educational tool, not clinical advice or proof of competence.
- Pilot feedback is used to improve usability and learning content.
- No patient-identifying information or real clinical records may be entered.
- What account and usage information is collected, why it is needed, who can access it, and how long it is retained.
- How to report a clinical content concern or withdraw from the pilot.

Use test accounts or pseudonymous participant codes in analysis. Do not collect sensitive health, patient, employment or academic records. Obtain any institutional or ethics approval required for the planned evaluation before recruitment.

## 3. Suggested participant tasks

1. Create an account, confirm email and complete onboarding.
2. Find The Foundations Realm and open the Vital Signs and Patient Assessment region.
3. Complete one reviewed lesson and its required questions.
4. Review explanations and locate personal progress.
5. Complete one reviewed fictional clinical case and its separate decision question.
6. Save a selected lesson for offline reading, switch to airplane mode, reopen it and return online.
7. Locate and use the clinical content report mechanism with a harmless test report.
8. Sign out and confirm protected learner pages require authentication.

Do not ask participants to perform clinical procedures on patients or use NurseQuest to make real patient-care decisions.

## 4. Measures to record

- Recruitment, consent and completion counts.
- Task success/failure and time-to-completion for key navigation tasks.
- Signup and onboarding completion rate.
- Lesson/quest completion and question-format errors.
- Participant-reported clarity of explanations and perceived usefulness.
- Confusing, misleading or inaccessible interface elements.
- PWA installation, offline lesson retrieval and sync expectations.
- Clinical content reports and severity classification.
- Optional short pre/post knowledge check using independently reviewed items; report learning signals descriptively and do not infer clinical competence.
- Optional 7-day return rate and reasons for non-return.

Use aggregate results and pseudonymous IDs. Do not publish identifiable participant quotations without separate permission.

## 5. Proposed acceptance gates

These are pilot usability targets, not clinical efficacy claims:
- At least 90% of participants who begin signup can complete onboarding without staff intervention.
- At least 80% can find and complete the assigned lesson/quest without a blocking defect.
- At least 80% can find their progress and lesson explanations.
- No unresolved critical security, privacy or clinical safety defect.
- No duplicate reward, cross-user data exposure or unauthorized content access.
- All clinical content concerns are triaged by a qualified reviewer before further use.
- Android install/offline failures are documented and resolved or clearly scoped before public launch.

Do not treat a small pilot as proof of improved competence, clinical outcomes or generalizable learning efficacy.

## 6. Stop conditions and incident response

Pause the affected feature or the entire pilot if any of the following occurs:
- Suspected clinical misinformation with potential for patient harm.
- Exposure of another learner's data, private answer keys or staff-only content.
- Unauthorized XP, coins, progression or role changes.
- Authentication bypass or account/session compromise.
- A serious accessibility barrier that prevents safe use.
- Repeated crashes or data loss affecting learner progress.

Preserve relevant technical evidence without copying patient or participant secrets into public issues. Notify the project owner and qualified clinical reviewer, triage severity, correct the defect, re-test and obtain approval before resuming.

## 7. Close-out

At the end of two weeks:
1. Summarize task completion, usability feedback, defects and content reports.
2. Separate clinical safety findings from ordinary usability suggestions.
3. Prioritize fixes by severity and likelihood of harm.
4. Re-test fixes on desktop and Android.
5. Update `PROJECT_STATUS.md`, `TESTING_CHECKLIST.md` and `CHANGELOG.md`.
6. Decide whether to extend the pilot, run a second pilot or prepare a public launch review.

**Pilot is complete only after real participants have completed the planned tasks and the findings and resulting actions are documented.**
