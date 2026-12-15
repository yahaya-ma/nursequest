"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const allowedPathways = ["nursing_student","intern_nurse","newly_qualified_nurse","experienced_nurse"] as const;
const allowedStudyYears = ["100","200","300","400","500","600","other"] as const;
const allowedExperience = ["under_1","1_2","3_5","6_10","over_10"] as const;
const allowedInterests = ["assessment","clinical_skills","pharmacology","medical_surgical","maternal_child","emergency","infection_prevention","professional_practice"] as const;
const allowedGoals = ["clinical_reasoning","exam_preparation","medication_safety","patient_assessment","clinical_confidence","knowledge_refresh"] as const;

function values(formData: FormData, key: string) {
  return formData.getAll(key).map((value) => String(value)).filter(Boolean);
}
function validList<T extends readonly string[]>(items: string[], allowed: T) {
  return items.length <= allowed.length && items.every((item) => allowed.includes(item as T[number])) && new Set(items).size === items.length;
}

export async function completeOnboarding(formData: FormData) {
  const pathway = String(formData.get("pathway") ?? "");
  const displayName = String(formData.get("displayName") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const institution = String(formData.get("institution") ?? "").trim();
  const studyYear = String(formData.get("studyYear") ?? "");
  const yearsExperience = String(formData.get("yearsExperience") ?? "");
  const interests = values(formData, "interests");
  const goals = values(formData, "goals");

  if (!allowedPathways.includes(pathway as (typeof allowedPathways)[number])) redirect("/onboarding?error=Choose%20a%20valid%20learning%20pathway");
  if (displayName.length < 2 || displayName.length > 80) redirect("/onboarding?error=Enter%20a%20name%20between%202%20and%2080%20characters");
  if (country.length > 80 || institution.length > 120) redirect("/onboarding?error=Please%20shorten%20your%20country%20or%20institution");
  if (studyYear && !allowedStudyYears.includes(studyYear as (typeof allowedStudyYears)[number])) redirect("/onboarding?error=Choose%20a%20valid%20study%20year");
  if (yearsExperience && !allowedExperience.includes(yearsExperience as (typeof allowedExperience)[number])) redirect("/onboarding?error=Choose%20a%20valid%20experience%20range");
  if (!validList(interests, allowedInterests) || !validList(goals, allowedGoals)) redirect("/onboarding?error=Choose%20valid%20learning%20interests%20and%20goals");

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) redirect("/login");

  const { error } = await supabase.from("profiles").update({
    display_name: displayName,
    pathway,
    country: country || null,
    institution: institution || null,
    study_year: pathway === "nursing_student" ? studyYear || null : null,
    years_experience: pathway !== "nursing_student" ? yearsExperience || null : null,
    learning_interests: interests,
    learning_goals: goals,
    onboarding_completed_at: new Date().toISOString(),
  }).eq("id", user.id);

  if (error) redirect("/onboarding?error=We%20could%20not%20save%20your%20profile.%20Please%20try%20again");
  redirect("/dashboard");
}

export async function updateProfile(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const pathway = String(formData.get("pathway") ?? "");
  const country = String(formData.get("country") ?? "").trim();
  const institution = String(formData.get("institution") ?? "").trim();
  const studyYear = String(formData.get("studyYear") ?? "");
  const yearsExperience = String(formData.get("yearsExperience") ?? "");
  const interests = values(formData, "interests");
  const goals = values(formData, "goals");

  if (displayName.length < 2 || displayName.length > 80) redirect("/profile?error=Enter%20a%20name%20between%202%20and%2080%20characters");
  if (!allowedPathways.includes(pathway as (typeof allowedPathways)[number])) redirect("/profile?error=Choose%20a%20valid%20learning%20pathway");
  if (country.length > 80 || institution.length > 120) redirect("/profile?error=Please%20shorten%20your%20country%20or%20institution");
  if (studyYear && !allowedStudyYears.includes(studyYear as (typeof allowedStudyYears)[number])) redirect("/profile?error=Choose%20a%20valid%20study%20year");
  if (yearsExperience && !allowedExperience.includes(yearsExperience as (typeof allowedExperience)[number])) redirect("/profile?error=Choose%20a%20valid%20experience%20range");
  if (!validList(interests, allowedInterests) || !validList(goals, allowedGoals)) redirect("/profile?error=Choose%20valid%20learning%20interests%20and%20goals");

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login");

  const { data: updated, error } = await supabase.from("profiles").update({
    display_name: displayName,
    pathway,
    country: country || null,
    institution: institution || null,
    study_year: pathway === "nursing_student" ? studyYear || null : null,
    years_experience: pathway !== "nursing_student" ? yearsExperience || null : null,
    learning_interests: interests,
    learning_goals: goals,
  }).eq("id", user.id).select("id").single();

  if (error || !updated) redirect("/profile?error=Your%20profile%20could%20not%20be%20saved.%20Please%20try%20again");
  redirect("/profile?saved=1");
}
