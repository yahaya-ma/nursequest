import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import LevelReviewForm, { type LevelReviewItem } from "./LevelReviewForm";
import {
  createQuestAction,createItemAction,createReferenceAction,createVersionAction,
  submitForReviewAction,recordReviewAction,publishVersionAction,publishLevelAction,
  grantRoleAction,revokeRoleAction,resolveClinicalErrorReportAction,bulkImportQuestionsAction,bulkImportLessonsAction,ensureFoundationsQuestMapAction,bulkImportClinicalReferencesAction,importFoundationsLessonPackageAction,importFoundationsAssessmentPackageAction,importFoundationsClinicalCasePackageAction,
} from "./actions";

type LevelRow={id:string;slug:string;title:string;regions:{title:string}|{title:string}[]|null};
type QuestRow={id:string;slug:string;title:string;levels:{title:string}|{title:string}[]|null};
type ItemRow={id:string;slug:string;item_type:string;quests:{title:string}|{title:string}[]|null};
type ReviewLevelRelation={id:string;slug:string;title:string;regions:{title:string}|{title:string}[]|null};
type ReviewQuestRelation={title:string;levels:ReviewLevelRelation|ReviewLevelRelation[]|null};
type ReviewContentRelation={slug:string;item_type:string;quests:ReviewQuestRelation|ReviewQuestRelation[]|null};
type VersionRow={id:string;version_number:number;status:string;created_by:string|null;content_json:Record<string,unknown>;rationale:string;content_items:ReviewContentRelation|ReviewContentRelation[]|null};
type ReferenceRow={id:string;title:string;issuing_organization:string;jurisdiction:string;source_url:string};
type TopicRow={id:string;slug:string;title:string};
type StaffRow={user_id:string;email:string;display_name:string;role:string;granted_at:string};
type ClinicalErrorReportRow={id:string;reporter_id:string;content_version_id:string|null;category:string;description:string;status:string;resolution_notes:string|null;resolved_by:string|null;resolved_at:string|null;created_at:string};
type ReviewPacket={
  content_json:Record<string,unknown>;
  rationale:string;
  answer_key:unknown;
  scoring_rules:unknown;
  evaluator_version:string|null;
  references:{title:string;issuing_organization:string;jurisdiction:string;source_url:string;publication_date:string|null;updated_date:string|null;notes:string}[];
  required_independent_reviews:number;
};

function firstRelation<T>(value:T|T[]|null|undefined):T|null { return Array.isArray(value)?value[0]??null:value??null; }

function relationTitle(value:{title:string}|{title:string}[]|null|undefined):string {
  if(Array.isArray(value)) return value[0]?.title??"";
  return value?.title??"";
}

export default async function StaffContentPage({
  searchParams,
}:{
  searchParams:Promise<{success?:string;error?:string}>
}) {
  const {success,error}=await searchParams;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect("/login");

  const roles=["content_editor","clinical_reviewer","publisher","administrator"] as const;
  const roleResults=await Promise.all(roles.map((role)=>supabase.rpc("has_role",{required_role:role})));
  const roleMap=Object.fromEntries(roles.map((role,index)=>[role,roleResults[index].data===true]));
  const isStaff=Object.values(roleMap).some(Boolean);
  if(!isStaff) redirect("/dashboard");

  const [levelsResult,questsResult,itemsResult,versionsResult,referencesResult,topicsResult,staffResult,reportsResult]=await Promise.all([
    supabase.from("levels").select("id,slug,title,regions(title)").eq("publication_status","draft").order("sort_order"),
    supabase.from("quests").select("id,slug,title,levels(title)").eq("publication_status","draft").order("sort_order"),
    supabase.from("content_items").select("id,slug,item_type,quests(title)").order("created_at",{ascending:false}).limit(100),
    supabase.from("content_versions").select("id,version_number,status,created_by,content_json,rationale,content_items(slug,item_type,quests(title,levels(id,slug,title,regions(title))))").in("status",["draft","in_review","reviewed"]).order("created_at",{ascending:false}).limit(500),
    supabase.from("clinical_references").select("id,title,issuing_organization,jurisdiction,source_url").order("created_at",{ascending:false}).limit(100),
    supabase.from("learning_topics").select("id,slug,title").order("title"),
    roleMap.administrator?supabase.rpc("list_staff_roles"):Promise.resolve({data:[] as StaffRow[],error:null}),
    supabase.from("clinical_error_reports").select("id,reporter_id,content_version_id,category,description,status,resolution_notes,resolved_by,resolved_at,created_at").order("created_at",{ascending:false}).limit(100),
  ]);
  const levels=(levelsResult.data??[]) as unknown as LevelRow[];
  const quests=(questsResult.data??[]) as unknown as QuestRow[];
  const items=(itemsResult.data??[]) as unknown as ItemRow[];
  const versions=(versionsResult.data??[]) as unknown as VersionRow[];
  const versionsLoadError=versionsResult.error?.message??null;
  const references=(referencesResult.data??[]) as unknown as ReferenceRow[];
  const topics=(topicsResult.data??[]) as unknown as TopicRow[];
  const staff=(staffResult.data??[]) as unknown as StaffRow[];
  const reports=(reportsResult.data??[]) as unknown as ClinicalErrorReportRow[];
  const reportsLoadError=reportsResult.error?.message??null;
  const staffLoadError=staffResult.error?.message??null;
  const reviewDecisionsResult=roleMap.clinical_reviewer
    ? await supabase.from("content_review_decisions").select("content_version_id").eq("reviewer_id",user.id)
    : {data:[] as {content_version_id:string}[],error:null};
  const myReviewDecisions=reviewDecisionsResult.data;
  const reviewDecisionLoadError=reviewDecisionsResult.error?.message??null;
  const reviewedVersionIds=new Set((myReviewDecisions??[]).map((decision)=>decision.content_version_id));
  const reviewableVersions=reviewDecisionLoadError?[]:versions.filter((version)=>version.status==="in_review"&&version.created_by!==user.id&&!reviewedVersionIds.has(version.id));
  const reviewPacketResults=await Promise.all(reviewableVersions.map((version)=>
    supabase.rpc("get_content_review_packet",{p_content_version_id:version.id})
  ));
  const reviewPacketMap=new Map<string,ReviewPacket>();
  const reviewPacketErrors=new Map<string,string>();
  reviewableVersions.forEach((version,index)=>{
    const result=reviewPacketResults[index];
    const packet=result.data;
    if(result.error) reviewPacketErrors.set(version.id,result.error.message);
    else if(packet&&typeof packet==="object") reviewPacketMap.set(version.id,packet as unknown as ReviewPacket);
    else reviewPacketErrors.set(version.id,"The protected review packet returned no content.");
  });
  type ReviewGroup={id:string;title:string;regionTitle:string;items:LevelReviewItem[];blockedReasons:string[];alreadyReviewedCount:number};
  const groupMap=new Map<string,ReviewGroup>();
  for(const version of reviewableVersions) {
    const content=firstRelation(version.content_items);
    const quest=firstRelation(content?.quests);
    const level=firstRelation(quest?.levels);
    if(!content||!quest||!level) continue;
    const regionTitle=relationTitle(level.regions)||"Foundations";
    if(!groupMap.has(level.id)) groupMap.set(level.id,{id:level.id,title:level.title,regionTitle,items:[],blockedReasons:[],alreadyReviewedCount:0});
    const group=groupMap.get(level.id)!;
    const packet=reviewPacketMap.get(version.id);
    if(!packet) { group.blockedReasons.push(content.slug+": "+(reviewPacketErrors.get(version.id)??"Review packet unavailable.")); continue; }
    group.items.push({versionId:version.id,versionNumber:version.version_number,itemSlug:content.slug,itemType:content.item_type,questTitle:quest.title,contentJson:packet.content_json,rationale:packet.rationale,answerKey:packet.answer_key,scoringRules:packet.scoring_rules,references:packet.references,requiredReviews:packet.required_independent_reviews});
  }
  for(const version of versions) {
    if(version.status!=="in_review"||version.created_by===user.id||!reviewedVersionIds.has(version.id)) continue;
    const level=firstRelation(firstRelation(version.content_items)?.quests)?.levels;
    const resolved=firstRelation(level);
    if(resolved&&groupMap.has(resolved.id)) groupMap.get(resolved.id)!.alreadyReviewedCount+=1;
  }
  const levelReviewGroups=[...groupMap.values()].sort((a,b)=>a.regionTitle.localeCompare(b.regionTitle)||a.title.localeCompare(b.title));
  const unmappedReviewCount=reviewableVersions.filter((version)=>!firstRelation(firstRelation(version.content_items)?.quests)?.levels).length;

  return (
    <main className="dashboard-shell staff-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Staff navigation">
          <Link href="/dashboard">Learner dashboard</Link><Link href="/staff" aria-current="page">Content workbench</Link>
          <form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <section className="map-intro">
        <p className="eyebrow">CONTROLLED CONTENT PIPELINE</p>
        <h1>Clinical content workbench</h1>
        <p className="muted">Draft, review and publish nursing education through separate permissions. Automated checks do not replace clinical judgment.</p>
      </section>
      {success?<p className="form-success" role="status">{success}</p>:null}
      {error?<p className="form-error" role="alert">{error}</p>:null}

      <section className="staff-role-strip" aria-label="Your active staff roles">
        {roles.filter((role)=>roleMap[role]).map((role)=><span className="staff-role-pill" key={role}>{role.replaceAll("_"," ")}</span>)}
      </section>

      <nav className="staff-workflow-nav" aria-label="Workbench sections">
        {roleMap.content_editor?<><a href="#content-builder">Build content</a><a href="#clinical-references">References</a><a href="#submission-queue">My drafts</a></>:null}
        {roleMap.clinical_reviewer?<a href="#clinical-review">Clinical review</a>:null}
        {roleMap.publisher||roleMap.administrator?<a href="#publishing">Publishing</a>:null}
        {roleMap.administrator?<a href="#staff-access">Staff access</a>:null}
      </nav>

      {roleMap.content_editor?<>
        <section className="progress-section" id="content-builder">
          <div className="section-heading"><div><p className="eyebrow">CONTENT EDITOR</p><h2>Build a draft quest</h2></div></div>
          <div className="staff-grid">
            <article className="staff-card staff-card-wide">
              <h3>Map all Foundations quests</h3>
              <p className="muted">Creates a single draft learning quest for each of the 12 approved Foundations levels. Reuses the existing Level 1 quest, preserves existing draft data, and refuses ambiguous levels or multiple existing quests.</p>
              <form action={ensureFoundationsQuestMapAction}><button className="primary-button" type="submit">Create / verify 12-level quest map</button></form>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Bulk register Foundations references</h3>
              <p className="muted">Paste the references array from one or more Foundations draft packages. Matching is by exact HTTPS source URL. Existing rows are reused; legacy duplicates are not deleted or overwritten.</p>
              <form action={bulkImportClinicalReferencesAction} className="staff-form">
                <label>Reference bundle JSON<textarea name="referencesJson" rows={8} required placeholder={'[{"key":"NMCN_CODE","title":"Code of Professional Conduct for Nurses and Midwives in Nigeria","issuing_organization":"Nursing and Midwifery Council of Nigeria","jurisdiction":"Nigeria","source_url":"https://www.nmcn.gov.ng/codec.html"}]'}/></label>
                <button className="primary-button" type="submit">Register / map reference keys</button>
              </form>
            </article>
            <article className="staff-card">
              <h3>Create quest</h3>
              <form action={createQuestAction} className="staff-form">
                <label>Draft level<select name="levelId" required defaultValue=""><option value="" disabled>Select a level</option>{levels.map((level)=><option value={level.id} key={level.id}>{level.title} · {relationTitle(level.regions)}</option>)}</select></label>
                <label>Quest slug<input name="slug" placeholder="patient-assessment-intro" pattern="[a-z0-9]+(-[a-z0-9]+)*" required/></label>
                <label>Quest title<input name="title" minLength={3} maxLength={160} required/></label>
                <label>Description<textarea name="description" rows={2}/></label>
                <label>Quest type<select name="questType" defaultValue="lesson"><option value="lesson">Lesson</option><option value="practice">Practice</option><option value="case">Case</option><option value="boss_battle">Boss battle</option><option value="review">Review</option></select></label>
                <label>Sort order<input name="sortOrder" type="number" min={1} required/></label>
                <label>Topic IDs (comma-separated)<input name="topicIds" placeholder="Optional topic UUIDs"/></label>
                <button className="primary-button" type="submit">Create draft quest</button>
              </form>
              <details className="staff-reference-list">
                <summary>Available learning topics and IDs</summary>
                {topics.map((topic)=><p key={topic.id}><strong>{topic.title}</strong><code>{topic.id}</code></p>)}
              </details>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Import one Foundations lesson package</h3>
              <p className="muted">Paste the complete JSON for one level package from the repository. The importer maps its package slug to the existing production level, creates/reuses its draft quest, resolves reference keys by source URL, and imports the lesson. Scored questions are deliberately held back until their private answer keys are supplied.</p>
              <form action={importFoundationsLessonPackageAction} className="staff-form">
                <label>Foundations level package JSON<textarea name="packageJson" rows={12} required placeholder="Paste one complete content/drafts/foundations-realm level package JSON file."/></label>
                <button className="primary-button" type="submit">Map and import lesson package</button>
              </form>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Import complete Foundations assessment package</h3>
              <p className="muted">Imports the lesson and its scored questions using a separate private answer-key overlay. The overlay must contain exactly one key per question slug. Keep it out of the public repository and never paste learner-visible answers into it. Imported records remain drafts.</p>
              <form action={importFoundationsAssessmentPackageAction} className="staff-form">
                <label>Foundations level package JSON<textarea name="packageJson" rows={10} required placeholder="Paste the complete level package JSON, including its lesson, questions and references."/></label>
                <label>Private answer-key overlay JSON<textarea name="privateOverlay" rows={8} required placeholder={'{"answer_keys":{"exact-question-slug":{"answer_key":{"answer":"..."},"scoring_rules":{}}}}'}/></label>
                <button className="primary-button" type="submit">Import lesson and scored questions securely</button>
              </form>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Import a Foundations clinical-case package</h3>
              <p className="muted">Stores the case brief as a non-scored clinical_case item and each decision point as a separate scored question. Every decision point requires its own private answer key and source mapping. Medication-related cases must declare two independent qualified reviewers.</p>
              <form action={importFoundationsClinicalCasePackageAction} className="staff-form">
                <label>Clinical-case package JSON<textarea name="casePackageJson" rows={10} required placeholder="Paste one complete clinical-case package JSON."/></label>
                <label>Private decision-point answer-key overlay JSON<textarea name="privateOverlay" rows={8} required placeholder={'{"answer_keys":{"exact-decision-slug":{"answer_key":{"answer":"..."},"scoring_rules":{}}}}'}/></label>
                <button className="primary-button" type="submit">Import case and decision points securely</button>
              </form>
            </article>
            <article className="staff-card">
              <h3>Create content item</h3>
              <form action={createItemAction} className="staff-form">
                <label>Draft quest<select name="questId" required defaultValue=""><option value="" disabled>Select a quest</option>{quests.map((quest)=><option value={quest.id} key={quest.id}>{quest.title} · {relationTitle(quest.levels)}</option>)}</select></label>
                <label>Item slug<input name="slug" placeholder="assessment-purpose-lesson" pattern="[a-z0-9]+(-[a-z0-9]+)*" required/></label>
                <label>Item type<select name="itemType" defaultValue="question"><option value="lesson">Lesson</option><option value="question">Question</option></select></label>
                <label>Sort order<input name="sortOrder" type="number" min={1} required/></label>
                <label className="staff-checkbox"><input name="isRequired" type="checkbox" defaultChecked/> Required for quest completion</label>
                <button className="primary-button" type="submit">Create content item</button>
              </form>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Bulk import draft questions</h3>
              <p className="muted">Import a validated JSON array of questions in one operation. Content items, learner-visible versions and private answer keys are created atomically. Each question must include its own reference_ids array. A failed record rolls back the entire bundle. Imported content remains draft.</p>
              <form action={bulkImportQuestionsAction} className="staff-form">
                <label>Draft quest<select name="questId" required defaultValue=""><option value="" disabled>Select a quest</option>{quests.map((quest)=><option value={quest.id} key={quest.id}>{quest.title} · {relationTitle(quest.levels)}</option>)}</select></label>
                <label>Question bundle JSON<textarea name="questionsJson" rows={14} required placeholder={'Paste the complete question bundle JSON array here. Each record includes slug, sort_order, content_json, answer_key, rationale and question-specific reference_ids.'}/></label>
                <button className="primary-button" type="submit">Import question bundle securely</button>
              </form>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Bulk import draft lessons</h3>
              <p className="muted">Imports lessons and their clinical references atomically. Each record needs slug, sort_order, content_json, rationale and reference_ids (UUIDs). Imported versions remain drafts and are never submitted or published automatically.</p>
              <form action={bulkImportLessonsAction} className="staff-form">
                <label>Draft quest<select name="questId" required defaultValue=""><option value="" disabled>Select a quest</option>{quests.map((quest)=><option value={quest.id} key={quest.id}>{quest.title} · {relationTitle(quest.levels)}</option>)}</select></label>
                <label>Lesson bundle JSON<textarea name="lessonsJson" rows={12} required placeholder={'[{"slug":"lesson-slug","sort_order":1,"content_json":{"title":"Lesson title","body":"Lesson text"},"rationale":"Why this lesson matters.","reference_ids":["reference-uuid"]}]'}/></label>
                <button className="primary-button" type="submit">Import lesson bundle securely</button>
              </form>
            </article>
            <article className="staff-card">
              <h3>Register clinical reference</h3>
              <form action={createReferenceAction} className="staff-form">
                <label>Reference title<input name="title" minLength={5} required/></label>
                <label>Issuing organization<input name="organization" required/></label>
                <label>Jurisdiction<input name="jurisdiction" placeholder="Nigeria / International" required/></label>
                <label>HTTPS source URL<input name="sourceUrl" type="url" placeholder="https://" required/></label>
                <label>Publication date<input name="publicationDate" type="date"/></label>
                <label>Last updated<input name="updatedDate" type="date"/></label>
                <label>Notes<textarea name="notes" rows={2}/></label>
                <button className="primary-button" type="submit">Register reference</button>
              </form>
            </article>
            <article className="staff-card staff-card-wide">
              <h3>Create versioned lesson or question</h3>
              <p className="muted">Question answer keys are stored privately. Use the current supported question formats and include a rationale.</p>
              <form action={createVersionAction} className="staff-form staff-form-two">
                <label>Content item<select name="contentItemId" required defaultValue=""><option value="" disabled>Select an item</option>{items.map((item)=><option value={item.id} key={item.id}>{item.slug} · {item.item_type} · {relationTitle(item.quests)}</option>)}</select></label>
                <label>Evaluator version<input name="evaluatorVersion" placeholder="format-evaluators-v1 (questions only)"/></label>
                <label className="staff-full">Learner-visible content JSON<textarea name="contentJson" rows={9} required placeholder={'{"schema_version":1,"question_format":"mcq","prompt":"...","options":[{"id":"a","text":"..."},{"id":"b","text":"..."}],"explanation":"..."}'}/></label>
                <label>Private answer key JSON<textarea name="answerKey" rows={4} placeholder={'{"answer":"a"}'}/></label>
                <label>Private scoring rules JSON<textarea name="scoringRules" rows={4} defaultValue="{}"/></label>
                <label className="staff-full">Clinical rationale<textarea name="rationale" rows={3} minLength={10} required/></label>
                <label className="staff-full">Clinical reference UUIDs (comma-separated)<input name="referenceIds" placeholder="Reference IDs from the list below" required/></label>
                <button className="primary-button staff-full" type="submit">Save draft version</button>
              </form>
            </article>
          </div>
        </section>
        <section className="progress-section" id="clinical-references">
          <div className="section-heading"><div><p className="eyebrow">REGISTERED SOURCES</p><h2>Clinical references</h2></div></div>
          <div className="staff-table">
            {references.map((reference)=><div className="staff-table-row" key={reference.id}>
              <div><strong>{reference.title}</strong><p>{reference.issuing_organization} · {reference.jurisdiction}</p><a href={reference.source_url} target="_blank" rel="noreferrer">{reference.source_url}</a></div>
              <code>{reference.id}</code>
            </div>)}
            {!references.length?<p className="muted">No clinical references registered yet.</p>:null}
          </div>
        </section>
        <section className="progress-section" id="submission-queue">
          <div className="section-heading"><div><p className="eyebrow">DRAFT VERSIONS</p><h2>Submit for review</h2></div></div>
          <div className="staff-table">
            {versions.filter((version)=>version.status==="draft"&&version.created_by===user.id).map((version)=>{
              const item=Array.isArray(version.content_items)?version.content_items[0]:version.content_items;
              return <div className="staff-table-row" key={version.id}>
                <div><strong>{item?.slug??"Content item"} · v{version.version_number}</strong><p>{item?.item_type} · {relationTitle(item?.quests)}</p><code>{version.id}</code></div>
                <form action={submitForReviewAction}><input type="hidden" name="versionId" value={version.id}/><button className="secondary-button" type="submit">Submit for clinical review</button></form>
              </div>;
            })}
            {!versions.some((version)=>version.status==="draft"&&version.created_by===user.id)?<p className="muted">No draft versions waiting for submission.</p>:null}
          </div>
        </section>
      </>:null}

      {roleMap.clinical_reviewer?<section className="progress-section clinical-review-workspace" id="clinical-review">
        <div className="section-heading"><div><p className="eyebrow">REVIEWER WORKSPACE</p><h2>Available for independent clinical review</h2><p className="muted">This queue lists all eligible versions awaiting review; it is not a named assignment list. Open the complete packet before recording your independent findings. Only qualified, authorised reviewers should submit decisions.</p></div></div>
        <div className="review-queue-summary" aria-label="Review queue summary">
          <div><strong>{reviewableVersions.length}</strong><span>Awaiting your review</span></div>
          <div><strong>{reviewPacketMap.size}</strong><span>Review packets available</span></div>
          <div><strong>{reviewableVersions.length-reviewPacketMap.size}</strong><span>Packets need attention</span></div>
        </div>
        <div className="staff-table">
          {reviewableVersions.map((version)=>{
            const item=Array.isArray(version.content_items)?version.content_items[0]:version.content_items;
            return <article className="staff-review-card" key={version.id}>
              <div><span className="mission-status">IN REVIEW</span><h3>{item?.slug??"Content item"} · v{version.version_number}</h3><p>{item?.item_type} · {relationTitle(item?.quests)}</p><p className="muted">Review requirement: {reviewPacketMap.get(version.id)?.required_independent_reviews??"Checking"} independent approval(s).</p><code>{version.id}</code>
                {reviewPacketMap.has(version.id)?<details className="review-packet" open>
                  <summary>Review content, proposed answer and clinical evidence</summary>
                  <h4>Question / learning content</h4>
                  <div className="review-content">
                    {typeof reviewPacketMap.get(version.id)?.content_json.prompt==="string"?<p><strong>{String(reviewPacketMap.get(version.id)?.content_json.prompt)}</strong></p>:null}
                    {Array.isArray(reviewPacketMap.get(version.id)?.content_json.options)?<ol>{(reviewPacketMap.get(version.id)?.content_json.options as {id?:string;text?:string}[]).map((option)=><li key={option.id??option.text}>{option.text??option.id}</li>)}</ol>:null}
                    {Array.isArray(reviewPacketMap.get(version.id)?.content_json.items)?<ol>{(reviewPacketMap.get(version.id)?.content_json.items as {id?:string;text?:string}[]).map((item)=><li key={item.id??item.text}>{item.text??item.id}</li>)}</ol>:null}
                    {Array.isArray(reviewPacketMap.get(version.id)?.content_json.left_items)?<><p><strong>Match these items:</strong></p><ul>{(reviewPacketMap.get(version.id)?.content_json.left_items as {id?:string;text?:string}[]).map((item)=><li key={item.id??item.text}>{item.text??item.id}</li>)}</ul><p><strong>Available matches:</strong></p><ul>{((reviewPacketMap.get(version.id)?.content_json.right_options??[]) as {id?:string;text?:string}[]).map((item)=><li key={item.id??item.text}>{item.text??item.id}</li>)}</ul></>:null}
                    {typeof reviewPacketMap.get(version.id)?.content_json.body==="string"?<p>{String(reviewPacketMap.get(version.id)?.content_json.body)}</p>:null}
                    {typeof reviewPacketMap.get(version.id)?.content_json.explanation==="string"?<p><strong>Prepared explanation:</strong> {String(reviewPacketMap.get(version.id)?.content_json.explanation)}</p>:null}
                    {typeof reviewPacketMap.get(version.id)?.content_json.unit==="string"?<p><strong>Required answer unit:</strong> {String(reviewPacketMap.get(version.id)?.content_json.unit)}</p>:null}
                    {typeof reviewPacketMap.get(version.id)?.content_json.scenario_title==="string"?<p><strong>Scenario:</strong> {String(reviewPacketMap.get(version.id)?.content_json.scenario_title)}</p>:null}
                  </div>
                  <h4>Clinical rationale</h4><p>{reviewPacketMap.get(version.id)?.rationale}</p>
                  <details className="review-packet">
                    <summary>Inspect complete submitted content data</summary>
                    <pre>{JSON.stringify(reviewPacketMap.get(version.id)?.content_json,null,2)}</pre>
                  </details>
                  {reviewPacketMap.get(version.id)?.answer_key!==null&&reviewPacketMap.get(version.id)?.answer_key!==undefined?<><h4>Proposed answer (private — for reviewer verification)</h4><pre>{JSON.stringify(reviewPacketMap.get(version.id)?.answer_key,null,2)}</pre><h4>Scoring rules</h4><pre>{JSON.stringify(reviewPacketMap.get(version.id)?.scoring_rules,null,2)}</pre></>:<p className="muted">No proposed answer key is attached to this content version.</p>}
                  <p>Independent approvals required: {reviewPacketMap.get(version.id)?.required_independent_reviews}</p>
                  <h4>Clinical references</h4>
                  {reviewPacketMap.get(version.id)?.references.map((reference,index)=><p key={index}><strong>{reference.title}</strong> · {reference.issuing_organization} · {reference.jurisdiction}{reference.publication_date?` · Published ${reference.publication_date}`: " · Publication date not supplied"}{reference.updated_date?` · Updated ${reference.updated_date}`:null}<br/><a href={reference.source_url} target="_blank" rel="noreferrer">{reference.source_url}</a>{reference.notes?<span className="muted">Source notes: {reference.notes}</span>:null}</p>)}
                </details>:<p className="form-error">Review packet unavailable: {reviewPacketErrors.get(version.id)??"Unknown packet-loading error"}. No decision form is available until this is resolved.</p>}
              </div>
              {reviewPacketMap.has(version.id)?<form action={recordReviewAction} className="staff-form">
                <input type="hidden" name="versionId" value={version.id}/>
                <h4>Your review and findings</h4>
                <p className="muted">Assess this item independently. Record the exact issue, corrected wording and evidence where needed. For calculation items, show your own working rather than relying on the proposed answer.</p>
                <label>Your professional designation
                  <select name="reviewerDesignation" required defaultValue="">
                    <option value="" disabled>Select your designation</option>
                    <option value="RN">Registered Nurse (RN)</option>
                    <option value="RM">Registered Midwife (RM)</option>
                    <option value="RN, RM">Registered Nurse and Midwife (RN, RM)</option>
                    <option value="BNSc">Bachelor of Nursing Science (BNSc)</option>
                    <option value="MSc Nursing">MSc Nursing</option>
                    <option value="PhD Nursing">PhD Nursing</option>
                    <option value="Other qualified designation">Other qualified designation</option>
                  </select>
                </label>
                <p className="muted">This designation is a reviewer declaration, not credential verification. Reviewer access must be granted only after the project owner independently verifies relevant professional registration and qualifications.</p>
                <label>Question assessment
                  <select name="questionAssessment" defaultValue={item?.item_type==="question"?"correct":"not_applicable"} required>
                    {item?.item_type==="question"?<>
                      <option value="correct">Question and proposed answer are correct</option>
                      <option value="needs_correction">Needs correction</option>
                      <option value="remove">Remove this question</option>
                    </>:<option value="not_applicable">Not applicable — review lesson/content using the overall note</option>}
                  </select>
                </label>
                <label>What needs attention? (question-specific comment)<textarea name="questionComment" rows={3} maxLength={4000} placeholder="Identify the exact clinical, factual, wording, option, explanation or safety issue."/></label>
                <label>Suggested corrected version<textarea name="suggestedCorrection" rows={4} maxLength={8000} placeholder="Write the exact replacement wording, corrected option, explanation or instruction. Leave blank if no correction is needed."/></label>
                <label>Evidence / policy / reference<textarea name="supportingEvidence" rows={3} maxLength={4000} placeholder="Give the guideline, source, page/section, or facility SOP that supports your finding."/></label>
                <label>Independent calculation and working (calculation items only)<textarea name="calculationWorking" rows={4} maxLength={4000} placeholder="Show formula, conversions, working, units, final answer and rounding. Leave blank for non-calculation items."/></label>
                <label>Overall decision
                  <select name="decision" defaultValue="" required>
                    <option value="" disabled>Select your decision after assessing the evidence</option>
                    <option value="approved">Approve — question assessed as correct / lesson acceptable</option>
                    <option value="changes_requested">Request changes — correction required</option>
                    <option value="rejected">Reject — question/content should be removed</option>
                  </select>
                </label>
                <p className="muted">Decision consistency: “Needs correction” must pair with “Request changes”; “Remove” must pair with “Reject”; “Correct” must not pair with “Reject”. The server checks this before recording a decision.</p>
                <label>Overall review note<textarea name="reviewNotes" rows={3} required minLength={5} maxLength={4000} placeholder="Summarise the reason for your overall decision and any package-level concerns."/></label>
                <p className="muted">Submitting records your independent review against this version. It does not edit or publish learner content. The content editor receives your findings and prepares a revised version where required.</p>
                <button className="primary-button" type="submit">Submit my clinical review</button>
              </form>:<p className="form-error">This review packet is unavailable. Submission is disabled until the complete packet can be loaded.</p>}
            </article>;
          })}
          {versionsLoadError?<p className="form-error" role="alert">The review queue could not be loaded: {versionsLoadError}. No review decision can be submitted until this is resolved.</p>:null}
          {reviewDecisionLoadError?<p className="form-error" role="alert">Your previous review decisions could not be checked: {reviewDecisionLoadError}. The queue is hidden to prevent duplicate or conflicting reviews.</p>:null}
          {!versionsLoadError&&!reviewDecisionLoadError&&!reviewableVersions.length?<p className="muted">
            {versions.some((version)=>version.status==="in_review")
              ? "There are submitted versions, but none are eligible for your account. They may be your own submissions or versions you have already reviewed."
              : "There are currently no content versions awaiting your review. No action is required from you right now. Draft items are not shown here, and versions already reviewed or published leave this queue."}
          </p>:null}
        </div>
      </section>:null}

      {roleMap.clinical_reviewer||roleMap.administrator?<section className="progress-section" id="clinical-error-reports">
        <div className="section-heading"><div><p className="eyebrow">PATIENT SAFETY</p><h2>Clinical error reports</h2></div></div>
        <p className="muted">Review learner reports about unsafe, inaccurate or unclear content. A report resolution does not automatically change or publish the reported content; create and review a corrected version through the normal content workflow.</p>
        <div className="staff-table">
          {reportsLoadError?<p className="form-error" role="alert">Could not load clinical error reports: {reportsLoadError}</p>:null}
          {reports.map((report)=><article className="staff-review-card" key={report.id}>
            <div>
              <span className="mission-status">{report.status.replaceAll("_"," ").toUpperCase()}</span>
              <h3>{report.category.replaceAll("_"," ")}</h3>
              <p>{report.description}</p>
              <p className="muted">Submitted {new Date(report.created_at).toLocaleString()} · Reporter {report.reporter_id.slice(0,8)}…</p>
              {report.content_version_id?<p>Content version: <code>{report.content_version_id}</code></p>:<p className="muted">No content version was attached.</p>}
              {report.resolution_notes?<p><strong>Review/resolution notes:</strong> {report.resolution_notes}</p>:null}
              {report.resolved_at?<p className="muted">Closed {new Date(report.resolved_at).toLocaleString()} by {report.resolved_by?.slice(0,8)}…</p>:null}
            </div>
            {report.status==="submitted"||report.status==="under_review"?<form action={resolveClinicalErrorReportAction} className="staff-form">
              <input type="hidden" name="reportId" value={report.id}/>
              <label>Update status<select name="status" defaultValue={report.status==="submitted"?"under_review":"resolved"}><option value="under_review">Under review</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option></select></label>
              <label>Review/resolution notes<textarea name="resolutionNotes" rows={3} minLength={10} maxLength={4000} required placeholder="Document what was checked and the action taken. Do not include patient-identifying information."/></label>
              <button className="primary-button" type="submit">Save report review</button>
            </form>:null}
          </article>)}
          {!reportsLoadError&&!reports.length?<p className="muted">No clinical error reports have been submitted.</p>:null}
        </div>
      </section>:null}

      {roleMap.publisher||roleMap.administrator?<section className="progress-section" id="publishing">
        <div className="section-heading"><div><p className="eyebrow">PUBLISHER</p><h2>Reviewed versions</h2></div></div>
        <div className="staff-table">
          {versions.filter((version)=>version.status==="reviewed").map((version)=>{
            const item=Array.isArray(version.content_items)?version.content_items[0]:version.content_items;
            return <div className="staff-table-row" key={version.id}>
              <div><strong>{item?.slug??"Content item"} · v{version.version_number}</strong><p>{item?.item_type} · {relationTitle(item?.quests)}</p><code>{version.id}</code></div>
              <form action={publishVersionAction}><input type="hidden" name="versionId" value={version.id}/><button className="primary-button" type="submit">Publish version</button></form>
            </div>;
          })}
          {!versions.some((version)=>version.status==="reviewed")?<p className="muted">No versions have completed independent review.</p>:null}
        </div>
        <article className="staff-card staff-card-wide">
          <h3>Publish a level bundle</h3>
          <p className="muted">The database checks that every quest has content, a required question, a published latest version and a private answer key before release.</p>
          <form action={publishLevelAction} className="staff-form">
            <label>Draft level<select name="levelId" required defaultValue=""><option value="" disabled>Select a level</option>{levels.map((level)=><option value={level.id} key={level.id}>{level.title} · {relationTitle(level.regions)}</option>)}</select></label>
            <button className="primary-button" type="submit">Publish complete level bundle</button>
          </form>
        </article>
      </section>:null}

      {roleMap.administrator?<section className="progress-section" id="staff-access">
        <div className="section-heading"><div><p className="eyebrow">ADMINISTRATOR</p><h2>Staff access</h2></div></div>
        <article className="staff-card">
          <h3>Grant a staff role</h3>
          <form action={grantRoleAction} className="staff-form">
            <label>User UUID<input name="userId" required placeholder="Supabase auth user UUID"/></label>
            <label>Role<select name="role" defaultValue="content_editor"><option value="content_editor">Content editor</option><option value="clinical_reviewer">Clinical reviewer</option><option value="publisher">Publisher</option><option value="assessor">Assessor</option><option value="administrator">Administrator</option></select></label>
            <button className="primary-button" type="submit">Grant role</button>
          </form>
        </article>
        <div className="staff-table">
          {staffLoadError?<p className="form-error" role="alert">Could not load staff roles: {staffLoadError}</p>:null}
          {staff.map((member,index)=><div className="staff-table-row" key={member.user_id+member.role+index}>
            <div><strong>{member.display_name||member.email}</strong><p>{member.email} · {member.role.replaceAll("_"," ")}</p><code>{member.user_id}</code></div>
            <form action={revokeRoleAction}><input type="hidden" name="userId" value={member.user_id}/><input type="hidden" name="role" value={member.role}/><button className="secondary-button" type="submit">Revoke role</button></form>
          </div>)}
          {!staffLoadError&&!staff.length?<p className="muted">No staff roles have been granted.</p>:null}
        </div>
      </section>:null}

      <p className="legal-note">Clinical publication requires qualified independent human review. Automated checks and AI assistance do not establish clinical correctness or authorize publication.</p>
    </main>
  );
}
