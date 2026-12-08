# Clinical content drafts

This directory contains learner-visible draft lesson/question content and source metadata only.

**Never commit private answer keys, scoring rules, reviewer notes containing confidential information, or production learner data to this public repository.** Private answer keys and scoring rules belong in the protected Supabase `question_answer_keys` table and are created through the authenticated content workbench.

Every package must:
- remain marked draft and not published;
- cite authoritative sources and identify jurisdiction;
- include a clinical rationale and learner-facing explanation;
- use only implemented question formats;
- pass `npm run validate:content-drafts`;
- complete independent clinical review and explicit publisher release before learners can access it.

Automated validation checks structure and public/private field separation. It does not establish clinical accuracy or approval.
