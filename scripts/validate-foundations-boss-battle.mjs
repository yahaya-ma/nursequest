import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function validateBossPackage(pkg) {
 const errors=[], forbidden=new Set(["answer_key","answerKey","correct_answer","correctAnswer","scoring_rules","scoringRules"]);
 const supported=new Set(["mcq","true_false","multiple_select","matching","ordering"]);
 const refs=new Set((pkg?.references??[]).map(r=>r?.key).filter(v=>typeof v==="string"));
 const inspect=(v,p="$")=>{if(!v||typeof v!=="object")return;for(const [k,x] of Object.entries(v)){if(forbidden.has(k))errors.push("Public boss package contains private scoring field at "+p+"."+k);inspect(x,p+"."+k);}};
 if(pkg?.status!=="draft"||pkg?.publish_status!=="not_published"||pkg?.clinical_review_status!=="not_submitted")errors.push("Boss package must remain draft, not submitted and unpublished.");
 if(pkg?.world_slug!=="foundations-realm"||pkg?.quest_type!=="boss_battle")errors.push("Package must belong to Foundations Realm and declare quest_type boss_battle.");
 if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(pkg?.boss_slug??""))errors.push("A stable boss_slug is required.");
 if(!pkg?.production_region_slug||!pkg?.production_level_slug)errors.push("An explicit production region and level mapping is required.");
 if(pkg?.production_region_slug!==pkg?.region_slug||pkg?.production_level_slug!==pkg?.level_slug)errors.push("Package and production curriculum mappings must agree.");
 if(!Array.isArray(pkg?.references)||!pkg.references.length)errors.push("At least one clinical reference is required.");
 for(const r of pkg?.references??[]){if(!r.key||!r.title||!r.issuing_organization||!r.jurisdiction)errors.push("Every reference requires a key, title, issuing organization and jurisdiction.");try{if(new URL(r.source_url).protocol!=="https:")errors.push("Reference URLs must use HTTPS.");}catch{errors.push("Every reference requires a valid HTTPS URL.");}}
 if(!pkg?.lesson||pkg.lesson.item_type!=="lesson"||!pkg.lesson.content_json)errors.push("A boss briefing lesson is required.");
 else {if(!Array.isArray(pkg.lesson.reference_keys)||!pkg.lesson.reference_keys.length)errors.push("Boss briefing lesson needs reference keys.");for(const k of pkg.lesson.reference_keys??[])if(!refs.has(k))errors.push("Unknown briefing reference key: "+k);}
 if(!Array.isArray(pkg?.questions)||pkg.questions.length<8)errors.push("Boss battle requires at least eight scored questions.");
 const slugs=new Set(),sorts=new Set(),formats=new Set();
 for(const q of pkg?.questions??[]){if(!q.slug||slugs.has(q.slug))errors.push("Question slugs must be present and unique.");slugs.add(q.slug);if(!Number.isInteger(q.sort_order)||q.sort_order<2||sorts.has(q.sort_order))errors.push("Question sort orders must be unique integers beginning at 2.");sorts.add(q.sort_order);if(q.item_type!=="question"||q.is_required!==true)errors.push(q.slug+": every boss question must be required.");if(!q.rationale||q.rationale.length<10)errors.push(q.slug+": clinical rationale is required.");const c=q.content_json??{},f=c.question_format;formats.add(f);if(c.schema_version!==1||!supported.has(f))errors.push(q.slug+": unsupported or invalid question format.");if(!c.prompt||!c.explanation||c.explanation.length<10)errors.push(q.slug+": prompt and learner explanation are required.");if(!Array.isArray(q.reference_keys)||!q.reference_keys.length)errors.push(q.slug+": at least one reference is required.");for(const k of q.reference_keys??[])if(!refs.has(k))errors.push(q.slug+": unknown reference key "+k);const items=(a,label)=>{if(!Array.isArray(a)||a.length<2){errors.push(q.slug+": at least two "+label+" are required.");return;}const ids=a.map(x=>x?.id);if(ids.some(id=>typeof id!=="string"||!id)||new Set(ids).size!==ids.length||a.some(x=>!x?.text))errors.push(q.slug+": "+label+" require unique IDs and non-empty text.");};if(["mcq","multiple_select"].includes(f))items(c.options,"options");if(f==="matching"){items(c.left_items,"left items");items(c.right_options,"right options");}if(f==="ordering")items(c.items,"ordering items");}
 for(const f of ["mcq","multiple_select","true_false","matching","ordering"])if(!formats.has(f))errors.push("Boss battle must include the "+f+" question format.");
 if(pkg?.review_requirements?.required_reviewers!==1)errors.push("This non-medication draft boss package requires at least one independent reviewer.");
 inspect(pkg);return errors;
}
async function main(){const path=resolve(process.argv[2]??"content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json");try{const pkg=JSON.parse(await readFile(path,"utf8")),errors=validateBossPackage(pkg);if(errors.length){for(const e of errors)console.error("✖ "+e);process.exitCode=1;}else console.log("Foundations boss-battle package valid: "+pkg.questions.length+" required questions across five formats. Draft only; private answer keys and clinical review remain outstanding.");}catch(e){console.error("Unable to validate Foundations boss-battle package: "+String(e));process.exitCode=1;}}
if(process.argv[1]&&resolve(process.argv[1])===resolve(fileURLToPath(import.meta.url)))await main();
