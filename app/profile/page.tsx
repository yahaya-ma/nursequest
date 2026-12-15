import Link from "next/link";
import { redirect } from "next/navigation";
import LearnerNav from "@/components/learner-nav";
import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "./actions";

const pathways=[["nursing_student","Nursing Student"],["intern_nurse","Intern Nurse"],["newly_qualified_nurse","Newly Qualified Nurse"],["experienced_nurse","Experienced Nurse"]] as const;
const interests=[["assessment","Patient assessment"],["clinical_skills","Clinical skills"],["pharmacology","Pharmacology"],["medical_surgical","Medical-surgical nursing"],["maternal_child","Maternal and child health"],["emergency","Emergency nursing"],["infection_prevention","Infection prevention"],["professional_practice","Professional practice"]] as const;
const goals=[["clinical_reasoning","Improve clinical reasoning"],["exam_preparation","Prepare for nursing exams"],["medication_safety","Strengthen medication safety"],["patient_assessment","Improve patient assessment"],["clinical_confidence","Build clinical confidence"],["knowledge_refresh","Refresh nursing knowledge"]] as const;
const studyYears=[["100","100 Level"],["200","200 Level"],["300","300 Level"],["400","400 Level"],["500","500 Level"],["600","600 Level"],["other","Other"]];
const experience=[["under_1","Less than 1 year"],["1_2","1–2 years"],["3_5","3–5 years"],["6_10","6–10 years"],["over_10","More than 10 years"]];
const label=(items:readonly (readonly string[])[],value:string|null|undefined)=>items.find(([key])=>key===value)?.[1]??"Not added";
const selected=(values:string[]|null,items:readonly (readonly string[])[])=>items.filter(([key])=>values?.includes(key)).map(([,name])=>name);

export default async function ProfilePage({searchParams}:{searchParams:Promise<{error?:string;saved?:string;edit?:string}>}) {
 const {error,saved,edit}=await searchParams; const isEditing=edit==="1"||Boolean(error);
 const supabase=await createClient(); const {data:{user}}=await supabase.auth.getUser(); if(!user) redirect("/login");
 const {data:profile}=await supabase.from("profiles").select("display_name,pathway,onboarding_completed_at,country,institution,study_year,years_experience,learning_interests,learning_goals").eq("id",user.id).maybeSingle();
 if(!profile?.onboarding_completed_at) redirect("/onboarding");
 const name=profile.display_name||"NurseQuest learner";
 return <main className="dashboard-shell"><LearnerNav active="profile"/><section className="profile-panel profile-journey">
  <p className="eyebrow">YOUR ACCOUNT</p><h1>My Nursing Journey</h1><p className="muted">Your learning identity, interests and goals in one place.</p>
  {saved?<p className="form-success" role="status">Your profile has been updated.</p>:null}{error?<p className="form-error" role="alert">{error}</p>:null}
  <div className="profile-identity-card"><div className="profile-avatar" aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</div><div><h2>{name}</h2><p>{label(pathways,profile.pathway)}</p><span>{user.email}</span></div></div>
  {isEditing?<form action={updateProfile} className="profile-form journey-edit-form">
   <label htmlFor="displayName">Display name</label><input id="displayName" name="displayName" minLength={2} maxLength={80} defaultValue={profile.display_name??""} required/>
   <fieldset className="pathway-options"><legend>Learning pathway</legend>{pathways.map(([v,l])=><label className="profile-pathway" key={v}><input type="radio" name="pathway" value={v} defaultChecked={profile.pathway===v} required/><span>{l}</span></label>)}</fieldset>
   <div className="profile-field-grid"><div><label htmlFor="country">Country</label><input id="country" name="country" maxLength={80} defaultValue={profile.country??""} placeholder="Country"/></div><div><label htmlFor="institution">School or institution</label><input id="institution" name="institution" maxLength={120} defaultValue={profile.institution??""} placeholder="Institution"/></div><div><label htmlFor="studyYear">Current study year</label><select id="studyYear" name="studyYear" defaultValue={profile.study_year??""}><option value="">Not applicable / skip</option>{studyYears.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div><div><label htmlFor="yearsExperience">Nursing experience</label><select id="yearsExperience" name="yearsExperience" defaultValue={profile.years_experience??""}><option value="">Not applicable / skip</option>{experience.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div></div>
   <fieldset className="profile-choice-group"><legend>Topics of interest</legend><div className="profile-choice-grid">{interests.map(([v,l])=><label key={v}><input type="checkbox" name="interests" value={v} defaultChecked={profile.learning_interests?.includes(v)}/><span>{l}</span></label>)}</div></fieldset>
   <fieldset className="profile-choice-group"><legend>Learning goals</legend><div className="profile-choice-grid">{goals.map(([v,l])=><label key={v}><input type="checkbox" name="goals" value={v} defaultChecked={profile.learning_goals?.includes(v)}/><span>{l}</span></label>)}</div></fieldset>
   <div className="profile-actions"><button className="primary-button" type="submit">Save changes</button><Link className="profile-cancel" href="/profile">Cancel</Link></div>
  </form>:<>
   <div className="profile-section-heading"><h2>About me</h2><Link href="/profile?edit=1">Edit profile</Link></div>
   <div className="profile-details profile-detail-grid">
    <div className="profile-detail"><span className="profile-detail-label">Country</span><p>{profile.country||"Not added"}</p></div>
    <div className="profile-detail"><span className="profile-detail-label">School / institution</span><p>{profile.institution||"Not added"}</p></div>
    <div className="profile-detail"><span className="profile-detail-label">Study year</span><p>{label(studyYears,profile.study_year)}</p></div>
    <div className="profile-detail"><span className="profile-detail-label">Nursing experience</span><p>{label(experience,profile.years_experience)}</p></div>
   </div>
   <div className="profile-section-heading"><h2>Topics I&apos;m interested in</h2></div><div className="profile-chip-list">{selected(profile.learning_interests,interests).map(x=><span key={x}>{x}</span>)}{!profile.learning_interests?.length?<p className="muted">No interests selected yet.</p>:null}</div>
   <div className="profile-section-heading"><h2>My learning goals</h2></div><div className="profile-chip-list">{selected(profile.learning_goals,goals).map(x=><span key={x}>{x}</span>)}{!profile.learning_goals?.length?<p className="muted">No goals selected yet.</p>:null}</div>
  </>}
  <div className="profile-progress-link"><div><strong>Your learning progress</strong><p>See your XP, streaks, achievements, topic mastery and learning history.</p></div><Link className="primary-button" href="/progress">View progress</Link></div>
  <p className="legal-note">Your pathway and learning profile personalise education. They do not establish professional registration or clinical competence. Game scores are not proof of clinical competence.</p>
 </section></main>;
}
