# Decisions Log

## 2026-12-08 — Separate codebase
**Decision:** NurseQuest will use an independent repository and application configuration, separate from MedSurg Mentor.  
**Reason:** Explicit product requirement and data/code isolation.

## 2026-12-08 — No paid services
**Decision:** Maintain a $0 / ₦0 budget.  
**Reason:** Explicit approved budget. Free tiers only; no paid upgrades or usage without explicit approval.

## 2026-12-08 — Master Blueprint import gate
**Decision:** Do not reconstruct or silently replace the canonical Master Product Blueprint.  
**Reason:** The exact source file was not discoverable in the files exposed to this session. The project brief is recorded provisionally, and the canonical document must be imported unchanged before source-of-truth verification is marked complete.

## 2026-12-08 — Imported updated Master Product Blueprint
**Decision:** Use `docs/MASTER_BLUEPRINT.md` as the working product source of truth, imported from the owner's uploaded `NurseQuest_Master_Product_Blueprint_Updated.docx`.  
**Qualification:** The source document itself says it is a consolidated reconstruction of prior approved decisions and should be reconciled against any more detailed original source later supplied. Preserve this caveat; do not describe it as an independently verified original.  
**Reason:** Owner explicitly supplied this file as the approved baseline for implementation.
