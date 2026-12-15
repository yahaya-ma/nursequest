import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LearnerNav from "@/components/learner-nav";

type LevelProgress = { level_id: string; status: string };

export default async function RegionPage({ params }: { params: Promise<{ regionSlug: string }> }) {
  const { regionSlug } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: region } = await supabase.from("regions")
    .select("id,slug,title,description,world_id,worlds(title)")
    .eq("slug", regionSlug).eq("publication_status", "published").maybeSingle();
  if (!region) notFound();

  const { data: publishedLevels } = await supabase.from("levels")
    .select("id,slug,title,description,sort_order,difficulty")
    .eq("region_id", region.id).eq("publication_status", "published").order("sort_order");
  const publishedLevelIds = publishedLevels?.map((level) => level.id) ?? [];
  const { data: publishedQuests } = publishedLevelIds.length
    ? await supabase.from("quests").select("id,level_id").in("level_id", publishedLevelIds).eq("publication_status", "published")
    : { data: [] as { id: string; level_id: string }[] };
  const levelRows = publishedLevels?.filter((level) => publishedQuests?.some((quest) => quest.level_id === level.id)) ?? [];
  const { data: progressRows } = levelRows.length
    ? await supabase.from("user_level_progress").select("level_id,status")
        .eq("user_id", user.id).in("level_id", levelRows.map((level) => level.id))
    : { data: [] as LevelProgress[] };
  const progress = new Map((progressRows ?? []).map((row) => [row.level_id, row.status]));

  return (
    <main className="dashboard-shell">
      <LearnerNav active="worlds" />
      <p className="map-breadcrumb"><Link href="/worlds">Learning map</Link> / {region.title}</p>
      <section className="map-intro">
        <p className="eyebrow">{String((region.worlds as { title?: string } | null)?.title ?? "LEARNING WORLD").toUpperCase()} · REGION</p>
        <h1>{region.title}</h1>
        <p className="muted">{region.description || "Work through this region's published levels, lessons and knowledge checks at your own pace."}</p>
      </section>
      {levelRows.length ? (
        <div className="map-level-list">
          {levelRows.map((level, index) => {
            const savedStatus = progress.get(level.id);
            const previousCompleted = index === 0 || progress.get(levelRows[index - 1].id) === "completed";
            const locked = savedStatus === "locked" || (!savedStatus && !previousCompleted);
            const status = savedStatus === "completed" ? "COMPLETED"
              : savedStatus === "in_progress" ? "IN PROGRESS"
              : locked ? "LOCKED" : "READY TO START";
            const description = level.description && !/build a structured learning outline/i.test(level.description)
              ? level.description
              : "Explore the lessons and knowledge checks in this level.";
            return (
              <article className={`map-level-card map-level-card-${locked ? "locked" : savedStatus === "completed" ? "completed" : savedStatus === "in_progress" ? "active" : "available"}`} key={level.id}>
                <div className="level-card-topline"><span className="map-index">LEVEL {String(index + 1).padStart(2, "0")}</span><span className={`level-state ${locked ? "state-locked" : savedStatus === "completed" ? "state-completed" : savedStatus === "in_progress" ? "state-active" : "state-available"}`}>{status}</span></div>
                <h2>{level.title}</h2>
                <p>{description}</p>
                <div className="level-card-footer">
                  <Link className="map-card-link" href={`/regions/${regionSlug}/levels/${level.slug}`}>{locked ? "Preview level" : savedStatus === "completed" ? "Review level" : "View level"} <span aria-hidden="true">→</span></Link>
                  <span className="map-difficulty">Difficulty {level.difficulty}/5</span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <section className="map-preparing">
          <span className="map-preparing-mark" aria-hidden="true">NQ</span>
          <h2>This region is being prepared.</h2>
          <p>Levels will appear here after their learning content has completed clinical review and publication.</p>
          <Link className="primary-button" href="/worlds">Back to learning map</Link>
        </section>
      )}
    </main>
  );
}
