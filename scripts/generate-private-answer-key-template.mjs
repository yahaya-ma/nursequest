import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const packagePath=process.argv[2];
if(!packagePath) {
  console.error("Usage: node scripts/generate-private-answer-key-template.mjs <package-json-path>");
  process.exit(2);
}
const pkg=JSON.parse(await readFile(resolve(packagePath),"utf8"));
const records=Array.isArray(pkg.questions)?pkg.questions:pkg.decision_points;
if(!Array.isArray(records)||records.length===0) {
  console.error("Package must contain questions or decision_points.");
  process.exit(1);
}
const answer_keys={};
for(const record of records) {
  if(typeof record.slug!=="string"||!record.slug) throw new Error("Every scored item needs a slug.");
  if(Object.hasOwn(answer_keys,record.slug)) throw new Error("Duplicate scored-item slug: "+record.slug);
  answer_keys[record.slug]={answer_key:{},scoring_rules:{}};
}
process.stdout.write(JSON.stringify({
  schema_version:1,
  package_slug:pkg.level_slug??pkg.case_slug,
  warning:"TEMPLATE ONLY. Every answer_key must be authored and clinically verified by qualified humans. Empty keys are intentionally rejected by the importer.",
  answer_keys
},null,2)+"\n");
