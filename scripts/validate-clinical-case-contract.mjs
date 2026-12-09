import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root=process.cwd();
const route=await readFile(join(root,"app/regions/[regionSlug]/levels/[levelSlug]/quests/[questSlug]/page.tsx"),"utf8");
const player=await readFile(join(root,"app/quests/quest-player.tsx"),"utf8");
const contract=await readFile(join(root,"docs/QUESTION_CONTENT_CONTRACT.md"),"utf8");
const errors=[];
const checks=[
  [route.includes('"clinical_case"'),"Published clinical_case items must be included in the quest query"],
  [route.includes('item.item_type !== "clinical_case"'),"Route must explicitly accept the clinical_case item type"],
  [route.includes("case_summary")&&route.includes("assessment_findings"),"Route must map only the structured case brief fields"],
  [!route.includes("question_answer_keys"),"Learner route must not query private answer keys"],
  [player.includes('itemType: "lesson" | "question" | "clinical_case"'),"Player item type must include clinical_case"],
  [player.includes('item.itemType === "clinical_case"'),"Player must render clinical_case items separately from scored questions"],
  [player.includes("case_safety_note")&&player.includes("assessment_findings"),"Player must render the case safety note and assessment findings"],
  [player.includes('["mcq", "true_false", "multiple_select", "matching", "ordering", "calculation", "image_identification"]'),"Clinical-case must not be added to the enabled scored question formats"],
  [contract.includes("Case decision points must be authored as separate required")&&contract.includes("branching, partial credit or sequential state"),"Contract must define case bundles and evaluator limitations"]
];
for(const [ok,message] of checks) if(!ok) errors.push(message);
if(errors.length){for(const error of errors) console.error("✖ "+error);process.exitCode=1;}
else console.log("Clinical case bundle contract passed: published brief retrieval, learner-safe fields, separate rendering, and existing-evaluator-only decision points verified.");
