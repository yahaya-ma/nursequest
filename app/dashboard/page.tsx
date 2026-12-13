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
  const staffRoleNames = ["content_editor", "clinical_reviewer", "publisher", "administrator"];
  const staffRoleChecks = await Promise.all(staffRoleNames.map((required_role) => supabase.rpc("has_role", { required_role })));
  const isStaff = staffRoleChecks.some((result) => result.data === true);
  const { data: featuredWorld } = await supabase.from("worlds").select("id,title,description").eq("slug", "foundations-realm").eq("publication_status", "published").maybeSingle();
  const { data: featuredRegions } = featuredWorld
    ? await supabase.from("regions").select("id,title,slug").eq("world_id", featuredWorld.id).eq("publication_status", "published").order("sort_order")
    : { data: [] };
  const firstRegion = featuredRegions?.[0] ?? null;
  const regionIds = featuredRegions?.map((region) => region.id) ?? [];
  const { data: publishedLevels } = regionIds.length
    ? await supabase.from("levels").select("id,region_id").in("region_id", regionIds).eq("publication_status", "published")
    : { data: [] };
  const levelIds = publishedLevels?.map((level) => level.id) ?? [];
  const { data: publishedQuests } = levelIds.length
    ? await supabase.from("quests").select("id,level_id").in("level_id", levelIds).eq("publication_status", "published")
    : { data: [] };
  const regionsWithLiveQuests = new Set(
    publishedLevels?.filter((level) => publishedQuests?.some((quest) => quest.level_id === level.id)).map((level) => level.region_id) ?? []
  );
  const firstReadyRegion = featuredRegions?.find((region) => regionsWithLiveQuests.has(region.id)) ?? null;

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Account navigation">
          <Link href="/dashboard" aria-current="page">Dashboard</Link>
          <Link href="/progress">Progress</Link>
          {isStaff ? <><Link href="/review">Review queue</Link><Link href="/staff">Content workbench</Link></> : null}
          <Link href="/profile">Profile</Link>
          <form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <section className="welcome-panel">
        <p className="eyebrow">YOUR LEARNING JOURNEY</p>
        <h1>Welcome, {name}.</h1>
        <p>{pathwayTitle} · Your next challenge starts with strong foundations.</p>
      </section>
      <section className="world-panel" aria-labelledby="next-step-heading">
        <div>
          <p className="eyebrow">YOUR NEXT STEP</p>
          {firstReadyRegion ? (
            <>
              <h2 id="next-step-heading">Continue with {firstReadyRegion.title}</h2>
              <p className="muted">This region has published learning activities ready to explore.</p>
            </>
          ) : (
            <>
              <h2 id="next-step-heading">Your first learning activities are in preparation</h2>
              <p className="muted">We're completing clinical review before opening lessons. You can explore the Foundations topics below.</p>
            </>
          )}
        </div>
        {firstReadyRegion ? (
          <Link className="world-action" href={`/regions/${firstReadyRegion.slug}`}>Start learning <span aria-hidden="true">→</span></Link>
        ) : (
          <span className="world-action" aria-disabled="true">Coming soon</span>
        )}
      </section>
      <section className="dashboard-regions" aria-labelledby="regions-heading">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR STARTING POINT</p><h2 id="regions-heading">Foundations regions</h2></div>
          <Link href="/worlds">View learning map</Link>
        </div>
        <div className="region-grid">
          {featuredRegions?.length ? featuredRegions.map((region, index) => (
            regionsWithLiveQuests.has(region.id) ? (
              <Link className="region-card region-card-link" href={`/regions/${region.slug}`} key={region.id}>
                <span>{String(index + 1).padStart(2, "0")}</span><h3>{region.title}</h3><p>Explore available learning activities</p>
              </Link>
            ) : (
              <article className="region-card" key={region.id}>
                <span>{String(index + 1).padStart(2, "0")}</span><h3>{region.title}</h3><p>Learning content in clinical review</p>
              </article>
            )
          )) : <article className="region-card"><h3>Learning map is being prepared</h3><p>Published regions will appear here when available.</p></article>}
        </div>
      </section>
      <p className="dashboard-note">Your learning scores will never be presented as proof of clinical competence.</p>
    </main>
  );
}
