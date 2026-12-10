import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import draft from "@/content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json";
import LevelOnePreview from "./level-one-preview";

export const dynamic = "force-dynamic";

export default async function LevelOneDraftPreviewPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const roles = ["content_editor", "administrator", "clinical_reviewer", "publisher"] as const;
  const checks = await Promise.all(roles.map((role) => supabase.rpc("has_role", { required_role: role })));
  if (!checks.some((result) => result.data === true)) redirect("/dashboard");

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav"><Link href="/staff">Content workbench</Link><Link href="/dashboard">Dashboard</Link></nav>
      </header>
      <div className="staff-role-strip"><span className="staff-role-pill">STAFF-ONLY DRAFT PREVIEW</span><span className="staff-role-pill">NO XP · NO PUBLISHED CONTENT</span></div>
      <LevelOnePreview draft={draft} />
    </main>
  );
}
