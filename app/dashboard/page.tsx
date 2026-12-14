import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LearnerNav from "@/components/learner-nav";

type MissionRow = {
  assigned_date: string;
  mission_id: string;
  completed_at: string | null;
  progress: { count?: number; target?: number } | null;
  daily_missions: { title: string; description: string } | { title: string; description: string }[] | null;
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles")
    .select("display_name,pathway,onboarding_completed_at,timezone")
    .eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const pathwayTitles: Record<string, string> = {
    nursing_student: "Nursing student",
    intern_nurse: "Intern nurse",
    newly_qualified_nurse: "Newly qualified nurse",
    experienced_nurse: "Experienced nurse",
  };
  const name = profile.display_name || user.email?.split("@")[0] || "Learner";
  const pathwayTitle = profile.pathway ? pathwayTitles[profile.pathway] ?? "Nursing learner" : "Nursing learner";

  // Assignment is idempotent for the learner's local date; reward values remain server-derived.
  const { error: missionAssignmentError } = await supabase.rpc("assign_daily_missions");
  const [
    rewardResult,
    streakResult,
    missionResult,
    dueResult,
    completedLevelResult,
    publishedLevelResult,
    activeSessionResult,
    featuredWorldResult,
  ] = await Promise.all([
    supabase.from("learner_reward_summary").select("total_xp,total_coins").eq("user_id", user.id).maybeSingle(),
    supabase.from("user_streaks").select("current_streak,best_streak").eq("user_id", user.id).maybeSingle(),
    supabase.from("user_daily_missions")
      .select("assigned_date,mission_id,completed_at,progress,daily_missions(title,description)")
      .eq("user_id", user.id).eq("assigned_date", new Intl.DateTimeFormat("en-CA", {
        timeZone: profile.timezone || "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit",
      }).format(new Date())).order("mission_id"),
    supabase.from("spaced_repetition_items").select("id", { count: "exact", head: true })
      .eq("user_id", user.id).lte("due_at", new Date().toISOString()),
    supabase.from("user_level_progress").select("level_id").eq("user_id", user.id).eq("status", "completed"),
    supabase.from("levels").select("id", { count: "exact", head: true }).eq("publication_status", "published"),
    supabase.from("learning_sessions").select("quest_id,started_at")
      .eq("user_id", user.id).eq("status", "in_progress").order("started_at", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("worlds").select("id,title,description")
      .eq("slug", "foundations-realm").eq("publication_status", "published").maybeSingle(),
  ]);

  const reward = rewardResult.data;
  const streak = streakResult.data;
  const missionRows = (missionResult.data ?? []) as unknown as MissionRow[];
  // Today's assignments only, with one card per mission definition.
  const missions = Array.from(new Map(missionRows.map((mission) => [mission.mission_id, mission])).values());
  const dueCount = dueResult.count ?? 0;
  const completedLevels = completedLevelResult.data?.length ?? 0;
  const totalLevels = publishedLevelResult.count ?? 0;
  const completionPercent = totalLevels > 0 ? Math.min(100, Math.round((completedLevels / totalLevels) * 100)) : 0;

  const noriTip = dueCount > 0
    ? "Try revisiting one due question before moving on to a new topic. Read the rationale, not just the correct option."
    : "After each challenge, read the explanation. Understanding why an answer is safe matters as much as choosing it.";

  const featuredWorld = featuredWorldResult.data;
  const { data: featuredRegions } = featuredWorld
    ? await supabase.from("regions").select("id,title,slug,description")
        .eq("world_id", featuredWorld.id).eq("publication_status", "published").order("sort_order")
    : { data: [] };

  // Region progress is derived from published levels and the learner's saved completion records.
  const regionIds = (featuredRegions ?? []).map((region) => region.id);
  const { data: foundationLevels } = regionIds.length
    ? await supabase.from("levels").select("id,region_id")
        .in("region_id", regionIds).eq("publication_status", "published")
    : { data: [] as { id: string; region_id: string }[] };
  const foundationLevelIds = (foundationLevels ?? []).map((level) => level.id);
  const { data: foundationProgress } = foundationLevelIds.length
    ? await supabase.from("user_level_progress").select("level_id,status")
        .eq("user_id", user.id).in("level_id", foundationLevelIds)
    : { data: [] as { level_id: string; status: string }[] };
  const completedFoundationIds = new Set((foundationProgress ?? [])
    .filter((row) => row.status === "completed").map((row) => row.level_id));

  // Resume a real active session first. Otherwise offer the first incomplete quest
  // whose preceding level is actually completed (or which is the region's first level).
  let continueHref = "/worlds";
  let continueTitle = "Explore the learning map";
  let continueDescription = "Choose a learning world and begin your next challenge.";
  let hasActiveQuest = false;
  const activeQuestId = activeSessionResult.data?.quest_id;
  if (activeQuestId) {
    const { data: activeQuest } = await supabase.from("quests")
      .select("id,title,slug,level_id").eq("id", activeQuestId).eq("publication_status", "published").maybeSingle();
    if (activeQuest) {
      const [{ data: activeLevel }, { data: activeRegion }] = await Promise.all([
        supabase.from("levels").select("slug,title,region_id").eq("id", activeQuest.level_id).maybeSingle(),
        supabase.from("regions").select("slug,title").eq("id", (await supabase.from("levels").select("region_id").eq("id", activeQuest.level_id).maybeSingle()).data?.region_id ?? "").maybeSingle(),
      ]);
      if (activeLevel && activeRegion) {
        continueHref = `/regions/${activeRegion.slug}/levels/${activeLevel.slug}/quests/${activeQuest.slug}`;
        continueTitle = activeQuest.title;
        continueDescription = "Pick up where you left off. Your active quest is ready to continue.";
        hasActiveQuest = true;
      }
    }
  }
  if (!hasActiveQuest && featuredRegions?.length) {
    const firstRegion = featuredRegions[0];
    const { data: regionLevels } = await supabase.from("levels")
      .select("id,slug,title,sort_order").eq("region_id", firstRegion.id)
      .eq("publication_status", "published").order("sort_order");
    if (regionLevels?.length) {
      const { data: levelProgress } = await supabase.from("user_level_progress")
        .select("level_id,status").eq("user_id", user.id).in("level_id", regionLevels.map((level) => level.id));
      const progressByLevel = new Map((levelProgress ?? []).map((row) => [row.level_id, row.status]));
      const nextLevel = regionLevels.find((level, index) =>
        progressByLevel.get(level.id) !== "completed" &&
        (index === 0 || progressByLevel.get(regionLevels[index - 1].id) === "completed")
      );
      if (nextLevel) {
        const { data: levelQuests } = await supabase.from("quests")
          .select("id,slug,title,description").eq("level_id", nextLevel.id)
          .eq("publication_status", "published").order("sort_order");
        if (levelQuests?.length) {
          const { data: questProgress } = await supabase.from("user_quest_progress")
            .select("quest_id,status").eq("user_id", user.id).in("quest_id", levelQuests.map((quest) => quest.id));
          const completedQuestIds = new Set((questProgress ?? []).filter((row) => row.status === "completed").map((row) => row.quest_id));
          const nextQuest = levelQuests.find((quest) => !completedQuestIds.has(quest.id));
          if (nextQuest) {
            continueHref = `/regions/${firstRegion.slug}/levels/${nextLevel.slug}/quests/${nextQuest.slug}`;
            continueTitle = nextQuest.title;
            continueDescription = nextQuest.description || "Your next published quest is ready when you are.";
          }
        }
      }
    }
  }

  const noriMessage = dueCount > 0
    ? `You have ${dueCount} questions ready for revision. A quick review can strengthen what you remember.`
    : hasActiveQuest
      ? `Your quest, ${continueTitle}, is ready. Pick up where you left off and take the next step.`
      : completedLevels > 0
        ? `You have completed ${completedLevels} level${completedLevels === 1 ? "" : "s"}. Keep building on that progress, one challenge at a time.`
        : streak?.current_streak
          ? `You're on a ${streak.current_streak}-day learning streak. Keep the habit steady with your next challenge.`
          : "Your first quest is waiting. Start with one challenge today; steady practice beats rushing.";

  return (
    <main className="dashboard-shell dashboard-home">
      <LearnerNav active="dashboard" />
      <section className="welcome-panel dashboard-welcome">
        <p className="eyebrow">YOUR LEARNING JOURNEY</p>
        <h1>Welcome back, {name}.</h1>
        <p>{pathwayTitle} · Every challenge makes you a better nurse.</p>
      </section>

      <section className="dashboard-hero" aria-labelledby="continue-heading">
        <div className="dashboard-hero-copy">
          <span className="hero-kicker">YOUR NEXT CHALLENGE</span>
          <p className="hero-world">{featuredWorld?.title ?? "NurseQuest Academy"}</p>
          <h2 id="continue-heading">{continueTitle}</h2>
          <p>{continueDescription}</p>
          <Link className="hero-continue-button" href={continueHref}>
            {hasActiveQuest ? "Continue learning" : "Start learning"} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="nori-card" aria-label="Nori, your NurseQuest learning companion">
          <div className="nori-orbit nori-orbit-one" />
          <div className="nori-orbit nori-orbit-two" />
          <div className="nori-character" aria-hidden="true">
            <span className="nori-cap"><i /></span>
            <span className="nori-hair" />
            <span className="nori-face"><i /><b /></span>
            <span className="nori-body"><i /></span>
          </div>
          <span className="nori-name">NORI</span>
          <p>{noriMessage}</p>
        </div>
      </section>

      <section className="dashboard-stat-grid" aria-label="Your learning rewards">
        <article className="dashboard-stat"><span className="stat-icon" aria-hidden="true">✦</span><span className="eyebrow">TOTAL XP</span><strong>{Number(reward?.total_xp ?? 0).toLocaleString()}</strong><p>Experience earned</p></article>
        <article className="dashboard-stat"><span className="stat-icon" aria-hidden="true">◈</span><span className="eyebrow">COINS</span><strong>{Number(reward?.total_coins ?? 0).toLocaleString()}</strong><p>Learning rewards</p></article>
        <article className="dashboard-stat"><span className="stat-icon" aria-hidden="true">↗</span><span className="eyebrow">CURRENT STREAK</span><strong>{streak?.current_streak ?? 0}<small> days</small></strong><p>Keep your rhythm going</p></article>
        <article className="dashboard-stat"><span className="stat-icon" aria-hidden="true">⌁</span><span className="eyebrow">REVISION DUE</span><strong>{dueCount}</strong><p>{dueCount === 1 ? "Question to revisit" : "Questions to revisit"}</p><Link href="/review">Go to revision practice →</Link></article>
      </section>

      <section className="dashboard-progress-panel">
        <div><p className="eyebrow">YOUR FOUNDATIONS JOURNEY</p><h2>Levels completed</h2><p>{completedLevels} of {totalLevels} published levels</p></div>
        <div className="dashboard-progress-meter" role="progressbar" aria-label="Published levels completed" aria-valuemin={0} aria-valuemax={totalLevels} aria-valuenow={completedLevels}>
          <span style={{ width: `${completionPercent}%` }} />
        </div>
        <strong>{completionPercent}%</strong>
      </section>

      <section className="dashboard-section">
        <div className="section-heading"><div><p className="eyebrow">BUILD A DAILY HABIT</p><h2>Today&apos;s missions</h2></div><Link href="/progress">View progress →</Link></div>
        {missionAssignmentError ? <p className="dashboard-inline-note">Missions could not refresh just now. Your learning progress is unaffected.</p> : null}
        <div className="dashboard-mission-grid">
          {missions.length ? missions.map((mission) => {
            const details = Array.isArray(mission.daily_missions) ? mission.daily_missions[0] : mission.daily_missions;
            const current = Number(mission.progress?.count ?? 0);
            const target = Math.max(1, Number(mission.progress?.target ?? 1));
            const percent = Math.min(100, Math.round((current / target) * 100));
            return <article className="dashboard-mission" key={mission.mission_id}>
              <span className={mission.completed_at ? "mission-status mission-done" : "mission-status"}>{mission.completed_at ? "COMPLETED" : "IN PROGRESS"}</span>
              <h3>{details?.title ?? "Daily learning mission"}</h3><p>{details?.description ?? "Build a steady learning habit."}</p>
              <div className="mission-progress-line"><span style={{ width: `${percent}%` }} /></div>
              <small>{current} / {target} completed</small>
            </article>;
          }) : <article className="dashboard-mission dashboard-empty-mission"><h3>Your next mission is on its way.</h3><p>Start a lesson or answer a question to begin building your daily learning rhythm.</p></article>}
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading"><div><p className="eyebrow">EXPLORE YOUR CURRICULUM</p><h2>The Foundations Realm</h2></div><Link href="/worlds">Open learning map →</Link></div>
        <div className="dashboard-region-grid">
          {featuredRegions?.length ? featuredRegions.map((region, index) => {
            const regionLevels = (foundationLevels ?? []).filter((level) => level.region_id === region.id);
            const completedCount = regionLevels.filter((level) => completedFoundationIds.has(level.id)).length;
            const percent = regionLevels.length ? Math.round(completedCount / regionLevels.length * 100) : 0;
            const isComplete = regionLevels.length > 0 && completedCount === regionLevels.length;
            return (
              <Link className="dashboard-region-card" href={`/regions/${region.slug}`} key={region.id}>
                <div className="dashboard-region-topline">
                  <span className="dashboard-region-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className={isComplete ? "dashboard-region-state is-complete" : completedCount ? "dashboard-region-state is-started" : "dashboard-region-state"}>{isComplete ? "COMPLETED" : completedCount ? "IN PROGRESS" : "READY TO EXPLORE"}</span>
                </div>
                <div className="dashboard-region-copy">
                  <h3>{region.title}</h3>
                  {region.description ? <p>{region.description}</p> : null}
                </div>
                <div className="dashboard-region-progress" aria-label={\`${completedCount} of ${regionLevels.length} levels completed\`}>
                  <div className="dashboard-region-progress-meta"><span>{completedCount} of {regionLevels.length} levels</span><strong>{percent}%</strong></div>
                  <div className="dashboard-region-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={regionLevels.length} aria-valuenow={completedCount}><span style={{ width: \`${percent}%\` }} /></div>
                </div>
                <span className="dashboard-region-action">{isComplete ? "Review region" : completedCount ? "Continue learning" : "Explore region"} <b aria-hidden="true">→</b></span>
              </Link>
            );
          }) : <p className="muted">Published learning regions will appear here.</p>}
        </div>
      </section>

      <aside className="nori-tip">
        <span className="nori-tip-mark" aria-hidden="true">N</span>
        <div><p className="eyebrow">A NOTE FROM NORI</p><p>{noriTip}</p></div>
      </aside>
      <p className="dashboard-note">XP, coins, streaks and learning scores are motivational records. They do not certify clinical competence or replace clinical supervision, professional judgement or local protocols.</p>
    </main>
  );
}
