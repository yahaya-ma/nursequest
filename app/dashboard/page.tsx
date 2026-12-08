import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name,pathway,onboarding_completed_at")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const pathwayTitles: Record<string, string> = {
    nursing_student: "Nursing Student",
    intern_nurse: "Intern Nurse",
    newly_qualified_nurse: "Newly Qualified Nurse",
    experienced_nurse: "Experienced Nurse",
  };
  const name = profile?.display_name || user.email?.split("@")[0] || "Learner";
  const pathwayTitle = profile?.pathway ? pathwayTitles[profile.pathway] ?? "Nursing Learner" : "Nursing Learner";
  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Account navigation"><Link href="/dashboard" aria-current="page">Dashboard</Link><Link href="/profile">Profile</Link><form action={signOut}><button className="text-button" type="submit">Sign out</button></form></nav>
      </header>
      <section className="welcome-panel">
        <p className="eyebrow">YOUR LEARNING JOURNEY</p>
        <h1>Welcome, {name}.</h1>
        <p>{pathwayTitle} · Your next challenge starts with strong foundations.</p>
      </section>
      <section className="world-panel">
        <div>
          <p className="eyebrow">WORLD 01 · BEGIN HERE</p>
          <h2>The Foundations Realm</h2>
          <p className="muted">Build the knowledge behind safe, confident nursing practice.</p>
        </div>
        <span className="coming-pill">Learning content in preparation</span>
      </section>
      <div className="region-grid">
        {[
          ["01","Vital Signs and Patient Assessment"],
          ["02","Infection Prevention and Control"],
          ["03","Basic Nursing Procedures"],
          ["04","Medication Safety Fundamentals"],
        ].map(([number,title]) => (
          <article className="region-card" key={number}>
            <span>{number}</span><h3>{title}</h3><p>Content is being clinically prepared.</p>
          </article>
        ))}
      </div>
      <p className="dashboard-note">Your learning scores will never be presented as proof of clinical competence.</p>
    </main>
  );
}
