import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const manifestPath=resolve("content/import-maps/foundations-realm.json");
const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
const errors=[];
const seenProduction=new Set();
let lessons=0,standaloneQuestions=0,caseBriefs=0,caseQuestions=0,bossPackages=0;
const forbidden=new Set(["answer_key","answerKey","correct_answer","correctAnswer","scoring_rules","scoringRules"]);
function inspect(value,path,file) {
 if(!value||typeof value!=="object") return;
 for(const [key,child] of Object.entries(value)) {
  if(forbidden.has(key)) errors.push(file+": public package contains private key "+path+"."+key);
  inspect(child,path+"."+key,file);
 }
}
if(manifest.level_packages.length!==12) errors.push("Import map must contain exactly 12 level packages.");
if(manifest.case_packages.length!==8) errors.push("Import map must contain exactly eight case packages.");
for(const entry of manifest.level_packages) {
 const file=entry.package_path;
 try {
  const pkg=JSON.parse(await readFile(resolve(file),"utf8"));
  if(pkg.world_slug!==manifest.world_slug||pkg.level_slug!==entry.package_level_slug||pkg.region_slug!==entry.production_region_slug)
   errors.push(file+": package curriculum metadata does not match import map.");
  if(entry.package_level_slug!==entry.production_level_slug && !(entry.package_level_slug==="purpose-of-patient-assessment"&&entry.production_level_slug==="vital-signs-patient-assessment"))
   errors.push(file+": unapproved package-to-production slug alias.");
  const key=entry.production_region_slug+"/"+entry.production_level_slug;
  if(seenProduction.has(key)) errors.push(file+": duplicate production level mapping.");
  seenProduction.add(key);
  if(!pkg.lesson||pkg.lesson.item_type!=="lesson") errors.push(file+": missing lesson.");
  if(!Array.isArray(pkg.questions)||pkg.questions.length<5) errors.push(file+": fewer than five questions.");
  if((pkg.review_requirements?.required_reviewers??0)!==(entry.required_reviewers??1)) errors.push(file+": reviewer minimum differs from import map.");
  lessons++;
  standaloneQuestions+=pkg.questions?.length??0;
  inspect(pkg,"$",file);
 } catch(error) { errors.push(file+": "+String(error)); }
}
for(const entry of manifest.case_packages) {
 const file=entry.package_path;
 try {
  const pkg=JSON.parse(await readFile(resolve(file),"utf8"));
  if(pkg.world_slug!==manifest.world_slug||pkg.region_slug!==entry.production_region_slug) errors.push(file+": case region differs from import map.");
  const destination=manifest.level_packages.find((level)=>
   level.production_region_slug===entry.production_region_slug&&
   level.production_level_slug===entry.production_level_slug
  );
  if(!entry.production_level_slug||!destination) errors.push(file+": case must map to an explicitly declared production level in the same region.");
  if(!pkg.case_brief||pkg.case_brief.item_type!=="clinical_case") errors.push(file+": missing non-scored case brief.");
  if(!Array.isArray(pkg.decision_points)||pkg.decision_points.length<1) errors.push(file+": missing separate scored decision points.");
  if((pkg.review_requirements?.required_reviewers??0)!==entry.required_reviewers) errors.push(file+": reviewer minimum differs from import map.");
  if((pkg.review_requirements?.required_reviewers??1)!==1) errors.push(file+": all packages must follow the approved one-qualified-reviewer policy.");
  caseBriefs++;
  caseQuestions+=pkg.decision_points?.length??0;
  inspect(pkg,"$",file);
 } catch(error) { errors.push(file+": "+String(error)); }
}
if(!Array.isArray(manifest.boss_battle_packages)||manifest.boss_battle_packages.length!==1)
 errors.push("Import map must contain exactly one standalone boss battle package.");
for(const entry of manifest.boss_battle_packages??[]) {
 const file=entry.package_path;
 try {
  const pkg=JSON.parse(await readFile(resolve(file),"utf8"));
  if(pkg.world_slug!==manifest.world_slug||pkg.boss_slug!==entry.boss_slug||
     pkg.production_region_slug!==entry.production_region_slug||
     pkg.production_level_slug!==entry.production_level_slug)
   errors.push(file+": boss package metadata does not match the boss import map.");
  const level=manifest.level_packages.find(level=>
   level.production_region_slug===entry.production_region_slug&&
   level.production_level_slug===entry.production_level_slug
  );
  if(!level) errors.push(file+": boss must map to an explicitly declared production level.");
  if(entry.quest_strategy!=="create-distinct-boss-battle")
   errors.push(file+": boss quest must be created separately, never reuse the regular level quest.");
  if(pkg.quest_type!=="boss_battle"||!pkg.lesson||!Array.isArray(pkg.questions)||pkg.questions.length<8)
   errors.push(file+": boss package requires a boss_battle type, briefing lesson and at least eight questions.");
  if(pkg.status!=="draft"||pkg.publish_status!=="not_published"||pkg.clinical_review_status!=="not_submitted")
   errors.push(file+": boss package must remain draft, not submitted and unpublished.");
  if((pkg.review_requirements?.required_reviewers??0)!==entry.required_reviewers)
   errors.push(file+": boss reviewer minimum differs from import map.");
  bossPackages++;
  inspect(pkg,"$",file);
 } catch(error) { errors.push(file+": "+String(error)); }
}
if(errors.length) { for(const error of errors) console.error("✖ "+error); process.exitCode=1; }
else console.log("Foundations import map valid: "+lessons+" lessons, "+standaloneQuestions+" standalone questions, "+caseBriefs+" non-scored cases, "+caseQuestions+" separate case decision questions, "+bossPackages+" standalone boss battles. All remain draft; private answer keys are intentionally absent.");
