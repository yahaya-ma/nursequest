import Link from "next/link";
import LearnerNav from "@/components/learner-nav";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function WorldsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles")
    .select("display_name,onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: worlds, error } = await supabase.from("worlds")
    .select("id,slug,title,description,sort_order")
    .eq("publication_status", "published").order("sort_order");

  const { data: regions } = await supabase.from("regions")
    .select("id,world_id,slug,title,description,sort_order")
    .eq("publication_status", "published").order("sort_order");

  const regionIds = (regions ?? []).map((region) => region.id);
  const { data: publishedLevels } = regionIds.length
    ? await supabase.from("levels").select("id,region_id")
        .in("region_id", regionIds).eq("publication_status", "published")
    : { data: [] as { id: string; region_id: string }[] };
  const publishedLevelIds = (publishedLevels ?? []).map((level) => level.id);
  const { data: publishedQuests } = publishedLevelIds.length
    ? await supabase.from("quests").select("id,level_id")
        .in("level_id", publishedLevelIds).eq("publication_status", "published")
    : { data: [] as { id: string; level_id: string }[] };
  const regionsWithLiveQuests = new Set(
    (publishedLevels ?? []).filter((level) => publishedQuests?.some((quest) => quest.level_id === level.id)).map((level) => level.region_id)
  );
  const { data: completedLevels } = await supabase.from("user_level_progress")
    .select("level_id").eq("user_id", user.id).eq("status", "completed");
  const completedLevelIds = new Set((completedLevels ?? []).map((entry) => entry.level_id));

  return (
    <main className="dashboard-shell">
      <LearnerNav active="worlds" />
      <section className="map-intro">
        <p className="eyebrow">WORLDS → REGIONS → LEVELS → QUESTS</p>
        <h1>Your learning map</h1>
        <p className="muted">Explore the academy in a structured journey. A world or region appears here only when its catalogue record is published.</p>
      </section>
      {error ? <p className="form-error" role="alert">We could not load the learning map. Please refresh or try again later.</p> : null}
      {worlds?.length ? worlds.map((world, index) => {
        const worldRegions = regions?.filter((region) => region.world_id === world.id) ?? [];
        return (
          <section className="map-world" key={world.id}>
            <div className="map-world-heading">
              <span className="map-index">WORLD {String(index + 1).padStart(2, "0")}</span>
              <h2>{world.title}</h2>
              <p>{world.description || "A guided collection of nursing learning regions."}</p>
            </div>
            {worldRegions.length ? (
              <div className="map-region-grid">
                {worldRegions.map((region, regionIndex) => {
                  const regionLevels = (publishedLevels ?? []).filter((level) => level.region_id === region.id);
                  const completedCount = regionLevels.filter((level) => completedLevelIds.has(level.id)).length;
                  const progressPercent = regionLevels.length ? Math.round(completedCount / regionLevels.length * 100) : 0;
                  return regionsWithLiveQuests.has(region.id) ? (
                    <Link className="map-region-card" href={`/regions/${region.slug}`} key={region.id}>
                      <span className="map-index">REGION {String(regionIndex + 1).padStart(2, "0")}</span>
                      <h3>{region.title}</h3>
                      <p>{region.description || "Explore the lessons and challenges in this learning region."}</p>
                      <div className="map-region-progress">
                        <div><span>LEVELS COMPLETED</span><strong>{completedCount} / {regionLevels.length}</strong></div>
                        <div className="map-region-progress-track"><span style={{ width: progressPercent + "%" }} /></div>
                      </div>
                      <span className="map-card-link">Explore region <span aria-hidden="true">→</span></span>
                    </Link>
                  ) : (
                    <article className="map-region-card" key={region.id} aria-label={`${region.title}, learning content in clinical review`}>
                      <span className="map-index">REGION {String(regionIndex + 1).padStart(2, "0")}</span>
                      <h3>{region.title}</h3>
                      <p>Learning content in clinical review.</p>
                      <div className="map-region-progress">
                        <div><span>LEVELS COMPLETED</span><strong>{completedCount} / {regionLevels.length}</strong></div>
                        <div className="map-region-progress-track"><span style={{ width: progressPercent + "%" }} /></div>
                      </div>
                      <span className="map-card-link">Coming soon</span>
                    </article>
                  );
                })}
              </div>
            ) : <p className="map-empty">Regions are being prepared for this world.</p>}
          </section>
        );
      }) : <section className="map-empty">The first learning world is being prepared. Please check back soon.</section>}
      <p className="dashboard-note">Learning activities support knowledge development. They do not certify clinical competence.</p>
    </main>
  );
}
