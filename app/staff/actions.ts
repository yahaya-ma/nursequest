"use server";

import { preflightPackageReferences } from "@/lib/foundations-import-preflight.mjs";
import { validateReviewDecision } from "@/lib/review-decision-validation.mjs";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function field(formData:FormData,key:string):string {
  return String(formData.get(key)??"").trim();
}
function integer(formData:FormData,key:string):number {
  const value=Number(field(formData,key));
  return Number.isInteger(value)&&value>0?value:0;
}
function uuidList(value:string):string[] {
  if(!value) return [];
  const values=value.split(",").map((item)=>item.trim()).filter(Boolean);
  if(values.some((item)=>!UUID.test(item))) throw new Error("One or more IDs are invalid.");
  return [...new Set(values)];
}
function parseJson(value:string,label:string,required:boolean):unknown {
  if(!value&& !required) return null;
  try {
    return JSON.parse(value);
  } catch {
    throw new Error(label+" must be valid JSON.");
  }
}
function back(message:string,kind:"error"|"success"="error"):never {
  redirect("/staff?"+kind+"="+encodeURIComponent(message));
}

async function runRpc(name:string,args:Record<string,unknown>,success:string) {
  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user) back("Sign in to continue.");
  const rpcClient=supabase as unknown as {
    rpc:(rpcName:string,rpcArgs:Record<string,unknown>)=>Promise<{error:{message:string}|null}>
  };
  const {error}=await rpcClient.rpc(name,args);
  if(error) back(error.message);
  back(success,"success");
}

export async function createQuestAction(formData:FormData) {
  let topics:string[];
  try { topics=uuidList(field(formData,"topicIds")); }
  catch(error) { back(error instanceof Error?error.message:"Topic IDs are invalid."); }
  await runRpc("create_content_quest",{
    p_level_id:field(formData,"levelId"),
    p_slug:field(formData,"slug"),
    p_title:field(formData,"title"),
    p_description:field(formData,"description"),
    p_quest_type:field(formData,"questType"),
    p_sort_order:integer(formData,"sortOrder"),
    p_topic_ids:topics!,
  },"Draft quest created.");
}

export async function createItemAction(formData:FormData) {
  await runRpc("create_content_item",{
    p_quest_id:field(formData,"questId"),
    p_slug:field(formData,"slug"),
    p_item_type:field(formData,"itemType"),
    p_sort_order:integer(formData,"sortOrder"),
    p_is_required:field(formData,"isRequired")==="on",
  },"Draft content item created.");
}

export async function createReferenceAction(formData:FormData) {
  await runRpc("create_clinical_reference",{
    p_title:field(formData,"title"),
    p_issuing_organization:field(formData,"organization"),
    p_jurisdiction:field(formData,"jurisdiction"),
    p_source_url:field(formData,"sourceUrl"),
    p_publication_date:field(formData,"publicationDate")||null,
    p_updated_date:field(formData,"updatedDate")||null,
    p_notes:field(formData,"notes"),
  },"Clinical reference registered.");
}

export async function createVersionAction(formData:FormData) {
  let contentJson:unknown;
  let answerKey:unknown;
  let scoringRules:unknown;
  let references:string[];
  try {
    contentJson=parseJson(field(formData,"contentJson"),"Learner content",true);
    answerKey=parseJson(field(formData,"answerKey"),"Private answer key",false);
    scoringRules=parseJson(field(formData,"scoringRules")||"{}","Scoring rules",true);
    references=uuidList(field(formData,"referenceIds"));
  } catch(error) { back(error instanceof Error?error.message:"Content version details are invalid."); }
  await runRpc("create_content_version",{
    p_content_item_id:field(formData,"contentItemId"),
    p_content_json:contentJson!,
    p_rationale:field(formData,"rationale"),
    p_answer_key:answerKey!,
    p_scoring_rules:scoringRules!,
    p_evaluator_version:field(formData,"evaluatorVersion")||null,
    p_reference_ids:references!,
  },"Draft content version created. It still requires independent clinical review.");
}

export async function submitForReviewAction(formData:FormData) {
  await runRpc("submit_content_for_review",{
    p_content_version_id:field(formData,"versionId"),
  },"Content submitted for independent clinical review.");
}

export async function recordReviewAction(formData:FormData) {
  const designation=field(formData,"reviewerDesignation");
  const assessment=field(formData,"questionAssessment");
  const comment=field(formData,"questionComment");
  const correction=field(formData,"suggestedCorrection");
  const evidence=field(formData,"supportingEvidence");
  const calculation=field(formData,"calculationWorking");
  const overall=field(formData,"reviewNotes");
  const decision=field(formData,"decision");
  const allowedDesignations=["RN","RM","RN, RM","BNSc","MSc Nursing","PhD Nursing","Other qualified designation"];
  const allowedAssessments=["correct","needs_correction","remove","not_applicable"];
  const allowedDecisions=["approved","changes_requested","rejected"];
  if(!allowedDesignations.includes(designation)) back("Select your professional designation.");
  if(!allowedAssessments.includes(assessment)) back("Select a valid question assessment.");
  if(!allowedDecisions.includes(decision)) back("Select a valid overall review decision.");
  if(overall.length<5||overall.length>4000||comment.length>4000||correction.length>8000||evidence.length>4000||calculation.length>4000) back("One or more review fields exceed the allowed length, or the overall note is too short.");
  if(assessment==="needs_correction"&&!correction.trim()&&!comment.trim()) back("For a correction request, describe the issue or provide the suggested corrected version.");
  const versionId=field(formData,"versionId");
  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user) back("Sign in to continue.");
  const packetClient=supabase as unknown as {
    rpc:(rpcName:string,rpcArgs:Record<string,unknown>)=>Promise<{data:unknown;error:{message:string}|null}>
  };
  const {data:packet,error:packetError}=await packetClient.rpc("get_content_review_packet",{
    p_content_version_id:versionId,
  });
  if(packetError||!packet||typeof packet!=="object") back("The complete review packet is unavailable. No clinical review decision was recorded.");
  const reviewPacket=packet as {
    item_type?:unknown;
    rationale?:unknown;
    answer_key?:unknown;
    scoring_rules?:unknown;
    references?:unknown;
  };
  const decisionError=validateReviewDecision({itemType:reviewPacket.item_type,assessment,decision});
  if(decisionError) back(decisionError);
  if(typeof reviewPacket.rationale!=="string"||reviewPacket.rationale.trim().length<10) {
    back("The review packet has no complete clinical rationale. The editor must correct it before review.");
  }
  if(!Array.isArray(reviewPacket.references)||reviewPacket.references.length===0) {
    back("The review packet has no attached clinical references. The editor must correct it before review.");
  }
  if(reviewPacket.item_type==="question"&&
     (reviewPacket.answer_key===null||reviewPacket.answer_key===undefined||
      reviewPacket.scoring_rules===null||reviewPacket.scoring_rules===undefined)) {
    back("The question has no protected answer key or scoring rules. It cannot be reviewed until the editor supplies them.");
  }
  const reviewRecord={
    reviewer_designation:designation,
    question_assessment:assessment,
    question_comment:comment,
    suggested_correction:correction,
    supporting_evidence:evidence,
    independent_calculation_working:calculation,
    overall_comment:overall,
  };
  await runRpc("record_content_review_decision",{
    p_content_version_id:versionId,
    p_decision:decision,
    p_review_notes:JSON.stringify(reviewRecord),
  },"Clinical review decision recorded.");
}

export async function recordLevelReviewAction(formData:FormData) {
  const levelId=field(formData,"levelId");
  const designation=field(formData,"reviewerDesignation");
  const levelComment=field(formData,"levelComment");
  const versionIds=formData.getAll("versionId").map((value)=>String(value).trim());
  const allowedDesignations=["RN","RM","RN, RM","BNSc","MSc Nursing","PhD Nursing","Other qualified designation"];
  if(!UUID.test(levelId)) back("The level identifier is invalid. Refresh the review queue.");
  if(!allowedDesignations.includes(designation)) back("Select your professional designation.");
  if(versionIds.length<1||versionIds.length>100||versionIds.some((id)=>!UUID.test(id))||new Set(versionIds).size!==versionIds.length) {
    back("The level review list is invalid. Refresh the review queue.");
  }
  if(levelComment.length>4000) back("The overall level comment is too long.");

  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user) back("Sign in to continue.");
  const rpcClient=supabase as unknown as {
    rpc:(rpcName:string,rpcArgs:Record<string,unknown>)=>Promise<{data:unknown;error:{message:string}|null}>
  };
  const reviews:Record<string,string>[]=[];
  for(const versionId of versionIds) {
    const itemType=field(formData,"itemType_"+versionId);
    const assessment=field(formData,"assessment_"+versionId);
    const selectedDecision=field(formData,"decision_"+versionId);
    const comment=field(formData,"comment_"+versionId);
    const correction=field(formData,"correction_"+versionId);
    const evidence=field(formData,"evidence_"+versionId);
    const calculation=field(formData,"calculation_"+versionId);
    if(comment.length>4000||correction.length>8000||evidence.length>4000||calculation.length>4000) {
      back("A review comment is longer than allowed. Shorten it and submit again.");
    }
    let decision=selectedDecision;
    if(itemType==="question") {
      if(!["correct","needs_correction","remove"].includes(assessment)) {
        back("Choose an assessment for every question in this level.");
      }
      decision=assessment==="correct"?"approved":assessment==="needs_correction"?"changes_requested":"rejected";
      const consistencyError=validateReviewDecision({itemType,assessment,decision});
      if(consistencyError) back(consistencyError);
    } else {
      if(!["lesson","clinical_case","case","instruction","content"].includes(itemType)) {
        back("The level contains an unsupported content type. Contact the content team.");
      }
      if(!["approved","changes_requested","rejected"].includes(decision)) {
        back("Choose a decision for every lesson and case in this level.");
      }
    }
    if(decision!=="approved"&&!comment.trim()&&!correction.trim()) {
      back("For every requested change or rejection, add a short comment or suggested correction.");
    }

    const {data:packet,error:packetError}=await rpcClient.rpc("get_content_review_packet",{
      p_content_version_id:versionId,
    });
    if(packetError||!packet||typeof packet!=="object") {
      back("One review packet is unavailable. No decisions were submitted. Refresh the queue and try again.");
    }
    const reviewPacket=packet as {item_type?:unknown;content_json?:Record<string,unknown>;rationale?:unknown;answer_key?:unknown;scoring_rules?:unknown;references?:unknown};
    if(reviewPacket.item_type!==itemType||typeof reviewPacket.rationale!=="string"||reviewPacket.rationale.trim().length<10||
       !Array.isArray(reviewPacket.references)||reviewPacket.references.length===0) {
      back("One item is missing its complete rationale or clinical references. No decisions were submitted.");
    }
    if(itemType==="question"&&(reviewPacket.answer_key===null||reviewPacket.answer_key===undefined||
       reviewPacket.scoring_rules===null||reviewPacket.scoring_rules===undefined)) {
      back("A question is missing its protected answer key or scoring rules. No decisions were submitted.");
    }
    if(itemType==="question"&&reviewPacket.content_json?.question_format==="calculation"&&!calculation.trim()) {
      back("Show your independent calculation working for every calculation question before submitting this level.");
    }
    const notes={
      reviewer_designation:designation,
      question_assessment:itemType==="question"?assessment:"not_applicable",
      question_comment:comment,
      suggested_correction:correction,
      supporting_evidence:evidence,
      independent_calculation_working:calculation,
      overall_comment:levelComment,
    };
    const reviewNotes=JSON.stringify(notes);
    if(reviewNotes.length>16000) back("The combined comments for one item are too long. Shorten the notes and submit the level again.");
    reviews.push({content_version_id:versionId,decision,review_notes:reviewNotes});
  }

  const {data,error}=await rpcClient.rpc("record_level_content_review",{
    p_level_id:levelId,
    p_reviews:reviews,
  });
  if(error) back(error.message);
  const submitted=(data as {submitted_count?:number}|null)?.submitted_count??reviews.length;
  back("Your independent review for this level was recorded for "+submitted+" items. Each item keeps its own decision and comments; publication still requires the independent approval threshold.","success");
}

export async function publishVersionAction(formData:FormData) {
  await runRpc("publish_content_version",{
    p_content_version_id:field(formData,"versionId"),
  },"Reviewed content version published.");
}

export async function resolveClinicalErrorReportAction(formData:FormData) {
  await runRpc("resolve_clinical_error_report",{
    p_report_id:field(formData,"reportId"),
    p_status:field(formData,"status"),
    p_resolution_notes:field(formData,"resolutionNotes"),
  },"Clinical error report status updated.");
}

export async function publishLevelAction(formData:FormData) {
  await runRpc("publish_level_bundle",{
    p_level_id:field(formData,"levelId"),
  },"Level bundle published.");
}

export async function grantRoleAction(formData:FormData) {
  await runRpc("grant_staff_role",{
    p_user_id:field(formData,"userId"),
    p_role:field(formData,"role"),
  },"Staff role granted.");
}

export async function revokeRoleAction(formData:FormData) {
  await runRpc("revoke_staff_role",{
    p_user_id:field(formData,"userId"),
    p_role:field(formData,"role"),
  },"Staff role revoked.");
}


export async function bulkImportQuestionsAction(formData:FormData) {
  let questions:unknown;
  try {
    questions=JSON.parse(field(formData,"questionsJson"));
    if(!Array.isArray(questions)||questions.length<1||questions.length>30) {
      throw new Error("Question bundle must be a JSON array containing 1–30 questions.");
    }
  } catch(error) {
    back(error instanceof Error?error.message:"Question bundle must be valid JSON.");
  }
  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user) back("Sign in to continue.");
  const rpcClient=supabase as unknown as {
    rpc:(rpcName:string,rpcArgs:Record<string,unknown>)=>Promise<{data:unknown;error:{message:string}|null}>
  };
  const {data,error}=await rpcClient.rpc("create_content_question_bundle_v2",{
    p_quest_id:field(formData,"questId"),
    p_questions:questions,
    p_evaluator_version:"format-evaluators-v1",
  });
  if(error) back(error.message);
  const result=data as {created_count?:number};
  back("Imported "+(result?.created_count??"the")+" question records. Each question keeps its own clinical references; all remain drafts and require independent clinical review.","success");
}

export async function bulkImportLessonsAction(formData:FormData) {
  let lessons:unknown;
  try {
    lessons=JSON.parse(field(formData,"lessonsJson"));
    if(!Array.isArray(lessons)||lessons.length<1||lessons.length>30) {
      throw new Error("Lesson bundle must be a JSON array containing 1–30 lessons.");
    }
  } catch(error) {
    back(error instanceof Error?error.message:"Lesson bundle must be valid JSON.");
  }
  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user) back("Sign in to continue.");
  const rpcClient=supabase as unknown as {
    rpc:(rpcName:string,rpcArgs:Record<string,unknown>)=>Promise<{data:unknown;error:{message:string}|null}>
  };
  const {data,error}=await rpcClient.rpc("create_content_lesson_bundle",{
    p_quest_id:field(formData,"questId"),
    p_lessons:lessons,
  });
  if(error) back(error.message);
  const result=data as {created_count?:number};
  back("Imported "+(result?.created_count??"the")+" lesson records. All remain drafts and require independent clinical review.","success");
}


export async function ensureFoundationsQuestMapAction() {
  await runRpc("ensure_foundations_quest_map",{},"All 12 Foundations levels are now mapped to exactly one draft quest. Existing Level 1 quest was preserved.");
}
export async function bulkImportClinicalReferencesAction(formData:FormData) {
  let references:unknown;
  try {
    references=JSON.parse(field(formData,"referencesJson"));
    if(!Array.isArray(references)||references.length<1||references.length>100) {
      throw new Error("Reference bundle must be a JSON array containing 1–100 references.");
    }
  } catch(error) {
    back(error instanceof Error?error.message:"Reference bundle must be valid JSON.");
  }
  const supabase=await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user) back("Sign in to continue.");
  const rpcClient=supabase as unknown as {
    rpc:(rpcName:string,rpcArgs:Record<string,unknown>)=>Promise<{data:unknown;error:{message:string}|null}>
  };
  const {data,error}=await rpcClient.rpc("upsert_foundations_clinical_references",{p_references:references});
  if(error) back(error.message);
  const result=data as {mapped_count?:number};
  back("Mapped "+(result?.mapped_count??"")+" clinical reference keys to existing or newly registered reference records. No existing reference metadata was overwritten.","success");
export async function importFoundationsLessonPackageAction(formData:FormData) {
  let pkg:Record<string,unknown>;
    pkg=JSON.parse(field(formData,"packageJson")) as Record<string,unknown>;
    if(!pkg||pkg.status!=="draft"||pkg.publish_status!=="not_published"||
       pkg.world_slug!=="foundations-realm"||!pkg.lesson||!Array.isArray(pkg.references)||
       typeof pkg.region_slug!=="string"||typeof pkg.level_slug!=="string") {
      throw new Error("Paste one complete, unpublished Foundations level package JSON file.");
    back(error instanceof Error?error.message:"Package JSON is invalid.");
  const lesson=pkg.lesson as Record<string,unknown>;
  if(lesson.item_type!=="lesson"||!Array.isArray(lesson.reference_keys)||
     !lesson.content_json||typeof lesson.content_json!=="object") {
    back("The package lesson is missing its content or reference keys.");
    rpc:(name:string,args?:Record<string,unknown>)=>Promise<{data:unknown;error:{message:string}|null}>
  // One database function owns mapping, reference registration and lesson
  // creation in a single transaction. A failure leaves no partial import.
  const imported=await rpcClient.rpc("import_foundations_lesson_package",{
    p_region_slug:pkg.region_slug,
    p_level_slug:pkg.level_slug,
    p_references:pkg.references,
    p_lesson:{
      slug:lesson.slug,
      sort_order:1,
      item_type:"lesson",
      is_required:true,
      content_json:lesson.content_json,
      rationale:lesson.rationale,
      reference_keys:lesson.reference_keys,
    },
  });
  if(imported.error) back(imported.error.message);
  const result=imported.data as {references_resolved?:number;replayed?:boolean};
  back((result?.replayed?"Recovered the original successful lesson import receipt. ":"Imported the lesson atomically into its mapped draft quest. ")+
    "Resolved "+(result?.references_resolved??0)+" clinical references. "+
    (Array.isArray(pkg.questions)?pkg.questions.length:0)+
    " scored questions remain outside the database until their private answer keys and scoring rules are supplied. Nothing was submitted or published.","success");
       pkg.world_slug!=="foundations-realm"||!pkg.lesson||!Array.isArray(pkg.references)) {
  const refs=pkg.references as Record<string,unknown>[];
  const preflightErrors=preflightPackageReferences(refs,[{label:"Lesson",keys:lesson.reference_keys}]);
  if(preflightErrors.length) back("Reference preflight failed: "+preflightErrors.join(" "));
  const rpc=await authenticatedRpc();
  const imported=await rpc.rpc("import_foundations_lesson_package",{
    p_region_slug:requiredString(pkg.region_slug,"Region slug"),
    p_level_slug:requiredString(pkg.level_slug,"Level slug"),
    p_references:refs,
      slug:requiredString(lesson.slug,"Lesson slug"),
      sort_order:1,item_type:"lesson",is_required:true,
      rationale:requiredString(lesson.rationale,"Lesson rationale"),
  const questionCount=Array.isArray(pkg.questions)?pkg.questions.length:0;
  const replayed=(imported.data as {replayed?:boolean}|null)?.replayed===true;
  back((replayed?"Recovered the original successful lesson import receipt. ":"Imported the lesson into its mapped draft quest. ")+"Resolved "+String((imported.data as {references_resolved?:number}|null)?.references_resolved??0)+" clinical references. "+questionCount+" scored questions remain outside the database until their private answer keys and scoring rules are supplied. Nothing was submitted or published.","success");
type JsonRecord = Record<string,unknown>;
function isRecord(value:unknown):value is JsonRecord {
  return !!value && typeof value==="object" && !Array.isArray(value);
function requiredString(value:unknown,label:string):string {
  if(typeof value!=="string"||!value.trim()) throw new Error(label+" is required.");
  return value.trim();
function packageRefs(value:unknown):JsonRecord[] {
  if(!Array.isArray(value)||value.length<1||value.length>100||!value.every(isRecord)) {
    throw new Error("Package must contain 1–100 clinical references.");
  return value;
function overlayMap(value:unknown,expectedSlugs:string[]):Map<string,JsonRecord> {
  if(!isRecord(value)||!isRecord(value.answer_keys)) {
    throw new Error("Private overlay must contain an answer_keys object keyed by exact question slug.");
  const entries=Object.entries(value.answer_keys);
  if(entries.length!==expectedSlugs.length) {
    throw new Error("Private overlay must contain exactly one answer key for every scored question.");
  const result=new Map<string,JsonRecord>();
  for(const slug of expectedSlugs) {
    const entry=value.answer_keys[slug];
    if(!isRecord(entry)||!isRecord(entry.answer_key)||Object.keys(entry.answer_key).length===0) {
      throw new Error("Missing valid private answer_key for "+slug+".");
    const scoring=entry.scoring_rules??{};
    if(!isRecord(scoring)) throw new Error("scoring_rules must be an object for "+slug+".");
    result.set(slug,{answer_key:entry.answer_key,scoring_rules:scoring});
  if(entries.some(([slug])=>!expectedSlugs.includes(slug))) {
    throw new Error("Private overlay contains an unknown question slug.");
  return result;
async function authenticatedRpc() {
  const {data:{user},error}=await supabase.auth.getUser();
  if(error||!user) throw new Error("Sign in to continue.");
  return supabase as unknown as {
export async function importFoundationsAssessmentPackageAction(formData:FormData) {
  let pkg:JsonRecord, overlay:unknown;
    pkg=JSON.parse(field(formData,"packageJson")) as JsonRecord;
    overlay=JSON.parse(field(formData,"privateOverlay"));
    if(!isRecord(pkg)||pkg.status!=="draft"||pkg.publish_status!=="not_published"||
       pkg.world_slug!=="foundations-realm"||!isRecord(pkg.lesson)||!Array.isArray(pkg.questions)) {
      throw new Error("Provide one complete unpublished Foundations level package.");
    if(pkg.questions.length<1||pkg.questions.length>30||!pkg.questions.every(isRecord)) {
      throw new Error("Question package must contain 1–30 question records.");
    back(error instanceof Error?error.message:"Package or private overlay JSON is invalid.");
  const medicationRelated=String(pkg.region_slug).includes("medication")||
    String(pkg.level_slug).includes("medication");
  const requiredReviewers=isRecord(pkg.review_requirements)?Number(pkg.review_requirements.required_reviewers):0;
  if(medicationRelated&&requiredReviewers<2) back("Medication Safety packages must declare two independent qualified reviewers.");
  const questions=pkg.questions as JsonRecord[];
  let keys:Map<string,JsonRecord>;
    const slugs=questions.map((q)=>requiredString(q.slug,"Question slug"));
    if(new Set(slugs).size!==slugs.length) throw new Error("Question slugs must be unique.");
    keys=overlayMap(overlay,slugs);
  } catch(error) { back(error instanceof Error?error.message:"Private answer-key overlay is invalid."); }
  const lesson=pkg.lesson as JsonRecord;
  if(lesson.item_type!=="lesson"||!isRecord(lesson.content_json)) back("Package lesson content is invalid.");
  const referencePreflight=preflightPackageReferences(pkg.references,[
    {label:"Lesson",keys:lesson.reference_keys},
    ...questions.map(question=>({label:"Question "+String(question.slug),keys:question.reference_keys})),
  ]);
  if(referencePreflight.length) back("Reference preflight failed: "+referencePreflight.join(" "));
  let successMessage="";
    const rpc=await authenticatedRpc();
    const preparedQuestions=questions.map((question,index)=>{
      const slug=requiredString(question.slug,"Question slug");
      if(question.item_type!=="question"||!isRecord(question.content_json)) throw new Error("Invalid learner content for "+slug+".");
      const answer=keys.get(slug);
      if(!answer) throw new Error("Private answer key missing for "+slug+".");
      return {
        slug,
        sort_order:Number.isInteger(question.sort_order)?Number(question.sort_order)+1:index+2,
        item_type:"question",
        is_required:question.is_required!==false,
        content_json:question.content_json,
        rationale:requiredString(question.rationale,"Clinical rationale for "+slug),
        answer_key:answer.answer_key,
        scoring_rules:answer.scoring_rules,
        reference_keys:question.reference_keys,
      };
    });
    const bundleResult=await rpc.rpc("import_foundations_assessment_package",{
      p_region_slug:requiredString(pkg.region_slug,"Region slug"),
      p_level_slug:requiredString(pkg.level_slug,"Level slug"),
      p_references:packageRefs(pkg.references),
      p_lesson:{slug:requiredString(lesson.slug,"Lesson slug"),sort_order:1,item_type:"lesson",is_required:true,
        content_json:lesson.content_json,rationale:requiredString(lesson.rationale,"Lesson rationale"),reference_keys:lesson.reference_keys},
      p_questions:preparedQuestions,
    if(bundleResult.error) throw new Error(bundleResult.error.message);
    const resultData=bundleResult.data as {
      lesson_created_count?:number;
      lesson_reused_count?:number;
      question_count?:number;
      question_created_count?:number;
      question_reused_item_count?:number;
      question_already_complete_count?:number;
      question_version_created_count?:number;
    }|null;
    const count=resultData?.question_count??preparedQuestions.length;
    const lessonSummary=resultData?.lesson_reused_count
      ? "Reused the existing matching lesson"
      : "Created one lesson";
    const questionSummary=(resultData?.question_created_count??count)+" new question items; "+
      (resultData?.question_reused_item_count??0)+" existing question items reused; "+
      (resultData?.question_already_complete_count??0)+" were already complete";
    successMessage=lessonSummary+" and processed "+count+" scored questions ("+questionSummary+"). New versions remain drafts. Private answer keys were supplied separately. Nothing was submitted, approved or published.";
    back(error instanceof Error?error.message:"Assessment package import failed.");
  back(successMessage,"success");
export async function importFoundationsClinicalCasePackageAction(formData:FormData) {
    pkg=JSON.parse(field(formData,"casePackageJson")) as JsonRecord;
       pkg.world_slug!=="foundations-realm"||!isRecord(pkg.case_brief)||!Array.isArray(pkg.decision_points)||
       pkg.decision_points.length<1||pkg.decision_points.length>10) {
      throw new Error("Provide one complete unpublished Foundations clinical-case package.");
  } catch(error) { back(error instanceof Error?error.message:"Case package or private overlay JSON is invalid."); }
  const decisions=pkg.decision_points as JsonRecord[];
    if(!decisions.every(isRecord)) throw new Error("Every decision point must be an object.");
    const slugs=decisions.map((q)=>requiredString(q.slug,"Decision-point slug"));
    if(new Set(slugs).size!==slugs.length) throw new Error("Decision-point slugs must be unique.");
  } catch(error) { back(error instanceof Error?error.message:"Case answer-key overlay is invalid."); }
  const brief=pkg.case_brief as JsonRecord;
  if(brief.item_type!=="clinical_case"||!isRecord(brief.content_json)) back("Clinical-case brief must be a structured clinical_case item.");
  const caseReferenceKeys=Array.isArray(brief.reference_keys)
    ? brief.reference_keys
    : [...new Set(decisions.flatMap(decision=>Array.isArray(decision.reference_keys)?decision.reference_keys as string[]:[]))];
  const caseReferencePreflight=preflightPackageReferences(pkg.references,[
    {label:"Case brief",keys:caseReferenceKeys},
    ...decisions.map(decision=>({label:"Decision point "+String(decision.slug),keys:decision.reference_keys})),
  if(caseReferencePreflight.length) back("Reference preflight failed: "+caseReferencePreflight.join(" "));
    String(pkg.case_slug).includes("medication")||decisions.some((q)=>String(q.slug).includes("medication"));
  if(medicationRelated&&requiredReviewers<2) back("Medication-related cases must declare at least two independent qualified reviewers.");
    const caseNumber=Number(String(pkg.case_slug).match(/case-(\\d+)/)?.[1]);
    if(!Number.isInteger(caseNumber)||caseNumber<1||caseNumber>99) throw new Error("Case slug must contain a stable case number.");
    const baseSort=1000+caseNumber*20;
    const prepared=decisions.map((decision,index)=>{
      const slug=requiredString(decision.slug,"Decision-point slug");
      if(!answer||decision.item_type!=="question"||!isRecord(decision.content_json)) throw new Error("Decision point "+slug+" is missing learner content or a private key.");
        item_type:"question",slug,sort_order:baseSort+index+1,is_required:decision.is_required!==false,
        content_json:decision.content_json,rationale:requiredString(decision.rationale,"Decision rationale"),
        answer_key:answer.answer_key,scoring_rules:answer.scoring_rules,
        reference_keys:decision.reference_keys,
    const result=await rpc.rpc("import_foundations_clinical_case_package",{
      p_level_slug:requiredString(pkg.production_level_slug,"Production level slug"),
      p_case_slug:requiredString(brief.slug,"Case slug"),
      p_case_sort_order:baseSort,
      p_case_content_json:brief.content_json,
      p_case_reference_keys:caseReferenceKeys,
      p_decision_points:prepared,
      p_evaluator_version:"format-evaluators-v1",
    if(result.error) throw new Error(result.error.message);
    const replayed=(result.data as {replayed?:boolean}|null)?.replayed===true;
    successMessage=(replayed?"Recovered the original successful clinical-case import receipt. ":"Imported one non-scored case brief and ")+ (replayed?"The original case and ":"")+prepared.length+" separately scored decision questions remain drafts. Independent clinical review is still required; nothing was published.";
  } catch(error) { back(error instanceof Error?error.message:"Clinical-case package import failed."); }