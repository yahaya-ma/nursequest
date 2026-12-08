"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const allowedPathways = [
  "nursing_student",
  "intern_nurse",
  "newly_qualified_nurse",
  "experienced_nurse",
] as const;

export async function completeOnboarding(formData: FormData) {
  const pathway = String(formData.get("pathway") ?? "");
  const displayName = String(formData.get("displayName") ?? "").trim();

  if (!allowedPathways.includes(pathway as (typeof allowedPathways)[number])) {
    redirect("/onboarding?error=Choose%20a%20valid%20learning%20pathway");
  }
  if (displayName.length < 2 || displayName.length > 80) {
    redirect("/onboarding?error=Enter%20a%20name%20between%202%20and%2080%20characters");
  }

  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) redirect("/login");

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: displayName,
      pathway,
      onboarding_completed_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) {
    redirect("/onboarding?error=We%20could%20not%20save%20your%20profile.%20Please%20try%20again");
  }

  redirect("/dashboard");
}
