import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

type ActivePage = "dashboard" | "worlds" | "revision" | "progress" | "profile";

export default async function LearnerNav({ active }: { active: ActivePage }) {
  const supabase = await createClient();
  const roleNames = ["content_editor", "clinical_reviewer", "publisher", "administrator"];
  const roleResults = await Promise.all(roleNames.map((required_role) =>
    supabase.rpc("has_role", { required_role })
  ));
  const isStaff = roleResults.some((result) => result.data === true);
  const links: { href: string; label: string; key: ActivePage }[] = [
    { href: "/dashboard", label: "Dashboard", key: "dashboard" },
    { href: "/worlds", label: "Learning worlds", key: "worlds" },
    { href: "/review", label: "Revision practice", key: "revision" },
    { href: "/progress", label: "Progress", key: "progress" },
    { href: "/profile", label: "Profile", key: "profile" },
  ];

  return (
    <header className="dashboard-header">
      <Link href="/dashboard" className="brand-mark" aria-label="NurseQuest home">NQ <span>NurseQuest</span></Link>
      <nav className="dashboard-nav" aria-label="Learner navigation">
        {links.map((link) => (
          <Link key={link.key} href={link.href} aria-current={active === link.key ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
        {isStaff ? <Link className="dashboard-nav-staff" href="/staff">Staff workbench</Link> : null}
        <form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
      </nav>
    </header>
  );
}
