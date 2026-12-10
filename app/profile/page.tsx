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

function pathwayLabel(value: string | null) {
  return pathways.find(([key]) => key === value)?.[1] ?? "Not set";
}

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; edit?: string }>;
}) {
  const { error, saved, edit } = await searchParams;
  const isEditing = edit === "1" || Boolean(error);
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
        <h1>Profile</h1>
        <p className="muted">Your personal learning details.</p>
        {saved ? <p className="form-success" role="status">Your profile has been updated.</p> : null}
        {error ? <p className="form-error" role="alert">{error}</p> : null}

        {isEditing ? (
          <form action={updateProfile} className="profile-form">
            <label htmlFor="displayName">Name</label>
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
            <div className="profile-actions">
              <button className="primary-button" type="submit">Save changes</button>
              <Link className="profile-cancel" href="/profile">Cancel</Link>
            </div>
          </form>
        ) : (
          <div className="profile-details">
            <div className="profile-detail">
              <span className="profile-detail-label">Name</span>
              <p>{profile.display_name || "Name not set"}</p>
            </div>
            <div className="profile-detail">
              <span className="profile-detail-label">Learning pathway</span>
              <p>{pathwayLabel(profile.pathway)}</p>
            </div>
            <Link className="primary-button profile-edit-button" href="/profile?edit=1">Edit profile</Link>
          </div>
        )}
        <p className="legal-note">Your selected pathway guides educational content. It does not establish professional registration or clinical competence.</p>
      </section>
    </main>
  );
}
