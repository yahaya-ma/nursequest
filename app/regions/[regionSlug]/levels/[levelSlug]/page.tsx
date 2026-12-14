import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LearnerNav from "@/components/learner-nav";

type ProgressRow = { level_id?: string; quest_id?: string; status: string };

export default async function LevelPage({
  params,
}: {
  params: Promise<{ regionSlug: string; levelSlug: string }>;
}) {
  const { regionSlug, levelSlug } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: region } = await supabase.from("regions")
    .select("id,title").eq("slug", regionSlug).eq("publication_status", "published").maybeSingle();
  if (!region) notFound();

  const { data: level } = await supabase.from("levels")
    .select("id,title,description,difficulty,sort_order")
    .eq("region_id", region.id).eq("slug", levelSlug)
    .eq("publication_status", "published").maybeSingle();
  if (!level) notFound();

  const [{ data: regionLevels }, { data: levelProgress }, { data: quests }] = await Promise.all([
    supabase.from("levels").select("id,sort_order").eq("region_id", region.id)
      .eq("publication_status", "published").order("sort_order"),
    supabase.from("user_level_progress").select("status")
      .eq("user_id", user.id).eq("level_id", level.id).maybeSingle(),
    supabase.from("quests").select("id,slug,title,description,quest_type,sort_order")
      .eq("level_id", level.id).eq("publication_status", "published").order("sort_order"),
  ]);
  const currentIndex = (regionLevels ?? []).findIndex((entry) => entry.id === level.id);
  const previousLevelId = currentIndex > 0 ? regionLevels?.[currentIndex - 1]?.id : undefined;
  const { data: previousProgress } = previousLevelId
    ? await supabase.from("user_level_progress").select("status")
        .eq("user_id", user.id).eq("level_id", previousLevelId).maybeSingle()
    : { data: null };
  const locked = levelProgress?.status === "locked" || (currentIndex > 0 && previousProgress?.status !== "completed");
  const questRows = quests ?? [];
  const { data: questProgressRows } = questRows.length
    ? await supabase.from("user_quest_progress").select("quest_id,status")
        .eq("user_id", user.id).in("quest_id", questRows.map((quest) => quest.id))
    : { data: [] as ProgressRow[] };
  const questProgress = new Map((questProgressRows ?? []).map((entry) => [entry.quest_id, entry.status]));

  return (
    <main className="dashboard-shell">
      <LearnerNav active="worlds" />
      <p className="map-breadcrumb"><Link href="/worlds">Learning map</Link> / <Link href={`/regions/${regionSlug}`}>{region.title}</Link> / {level.title}</p>
      <section className="map-intro">
        <p className="eyebrow">LEVEL · DIFFICULTY {level.difficulty}/5</p>
        <h1>{level.title}</h1>
        <p className="muted">{level.description && !/build a structured learning outline/i.test(level.description) ? level.description : "Work through the published lessons and knowledge checks in this level."}</p>
      </section>
      {locked ? <section className="map-preparing level-locked-panel">
        <span className="level-state state-locked">LOCKED</span>
        <h2>One step at a time.</h2>
        <p>Complete the previous level in this region to unlock these quests. Your progress will be saved as you learn.</p>
        <Link className="primary-button" href={`/regions/${regionSlug}`}>Back to region</Link>
      </section> : questRows.length ? (
        <section className="quest-list">
          <div className="section-heading"><div><p className="eyebrow">YOUR CHALLENGES</p><h2>Quests in this level</h2></div><span className="level-state state-available">{questRows.length} QUESTS</span></div>
          {questRows.map((quest, index) => {
            const status = questProgress.get(quest.id);
            const completed = status === "completed";
            const description = quest.description && !/build a structured learning outline/i.test(quest.description)
              ? quest.description
              : "Study the lesson, work through the knowledge checks and review the explanations.";
            return <article className={`map-level-card quest-card ${completed ? "quest-card-completed" : ""}`} key={quest.id}>
              <div className="level-card-topline"><span className="map-index">QUEST {String(index + 1).padStart(2, "0")} · {quest.quest_type.replace("_", " ").toUpperCase()}</span><span className={`level-state ${completed ? "state-completed" : status === "in_progress" ? "state-active" : "state-available"}`}>{completed ? "COMPLETED" : status === "in_progress" ? "IN PROGRESS" : "READY"}</span></div>
              <h3>{quest.title}</h3><p>{description}</p>
              <Link className="map-card-link" href={`/regions/${regionSlug}/levels/${levelSlug}/quests/${quest.slug}`}>{completed ? "Review quest" : status === "in_progress" ? "Continue quest" : "Start quest"} <span aria-hidden="true">→</span></Link>
            </article>;
          })}
        </section>
      ) : <section className="map-preparing">
        <span className="map-preparing-mark" aria-hidden="true">NQ</span>
        <h2>Quests are being prepared.</h2>
        <p>This level will become available when its lessons, questions, explanations and references have completed clinical review and publication.</p>
        <Link className="primary-button" href={`/regions/${regionSlug}`}>Back to region</Link>
      </section>}
    </main>
  );
}
