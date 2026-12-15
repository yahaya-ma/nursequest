"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const pathways = ["nursing_student","intern_nurse","newly_qualified_nurse","experienced_nurse"] as const;
const studyYears = ["100","200","300","400","500","600","other"] as const;
const experienceRanges = ["under_1","1_2","3_5","6_10","over_10"] as const;
const interestsAllowed = ["assessment","clinical_skills","pharmacology","medical_surgical","maternal_child","emergency","infection_prevention","professional_practice"] as const;
const goalsAllowed = ["clinical_reasoning","exam_preparation","medication_safety","patient_assessment","clinical_confidence","knowledge_refresh"] as const;
const getValues = (data: FormData, key: string) => data.getAll(key).map(String).filter(Boolean);
const validList = (items: string[], allowed: readonly string[]) => items.length <= allowed.length && items.every((item) => allowed.includes(item)) && new Set(items).size === items.length;

export async function updateProfile(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const pathway = String(formData.get("pathway") ?? "");
  const country = String(formData.get("country") ?? "").trim();
  const institution = String(formData.get("institution") ?? "").trim();
  const studyYear = String(formData.get("studyYear") ?? "");
  const yearsExperience = String(formData.get("yearsExperience") ?? "");
  const interests = getValues(formData, "interests");
  const goals = getValues(formData, "goals");

  if (displayName.length < 2 || displayName.length > 80) redirect("/profile?error=Enter%20a%20name%20between%202%20and%2080%20characters");
  if (!pathways.includes(pathway as (typeof pathways)[number])) redirect("/profile?error=Choose%20a%20valid%20learning%20pathway");
  if (country.length > 80 || institution.length > 120) redirect("/profile?error=Please%20shorten%20your%20country%20or%20institution");
  if (studyYear && !studyYears.includes(studyYear as (typeof studyYears)[number])) redirect("/profile?error=Choose%20a%20valid%20study%20year");
  if (yearsExperience && !experienceRanges.includes(yearsExperience as (typeof experienceRanges)[number])) redirect("/profile?error=Choose%20a%20valid%20experience%20range");
  if (!validList(interests, interestsAllowed) || !validList(goals, goalsAllowed)) redirect("/profile?error=Choose%20valid%20learning%20interests%20and%20goals");

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login");

  const { data, error } = await supabase.from("profiles").update({
    display_name: displayName, pathway, country: country || null, institution: institution || null,
    study_year: pathway === "nursing_student" ? studyYear || null : null,
    years_experience: pathway !== "nursing_student" ? yearsExperience || null : null,
    learning_interests: interests, learning_goals: goals,
  }).eq("id", user.id).select("id").single();

  if (error || !data) redirect("/profile?error=Your%20profile%20could%20not%20be%20saved.%20Please%20try%20again");
  redirect("/profile?saved=1");
}
