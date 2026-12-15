import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { completeOnboarding } from "./actions";

const pathways = [
  { value:"nursing_student",number:"01",title:"Nursing Student",description:"Build strong foundations, prepare for exams and strengthen clinical reasoning." },
  { value:"intern_nurse",number:"02",title:"Intern Nurse",description:"Connect your knowledge with supervised practice and grow your confidence." },
  { value:"newly_qualified_nurse",number:"03",title:"Newly Qualified Nurse",description:"Strengthen decision-making as you transition into professional practice." },
  { value:"experienced_nurse",number:"04",title:"Experienced Nurse",description:"Refresh knowledge, revisit essential skills and continue developing." },
] as const;
const interests = [["assessment","Patient assessment"],["clinical_skills","Clinical skills"],["pharmacology","Pharmacology"],["medical_surgical","Medical-surgical nursing"],["maternal_child","Maternal and child health"],["emergency","Emergency nursing"],["infection_prevention","Infection prevention"],["professional_practice","Professional practice"]] as const;
const goals = [["clinical_reasoning","Improve clinical reasoning"],["exam_preparation","Prepare for nursing exams"],["medication_safety","Strengthen medication safety"],["patient_assessment","Improve patient assessment"],["clinical_confidence","Build clinical confidence"],["knowledge_refresh","Refresh nursing knowledge"]] as const;

export default async function OnboardingPage({searchParams}:{searchParams:Promise<{error?:string}>}) {
  const {error}=await searchParams;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect("/login");
  const {data:profile}=await supabase.from("profiles").select("display_name,pathway,onboarding_completed_at").eq("id",user.id).maybeSingle();
  if(profile?.onboarding_completed_at) redirect("/dashboard");
  const suggestedName=profile?.display_name||String(user.user_metadata?.display_name??"")||user.email?.split("@")[0]||"";
  return <main className="auth-shell onboarding-shell"><section className="onboarding-card onboarding-wide">
    <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
    <p className="eyebrow">YOUR NURSING JOURNEY STARTS HERE</p>
    <h1>Let&apos;s make your learning count.</h1>
    <p className="muted">Tell us a little about your nursing journey. Optional details can be skipped and updated later.</p>
    {error?<p className="form-error" role="alert">{error}</p>:null}
    <form action={completeOnboarding} className="onboarding-form profile-form">
      <label htmlFor="displayName">What should we call you?</label>
      <input id="displayName" name="displayName" minLength={2} maxLength={80} defaultValue={suggestedName} required />
      <fieldset className="pathway-options"><legend>Which pathway best describes you?</legend>
        {pathways.map((p)=><label className="pathway-option" key={p.value}><input type="radio" name="pathway" value={p.value} defaultChecked={profile?.pathway===p.value} required/><span className="pathway-option-number">{p.number}</span><span className="pathway-option-copy"><strong>{p.title}</strong><span>{p.description}</span></span></label>)}
      </fieldset>
      <div className="profile-field-grid">
        <div><label htmlFor="country">Country <span className="optional-label">Optional</span></label><input id="country" name="country" maxLength={80} placeholder="e.g. Nigeria"/></div>
        <div><label htmlFor="institution">School or institution <span className="optional-label">Optional</span></label><input id="institution" name="institution" maxLength={120} placeholder="e.g. Ahmadu Bello University"/></div>
        <div><label htmlFor="studyYear">Current study year <span className="optional-label">If studying</span></label><select id="studyYear" name="studyYear" defaultValue=""><option value="">Not applicable / skip</option>{["100","200","300","400","500","600"].map(y=><option key={y} value={y}>{y} Level</option>)}<option value="other">Other</option></select></div>
        <div><label htmlFor="yearsExperience">Nursing experience <span className="optional-label">If qualified</span></label><select id="yearsExperience" name="yearsExperience" defaultValue=""><option value="">Not applicable / skip</option><option value="under_1">Less than 1 year</option><option value="1_2">1–2 years</option><option value="3_5">3–5 years</option><option value="6_10">6–10 years</option><option value="over_10">More than 10 years</option></select></div>
      </div>
      <fieldset className="profile-choice-group"><legend>Topics you are interested in <span className="optional-label">Choose any</span></legend><div className="profile-choice-grid">{interests.map(([v,l])=><label key={v}><input type="checkbox" name="interests" value={v}/><span>{l}</span></label>)}</div></fieldset>
      <fieldset className="profile-choice-group"><legend>What would you like to achieve? <span className="optional-label">Choose any</span></legend><div className="profile-choice-grid">{goals.map(([v,l])=><label key={v}><input type="checkbox" name="goals" value={v}/><span>{l}</span></label>)}</div></fieldset>
      <button type="submit" className="primary-button">Complete my profile</button>
    </form>
    <p className="legal-note">Your pathway and profile personalise education. They do not establish professional registration or clinical competence. We do not ask for registration numbers, date of birth or home address.</p>
  </section></main>;
}
