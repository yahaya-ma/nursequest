import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { completeOnboarding } from "./actions";

const pathways = [
  {
    value: "nursing_student",
    number: "01",
    title: "Nursing Student",
    description: "Build strong foundations, prepare for exams and strengthen clinical reasoning.",
  },
  {
    value: "intern_nurse",
    number: "02",
    title: "Intern Nurse",
    description: "Connect your knowledge with supervised practice and grow your confidence.",
  },
  {
    value: "newly_qualified_nurse",
    number: "03",
    title: "Newly Qualified Nurse",
    description: "Strengthen decision-making as you transition into professional practice.",
  },
  {
    value: "experienced_nurse",
    number: "04",
    title: "Experienced Nurse",
    description: "Refresh knowledge, revisit essential skills and continue developing.",
  },
] as const;

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name,pathway,onboarding_completed_at")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.onboarding_completed_at) redirect("/dashboard");

  const suggestedName =
    profile?.display_name ||
    String(user.user_metadata?.display_name ?? "") ||
    user.email?.split("@")[0] ||
    "";

  return (
    <main className="auth-shell onboarding-shell">
      <section className="onboarding-card">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <p className="eyebrow">LET'S SET UP YOUR JOURNEY</p>
        <h1>Where are you in your nursing journey?</h1>
        <p className="muted">Choose the pathway that best describes your current stage. You can continue learning across the academy as your experience grows.</p>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <form action={completeOnboarding} className="onboarding-form">
          <label htmlFor="displayName">What should we call you?</label>
          <input id="displayName" name="displayName" type="text" minLength={2} maxLength={80} defaultValue={suggestedName} required />
          <fieldset className="pathway-options">
            <legend>Select your learning pathway</legend>
            {pathways.map((pathway) => (
              <label className="pathway-option" key={pathway.value}>
                <input
                  type="radio"
                  name="pathway"
                  value={pathway.value}
                  defaultChecked={profile?.pathway === pathway.value || (!profile?.pathway && pathway.value === "nursing_student")}
                  required
                />
                <span className="pathway-option-number">{pathway.number}</span>
                <span className="pathway-option-copy">
                  <strong>{pathway.title}</strong>
                  <span>{pathway.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button type="submit" className="primary-button">Continue to NurseQuest</button>
        </form>
        <p className="legal-note">Your pathway personalises your learning journey. It is not a professional registration or competence assessment.</p>
      </section>
    </main>
  );
}
