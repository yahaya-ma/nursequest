import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "./actions";
import { signOut } from "@/app/auth/actions";

const pathways = [
  ["nursing_student", "Nursing Student"],
  ["intern_nurse", "Intern Nurse"],
  ["newly_qualified_nurse", "Newly Qualified Nurse"],
  ["experienced_nurse", "Experienced Nurse"],
] as const;

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { error, saved } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name,pathway,onboarding_completed_at")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Account navigation">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/profile" aria-current="page">Profile</Link>
          <form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <section className="profile-panel">
        <p className="eyebrow">YOUR ACCOUNT</p>
        <h1>Profile settings</h1>
        <p className="muted">Keep your learning pathway and display name up to date.</p>
        {saved ? <p className="form-success" role="status">Your profile has been updated.</p> : null}
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <form action={updateProfile} className="profile-form">
          <label htmlFor="displayName">Display name</label>
          <input id="displayName" name="displayName" minLength={2} maxLength={80} defaultValue={profile.display_name ?? ""} required />
          <fieldset>
            <legend>Learning pathway</legend>
            {pathways.map(([value, label]) => (
              <label className="profile-pathway" key={value}>
                <input type="radio" name="pathway" value={value} defaultChecked={profile.pathway === value} required />
                <span>{label}</span>
              </label>
            ))}
          </fieldset>
          <button className="primary-button" type="submit">Save changes</button>
        </form>
        <p className="legal-note">Your selected pathway guides educational content. It does not establish professional registration or clinical competence.</p>
      </section>
    </main>
  );
}
