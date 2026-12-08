"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) redirect("/login?error=Enter%20your%20email%20and%20password");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) redirect(`/login?error=${encodeURIComponent("Unable to sign in. Check your details and try again.")}`);
  redirect("/dashboard");
}

export async function signUp(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (displayName.length < 2 || displayName.length > 80) {
    redirect("/signup?error=Enter%20a%20name%20between%202%20and%2080%20characters");
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) redirect("/signup?error=Enter%20a%20valid%20email");
  if (password.length < 8) redirect("/signup?error=Use%20a%20password%20with%20at%20least%208%20characters");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")}/auth/callback`,
    },
  });

  if (error) redirect(`/signup?error=${encodeURIComponent("Account creation failed. Check your details or try signing in.")}`);
  if (data.session) redirect("/onboarding");
  redirect("/check-email");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
