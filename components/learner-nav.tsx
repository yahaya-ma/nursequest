import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import LearnerNavMenu from "@/components/learner-nav-menu";

type ActivePage = "dashboard" | "worlds" | "revision" | "progress" | "profile";

export default async function LearnerNav({ active }: { active: ActivePage }) {
  const supabase = await createClient();
  const roleNames = ["content_editor", "clinical_reviewer", "publisher", "administrator"];
  const roleResults = await Promise.all(roleNames.map((required_role) =>
    supabase.rpc("has_role", { required_role })
  ));
  const isStaff = roleResults.some((result) => result.data === true);

  return <LearnerNavMenu active={active} isStaff={isStaff} signOutAction={signOut} />;
}
