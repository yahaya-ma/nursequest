import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function ProgressPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at,timezone").eq("id",user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { error: assignmentError } = await supabase.rpc("assign_daily_missions");
  const { data: reward } = await supabase.from("learner_reward_summary")
    .select("total_xp,total_coins").maybeSingle();
  const { data: streak } = await supabase.from("user_streaks")
    .select("current_streak,best_streak,last_activity_date").eq("user_id",user.id).maybeSingle();
  const { data: missions } = await supabase.from("user_daily_missions")
    .select("assigned_date,completed_at,progress,daily_missions(title,description,mission_definition)")
    .eq("user_id",user.id).order("assigned_date",{ascending:false}).limit(3);
  const { data: achievements } = await supabase.from("achievement_definitions")
    .select("id,title,description").eq("is_active",true).order("title");
  const { data: masteryRecords } = await supabase.from("topic_mastery")
    .select("mastery_score,evidence_count,distinct_item_count,formats_represented,algorithm_version,learning_topics(title)")
    .eq("user_id",user.id).order("mastery_score",{ascending:false});
  const { data: earnedAchievements } = await supabase.from("user_achievements")
    .select("achievement_id,awarded_at").eq("user_id",user.id);
  const earnedAchievementMap = new Map(
    (earnedAchievements ?? []).map((achievement) => [achievement.achievement_id, achievement.awarded_at])
  );

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Account navigation">
          <Link href="/dashboard">Dashboard</Link><Link href="/worlds">Learning map</Link>
          <Link href="/review">Review queue</Link><Link href="/profile">Profile</Link><form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <section className="map-intro">
        <p className="eyebrow">YOUR LEARNING RECORD</p><h1>Progress</h1>
        <p className="muted">Your progress is built from learning activity over time. It is not a clinical competence assessment.</p>
      </section>
      <section className="progress-stat-grid">
        <article className="progress-stat"><span className="eyebrow">EXPERIENCE POINTS</span><strong>{reward?.total_xp ?? 0}</strong><p>XP earned from validated learning events</p></article>
        <article className="progress-stat"><span className="eyebrow">COINS</span><strong>{reward?.total_coins ?? 0}</strong><p>Coins from validated learning events</p></article>
        <article className="progress-stat"><span className="eyebrow">CURRENT STREAK</span><strong>{streak?.current_streak ?? 0}</strong><p>Consecutive learning days</p></article>
        <article className="progress-stat"><span className="eyebrow">BEST STREAK</span><strong>{streak?.best_streak ?? 0}</strong><p>Your longest learning streak</p></article>
      </section>
      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">SMALL DAILY WINS</p><h2>Daily missions</h2></div></div>
        {assignmentError ? <p className="form-error">Daily missions could not be assigned just now. Refresh this page to try again.</p> : null}
        <div className="mission-list">
          {missions?.length ? missions.map((mission,index)=>{
            const details = Array.isArray(mission.daily_missions) ? mission.daily_missions[0] : mission.daily_missions;
            return <article className="mission-card" key={`${mission.assigned_date}-${index}`}>
              <span className="mission-status">{mission.completed_at ? "COMPLETED" : "IN PROGRESS"}</span>
              <h3>{details?.title ?? "Daily learning mission"}</h3><p>{details?.description ?? "Build a consistent learning habit."}</p>
              <p className="muted">Progress: {Number((mission.progress as { count?: number } | null)?.count ?? 0)} / {Number((mission.progress as { target?: number } | null)?.target ?? 1)}</p>
            </article>;
          }) : <p className="muted">No missions are available today.</p>}
        </div>
      </section>
      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">KNOWLEDGE RETENTION</p><h2>Topic mastery</h2></div></div>
        {masteryRecords?.length ? <div className="mission-list">
          {masteryRecords.map((record,index)=>{
            const topic = Array.isArray(record.learning_topics) ? record.learning_topics[0] : record.learning_topics;
            return <article className="mission-card" key={record.algorithm_version + "-" + index}>
              <h3>{topic?.title ?? "Learning topic"}</h3>
              <strong>{Math.round(Number(record.mastery_score))}%</strong>
              <p className="muted">{record.distinct_item_count} distinct questions · {record.formats_represented} formats · {record.evidence_count} first-attempt evidence points</p>
            </article>;
          })}
        </div> : <p className="muted">Topic mastery will appear as clinically reviewed learning content is mapped to topics and you build evidence across different questions and formats.</p>}
      </section>
      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">MILESTONES</p><h2>Achievements</h2></div></div>
        <div className="achievement-grid">
          {achievements?.map((achievement)=><article className="achievement-card" key={achievement.id}>
            <span aria-hidden="true">✦</span>
            <span className="mission-status">{earnedAchievementMap.has(achievement.id) ? "UNLOCKED" : "LOCKED"}</span>
            <h3>{achievement.title}</h3><p>{achievement.description}</p>
            {earnedAchievementMap.has(achievement.id) ? <p className="muted">Awarded {new Date(earnedAchievementMap.get(achievement.id) as string).toLocaleDateString()}</p> : <p className="muted">Keep learning to unlock this achievement.</p>}
          </article>)}
        </div>
      </section>
      <p className="dashboard-note">XP, coins and streaks are informational learning rewards. They do not certify procedural competence or replace clinical supervision.</p>
    </main>
  );
}
