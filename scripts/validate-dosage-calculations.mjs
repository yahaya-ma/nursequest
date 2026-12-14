import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function validateDosagePackage(pkg){
 const errors=[];
 const forbidden=new Set(["answer_key","answerKey","correct_answer","correctAnswer","scoring_rules","scoringRules"]);
 const inspect=(v,path="$")=>{if(!v||typeof v!=="object")return;for(const [k,x] of Object.entries(v)){if(forbidden.has(k))errors.push("Public dosage package contains private answer/scoring data at "+path+"."+k);inspect(x,path+"."+k);}};
 if(pkg?.status!=="draft"||pkg?.publish_status!=="not_published"||pkg?.clinical_review_status!=="not_submitted")errors.push("Dosage package must remain draft, not submitted and unpublished.");
 if(pkg?.world_slug!=="foundations-realm"||pkg?.region_slug!=="medication-safety-fundamentals"||pkg?.level_slug!=="dosage-calculation-foundations")errors.push("Dosage package must map to the approved Foundations medication-safety level.");
 if(typeof pkg?.clinical_safety_note!=="string"||!pkg.clinical_safety_note.toLowerCase().includes("fictional"))errors.push("A clear fictional-training safety boundary is required.");
 if(pkg?.review_requirements?.required_reviewers!==1)errors.push("Medication calculation content requires one qualified independent reviewer with medication-calculation competence.");
 if(!Array.isArray(pkg?.references)||pkg.references.length<2)errors.push("At least two authoritative references are required.");
 if(!Array.isArray(pkg?.questions)||pkg.questions.length<10)errors.push("Specialist dosage package requires at least ten questions.");
 const calcs=pkg.questions.filter(q=>q?.content_json?.question_format==="calculation");
 if(calcs.length<8)errors.push("Specialist dosage package requires at least eight calculation-format questions.");
 const slugs=new Set();
 for(const q of pkg?.questions??[]){
  if(!q.slug||slugs.has(q.slug))errors.push("Question slugs must be unique and non-empty.");
  slugs.add(q.slug);
  if(q.item_type!=="question"||q.is_required!==true)errors.push(q.slug+": every scored item must be a required question.");
  if(!q.content_json||q.content_json.schema_version!==1)errors.push(q.slug+": content schema version 1 is required.");
  if(!q.rationale||q.rationale.length<10)errors.push(q.slug+": clinical rationale is required.");
  if(!Array.isArray(q.reference_keys)||q.reference_keys.length===0)errors.push(q.slug+": reference keys are required.");
  for(const key of q.reference_keys??[])if(!pkg.references.some(r=>r.key===key))errors.push(q.slug+": unknown reference key "+key);
  if(q.content_json?.question_format==="calculation"){
   if(q.content_json.training_values_only!==true)errors.push(q.slug+": calculation values must be explicitly marked training-only.");
   if(typeof q.content_json.unit!=="string"||!q.content_json.unit.trim())errors.push(q.slug+": answer unit identifier is required.");
   if(typeof q.content_json.unit_label!=="string"||!q.content_json.unit_label.trim())errors.push(q.slug+": learner-visible answer unit label is required.");
   if(/patient|prescription|administer|give to/i.test(q.content_json.prompt??""))errors.push(q.slug+": numerical prompt must not imply a real patient order or administration instruction.");
  }
 }
 inspect(pkg);
 return errors;
}
async function main(){
 const path=resolve(process.argv[2]??"content/drafts/foundations-realm/medication-safety-fundamentals/dosage-calculation-foundations.json");
 try{const pkg=JSON.parse(await readFile(path,"utf8"));const errors=validateDosagePackage(pkg);if(errors.length){for(const e of errors)console.error("✖ "+e);process.exitCode=1;}else console.log("Specialist dosage draft valid: "+pkg.questions.length+" questions, "+pkg.questions.filter(q=>q.content_json.question_format==="calculation").length+" simulation-only calculation items. One qualified independent review and publication remain outstanding.");}
 catch(e){console.error("Unable to validate dosage package: "+String(e));process.exitCode=1;}
}
if(process.argv[1]&&resolve(process.argv[1])===resolve(fileURLToPath(import.meta.url)))await main();
