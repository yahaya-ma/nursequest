"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const allowedPathways = [
  "nursing_student",
  "intern_nurse",
  "newly_qualified_nurse",
  "experienced_nurse",
] as const;

export async function updateProfile(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const pathway = String(formData.get("pathway") ?? "");

  if (displayName.length < 2 || displayName.length > 80) {
    redirect("/profile?error=Enter%20a%20name%20between%202%20and%2080%20characters");
  }
  if (!allowedPathways.includes(pathway as (typeof allowedPathways)[number])) {
    redirect("/profile?error=Choose%20a%20valid%20learning%20pathway");
  }

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login");

  const { data: updatedProfile, error } = await supabase
    .from("profiles")
    .update({ display_name: displayName, pathway })
    .eq("id", user.id)
    .select("id")
    .single();

  if (error || !updatedProfile) {
    redirect("/profile?error=Your%20profile%20could%20not%20be%20saved.%20Please%20try%20again");
  }

  redirect("/profile?saved=1");
}
