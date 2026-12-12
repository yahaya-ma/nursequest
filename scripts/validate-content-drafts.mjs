import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { validateBossPackage } from "./validate-foundations-boss-battle.mjs";

const root=join(process.cwd(),"content","drafts");
const supported=new Set(["mcq","true_false","multiple_select","matching","ordering","calculation","image_identification"]);
const foundationRegions=new Set(["vital-signs-patient-assessment","infection-prevention-control","basic-nursing-procedures","medication-safety-fundamentals"]);
const foundationLevels=new Set(["purpose-of-patient-assessment","temperature-and-pulse","respiration-blood-pressure-and-oxygenation","principles-of-infection-prevention","hand-hygiene-and-ppe","aseptic-practice-and-waste-management","patient-identification-and-preparation","specimen-collection-fundamentals","documentation-and-patient-comfort","medication-safety-principles","medication-orders-and-checks","dosage-calculation-foundations"]);
const forbiddenKeys=new Set(["answer_key","answerKey","correct_answer","correctAnswer","scoring_rules","scoringRules"]);
const errors=[];
const packages=[];

async function walk(directory) {
  let entries;
  try { entries=await readdir(directory,{withFileTypes:true}); }
  catch { return []; }
  const files=[];
  for(const entry of entries) {
    const path=join(directory,entry.name);
    if(entry.isDirectory()) files.push(...await walk(path));
    else if(entry.isFile()&&entry.name.endsWith(".json")) files.push(path);
  }
  return files;
}

function inspectForbidden(value,path,file) {
  if(!value||typeof value!=="object") return;
  for(const [key,child] of Object.entries(value)) {
    if(forbiddenKeys.has(key)) errors.push(file+": public draft contains private answer/scoring field at "+path+"."+key);
    inspectForbidden(child,path+"."+key,file);
  }
}

function requireText(value,label,file,min=1) {
  if(typeof value!=="string"||value.trim().length<min) errors.push(file+": "+label+" is missing or too short");
}

function validatePackage(data,file) {
  if(data.status!=="draft"||data.publish_status!=="not_published"||data.clinical_review_status==="published") {
    errors.push(file+": draft package has an invalid publication/review status");
  }
  if(data.world_slug!=="foundations-realm"||!foundationRegions.has(data.region_slug)||!foundationLevels.has(data.level_slug)) errors.push(file+": curriculum location does not match an approved Foundations Realm outline slug");
  requireText(data.level_title,"level title",file,3);
  if(!Array.isArray(data.references)||data.references.length===0) errors.push(file+": at least one clinical reference is required");
  const referenceKeys=new Set();
  for(const reference of data.references??[]) {
    requireText(reference.key,"reference key",file,3);
    requireText(reference.title,"reference title",file,5);
    requireText(reference.issuing_organization,"reference issuing organization",file,2);
    requireText(reference.jurisdiction,"reference jurisdiction",file,2);
    if(typeof reference.source_url!=="string"||!reference.source_url.startsWith("https://")) errors.push(file+": reference URL must use HTTPS");
    if(referenceKeys.has(reference.key)) errors.push(file+": duplicate reference key "+reference.key);
    referenceKeys.add(reference.key);
  }

  if(!data.lesson||data.lesson.item_type!=="lesson") errors.push(file+": one lesson item is required");
  else {
    requireText(data.lesson.slug,"lesson slug",file,3);
    requireText(data.lesson.rationale,"lesson rationale",file,10);
    if(!data.lesson.content_json||data.lesson.content_json.schema_version!==1) errors.push(file+": lesson content schema version must be 1");
    requireText(data.lesson.content_json?.title,"lesson title",file,3);
    if(!data.lesson.content_json?.body&&!Array.isArray(data.lesson.content_json?.sections)) errors.push(file+": lesson requires body text or sections");
    for(const key of data.lesson.reference_keys??[]) if(!referenceKeys.has(key)) errors.push(file+": unknown lesson reference key "+key);
  }

  if(!Array.isArray(data.questions)||data.questions.length<5) errors.push(file+": at least five draft questions are required");
  const slugs=new Set();
  for(const question of data.questions??[]) {
    requireText(question.slug,"question slug",file,3);
    if(slugs.has(question.slug)) errors.push(file+": duplicate content item slug "+question.slug);
    slugs.add(question.slug);
    if(question.item_type!=="question"||question.is_required!==true) errors.push(file+": MVP question must be a required question item");
    requireText(question.rationale,"question rationale",file,10);
    const content=question.content_json;
    if(!content||content.schema_version!==1) errors.push(file+": "+question.slug+" must use content schema version 1");
    if(!supported.has(content?.question_format)) errors.push(file+": "+question.slug+" uses an unsupported question format");
    requireText(content?.prompt,"question prompt",file,5);
    requireText(content?.explanation,"learner explanation",file,10);
    if(!Array.isArray(question.reference_keys)||question.reference_keys.length===0) errors.push(file+": "+question.slug+" needs at least one reference");
    for(const key of question.reference_keys??[]) if(!referenceKeys.has(key)) errors.push(file+": "+question.slug+" uses unknown reference "+key);

    const validateIds=(items,label)=>{
      if(!Array.isArray(items)||items.length<2) {
        errors.push(file+": "+question.slug+" requires at least two "+label);
        return [];
      }
      const ids=[];
      for(const item of items) {
        requireText(item?.id,label+" ID",file,1);
        requireText(item?.text,label+" text",file,1);
        if(typeof item?.id==="string") ids.push(item.id);
      }
      if(ids.length!==new Set(ids).size) errors.push(file+": "+question.slug+" has duplicate "+label+" IDs");
      return ids;
    };

    switch(content?.question_format) {
      case "mcq": {
        const ids=validateIds(content.options,"option");
        if(ids.length<2) break;
        if(content.options.some((option)=>typeof option.text!=="string"||!option.text.trim())) errors.push(file+": "+question.slug+" has an empty option label");
        break;
      }
      case "image_identification": {
        const ids=validateIds(content.options,"image-identification option");
        if(ids.length<2) break;
        if(content.options.some((option)=>typeof option.text!=="string"||!option.text.trim())) errors.push(file+": "+question.slug+" has an empty image-identification option label");
        const image=content.image;
        try {
          const url=new URL(image?.url);
          if(url.protocol!=="https:"||url.username||url.password) errors.push(file+": "+question.slug+" image URL must use HTTPS without embedded credentials");
        } catch { errors.push(file+": "+question.slug+" requires a valid HTTPS image URL"); }
        requireText(image?.alt_text,"image alternative text",file,8);
        requireText(image?.source,"image source",file,3);
        requireText(image?.license,"image licence",file,2);
        requireText(image?.attribution,"image creator/attribution",file,5);
        break;
      }
      case "multiple_select": {
        const ids=validateIds(content.options,"option");
        if(ids.length<2) break;
        if(content.options.some((option)=>typeof option.text!=="string"||!option.text.trim())) errors.push(file+": "+question.slug+" has an empty option label");
        break;
      }
      case "true_false":
        break;
      case "matching": {
        const leftIds=validateIds(content.left_items,"left matching item");
        const rightIds=validateIds(content.right_options,"right matching option");
        if(leftIds.length&&rightIds.length&&leftIds.length<2) errors.push(file+": "+question.slug+" requires at least two left matching items");
        break;
      }
      case "ordering":
        validateIds(content.items,"ordering item");
        break;
      case "calculation":
        requireText(content.unit,"calculation unit ID",file,1);
        requireText(content.unit_label,"calculation unit label",file,1);
        break;
    }
  }
  if(data.review_requirements?.required_reviewers<1) errors.push(file+": at least one independent reviewer is required");
  inspectForbidden(data,"$",file);
  packages.push({file,questions:data.questions?.length??0,formats:[...new Set((data.questions??[]).map((q)=>q.content_json?.question_format))]});
}


function validateCasePackage(data,file) {
  if(data.status!=="draft"||data.publish_status!=="not_published"||data.clinical_review_status!=="not_submitted") {
    errors.push(file+": case package must remain draft, not submitted and unpublished");
  }
  if(data.world_slug!=="foundations-realm"||!data.region_slug) errors.push(file+": case curriculum location is incomplete");
  requireText(data.case_slug,"case slug",file,3);
  requireText(data.title,"case title",file,5);
  if(!Array.isArray(data.references)||data.references.length===0) errors.push(file+": case requires at least one reference");
  const referenceKeys=new Set();
  for(const reference of data.references??[]) {
    requireText(reference.key,"reference key",file,3);
    requireText(reference.title,"reference title",file,5);
    requireText(reference.issuing_organization,"reference issuing organization",file,2);
    requireText(reference.jurisdiction,"reference jurisdiction",file,2);
    if(typeof reference.source_url!=="string"||!reference.source_url.startsWith("https://")) errors.push(file+": reference URL must use HTTPS");
    if(referenceKeys.has(reference.key)) errors.push(file+": duplicate reference key "+reference.key);
    referenceKeys.add(reference.key);
  }
  const brief=data.case_brief;
  if(!brief||brief.item_type!=="clinical_case") errors.push(file+": structured clinical_case brief is required");
  else {
    requireText(brief.slug,"case brief slug",file,3);
    const c=brief.content_json;
    if(!c||c.schema_version!==1) errors.push(file+": case brief schema version must be 1");
    requireText(c?.title,"case brief title",file,5);
    requireText(c?.case_summary,"case summary",file,20);
    requireText(c?.patient_context,"fictional patient context",file,10);
    requireText(c?.presenting_concern,"presenting concern",file,5);
    requireText(c?.case_safety_note,"case safety note",file,10);
    if(!Array.isArray(c?.history)||c.history.length===0) errors.push(file+": case history is required");
    if(!Array.isArray(c?.assessment_findings)||c.assessment_findings.length===0) errors.push(file+": case assessment findings are required");
  }
  if(!Array.isArray(data.decision_points)||data.decision_points.length<1) errors.push(file+": at least one separate decision-point question is required");
  const slugs=new Set();
  for(const question of data.decision_points??[]) {
    requireText(question.slug,"decision-point slug",file,3);
    if(slugs.has(question.slug)) errors.push(file+": duplicate decision-point slug "+question.slug);
    slugs.add(question.slug);
    if(question.item_type!=="question"||question.is_required!==true) errors.push(file+": case decision point must be a required question item");
    requireText(question.rationale,"decision-point rationale",file,10);
    const content=question.content_json;
    if(!content||content.schema_version!==1) errors.push(file+": "+question.slug+" must use content schema version 1");
    if(!supported.has(content?.question_format)||content?.question_format==="clinical_case") errors.push(file+": "+question.slug+" uses an unsupported scored format");
    requireText(content?.prompt,"decision-point prompt",file,5);
    requireText(content?.explanation,"decision-point explanation",file,10);
    if(!Array.isArray(question.reference_keys)||question.reference_keys.length===0) errors.push(file+": "+question.slug+" needs at least one reference");
    for(const key of question.reference_keys??[]) if(!referenceKeys.has(key)) errors.push(file+": "+question.slug+" uses unknown reference "+key);
    if(["mcq","multiple_select"].includes(content?.question_format)) {
      const ids=validateCaseIds(content.options,"option",file,question.slug);
      if(ids.length<2) errors.push(file+": "+question.slug+" requires at least two options");
    }
  }
  const required=data.review_requirements?.required_reviewers;
  if(typeof required!=="number"||required<1) errors.push(file+": at least one independent reviewer is required");
  if((data.region_slug==="medication-safety-fundamentals"||data.decision_points?.some(q=>/medication|dose/i.test(q.slug)))&&required<2) {
    errors.push(file+": medication-related cases require two independent qualified reviewers");
  }
  inspectForbidden(data,"$",file);
  packages.push({file,questions:data.decision_points?.length??0,formats:[...new Set((data.decision_points??[]).map((q)=>q.content_json?.question_format))]});
}

function validateCaseIds(items,label,file,slug) {
  if(!Array.isArray(items)||items.length<2) {
    errors.push(file+": "+slug+" requires at least two "+label+"s");
    return [];
  }
  const ids=[];
  for(const item of items) {
    requireText(item?.id,label+" ID",file,1);
    requireText(item?.text,label+" text",file,1);
    if(typeof item?.id==="string") ids.push(item.id);
  }
  if(ids.length!==new Set(ids).size) errors.push(file+": "+slug+" has duplicate "+label+" IDs");
  return ids;
}

const files=await walk(root);
if(files.length===0) {
  console.log("No clinical content draft packages found; validation skipped.");
} else {
  for(const path of files) {
    const file=relative(process.cwd(),path);
    try {
      const data=JSON.parse(await readFile(path,"utf8"));
      if(data.quest_type==="boss_battle") {
        for(const error of validateBossPackage(data)) errors.push(file+": "+error);
        packages.push({file,questions:data.questions?.length??0,formats:[...new Set((data.questions??[]).map((q)=>q.content_json?.question_format))]});
      } else if(data.case_brief) validateCasePackage(data,file);
      else validatePackage(data,file);
    } catch(error) {
      errors.push(file+": invalid JSON or unreadable file ("+String(error)+")");
    }
  }
}
if(errors.length) {
  for(const error of errors) console.error("✖ "+error);
  process.exitCode=1;
} else {
  for(const item of packages) console.log("✓ "+item.file+": "+item.questions+" questions; formats: "+item.formats.join(", "));
  console.log("Clinical content draft validation passed. This does not constitute clinical review or approval.");
}
