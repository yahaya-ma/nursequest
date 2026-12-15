import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validateDosagePackage } from "../../scripts/validate-dosage-calculations.mjs";
const source=JSON.parse(await readFile(resolve("content/drafts/foundations-realm/medication-safety-fundamentals/dosage-calculation-foundations.json"),"utf8"));
test("specialist dosage package meets the simulation-only draft contract",()=>{
 assert.deepEqual(validateDosagePackage(source),[]);
 assert.equal(source.questions.filter(q=>q.content_json.question_format==="calculation").length,10);
 assert.equal(source.review_requirements.required_reviewers,1);
 assert.equal(source.publish_status,"not_published");
});
test("rejects dosage packages that violate the approved one-qualified-reviewer policy",()=>{
 const c=structuredClone(source);c.review_requirements.required_reviewers=2;
 assert.ok(validateDosagePackage(c).some(e=>e.includes("one qualified independent reviewer")));
});
test("rejects calculation questions without unit metadata or simulation boundary",()=>{
 const c=structuredClone(source);const q=c.questions.find(q=>q.content_json.question_format==="calculation");
 delete q.content_json.unit_label;q.content_json.training_values_only=false;
 const e=validateDosagePackage(c).join("\n");
 assert.match(e,/unit label is required/);assert.match(e,/training-only/);
});
test("rejects public answer keys and changed publication status",()=>{
 const c=structuredClone(source);c.questions[0].answer_key={answer:"a"};c.publish_status="published";
 const e=validateDosagePackage(c).join("\n");
 assert.match(e,/private answer\/scoring data/);assert.match(e,/must remain draft/);
});
