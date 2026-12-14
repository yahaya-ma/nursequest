import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LearnerNav from "@/components/learner-nav";

type MissionRow = {
  assigned_date: string;
  completed_at: string | null;
  progress: { count?: number; target?: number } | null;
  daily_missions: { title: string; description: string } | { title: string; description: string }[] | null;
};
type ActivityRow = { currency: string; amount: number; event_type: string; created_at: string };

function eventLabel(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default async function ProgressPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { error: assignmentError } = await supabase.rpc("assign_daily_missions");
  const [rewardResult, streakResult, missionResult, achievementResult, masteryResult, earnedResult, dueResult, activityResult] = await Promise.all([
    supabase.from("learner_reward_summary").select("total_xp,total_coins").eq("user_id", user.id).maybeSingle(),
    supabase.from("user_streaks").select("current_streak,best_streak,last_activity_date").eq("user_id", user.id).maybeSingle(),
    supabase.from("user_daily_missions").select("assigned_date,completed_at,progress,daily_missions(title,description)")
      .eq("user_id", user.id).order("assigned_date", { ascending: false }).limit(3),
    supabase.from("achievement_definitions").select("id,title,description").eq("is_active", true).order("title"),
    supabase.from("topic_mastery").select("mastery_score,evidence_count,distinct_item_count,formats_represented,algorithm_version,learning_topics(title)")
      .eq("user_id", user.id).order("mastery_score", { ascending: false }),
    supabase.from("user_achievements").select("achievement_id,awarded_at").eq("user_id", user.id),
    supabase.from("spaced_repetition_items").select("id", { count: "exact", head: true })
      .eq("user_id", user.id).lte("due_at", new Date().toISOString()),
    supabase.from("reward_ledger").select("currency,amount,event_type,created_at")
      .eq("user_id", user.id).order("created_at", { ascending: false }).limit(8),
  ]);

  const reward = rewardResult.data;
  const streak = streakResult.data;
  const missions = (missionResult.data ?? []) as unknown as MissionRow[];
  const achievements = achievementResult.data ?? [];
  const masteryRecords = masteryResult.data ?? [];
  const activities = (activityResult.data ?? []) as ActivityRow[];
  const earnedAchievementMap = new Map((earnedResult.data ?? []).map((achievement) => [achievement.achievement_id, achievement.awarded_at]));
  const dueCount = dueResult.count ?? 0;

  return (
    <main className="dashboard-shell progress-home">
      <LearnerNav active="progress" />
      <section className="map-intro">
        <p className="eyebrow">YOUR LEARNING RECORD</p>
        <h1>Your progress</h1>
        <p className="muted">Every lesson, recall session and completed challenge adds to your learning journey. These records support learning; they are not a clinical competence assessment.</p>
      </section>

      <section className="progress-stat-grid">
        <article className="progress-stat"><span className="eyebrow">EXPERIENCE POINTS</span><strong>{Number(reward?.total_xp ?? 0).toLocaleString()}</strong><p>XP from validated learning events</p></article>
        <article className="progress-stat"><span className="eyebrow">COINS EARNED</span><strong>{Number(reward?.total_coins ?? 0).toLocaleString()}</strong><p>Rewards from learning activity</p></article>
        <article className="progress-stat"><span className="eyebrow">CURRENT STREAK</span><strong>{streak?.current_streak ?? 0}</strong><p>Consecutive learning days</p></article>
        <article className="progress-stat"><span className="eyebrow">BEST STREAK</span><strong>{streak?.best_streak ?? 0}</strong><p>Your longest learning streak</p></article>
      </section>

      <section className="revision-reminder">
        <div><p className="eyebrow">KEEP KNOWLEDGE FRESH</p><h2>{dueCount ? dueCount + " questions are ready to revisit" : "Your revision schedule is clear"}</h2><p>{dueCount ? "A short recall session can help strengthen what you have already studied." : "Questions will appear here when they become due for spaced repetition."}</p></div>
        <Link className="primary-button" href="/review">{dueCount ? "Start revision" : "View revision practice"} →</Link>
      </section>

      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">SMALL DAILY WINS</p><h2>Daily missions</h2></div></div>
        {assignmentError ? <p className="form-error">Daily missions could not be assigned just now. Refresh this page to try again.</p> : null}
        <div className="mission-list">
          {missions.length ? missions.map((mission, index) => {
            const details = Array.isArray(mission.daily_missions) ? mission.daily_missions[0] : mission.daily_missions;
            const current = Number(mission.progress?.count ?? 0);
            const target = Math.max(1, Number(mission.progress?.target ?? 1));
            const percent = Math.min(100, Math.round(current / target * 100));
            return <article className="mission-card" key={mission.assigned_date + "-" + index}>
              <span className={mission.completed_at ? "mission-status mission-done" : "mission-status"}>{mission.completed_at ? "COMPLETED" : "IN PROGRESS"}</span>
              <h3>{details?.title ?? "Daily learning mission"}</h3><p>{details?.description ?? "Build a consistent learning habit."}</p>
              <div className="mission-progress-line"><span style={{ width: percent + "%" }} /></div>
              <small>{current} / {target} completed</small>
            </article>;
          }) : <p className="muted">No missions are available today.</p>}
        </div>
      </section>

      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">KNOWLEDGE RETENTION</p><h2>Topic mastery</h2></div></div>
        {masteryRecords.length ? <div className="mastery-grid">
          {masteryRecords.map((record, index) => {
            const topic = Array.isArray(record.learning_topics) ? record.learning_topics[0] : record.learning_topics;
            const score = Math.max(0, Math.min(100, Math.round(Number(record.mastery_score))));
            return <article className="mastery-card" key={record.algorithm_version + "-" + index}>
              <div className="mastery-card-heading"><h3>{topic?.title ?? "Learning topic"}</h3><strong>{score}%</strong></div>
              <div className="mastery-track" role="progressbar" aria-label={`${topic?.title ?? "Topic"} mastery evidence score`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={score}><span style={{ width: score + "%" }} /></div>
              <p>{record.distinct_item_count} distinct questions · {record.formats_represented} formats</p>
              <small>{record.evidence_count} first-attempt evidence points</small>
            </article>;
          })}
        </div> : <div className="map-preparing"><h2>Your mastery map is taking shape.</h2><p>Topic mastery appears after you build evidence across different questions, attempts and formats. Repeating the same question alone does not establish mastery.</p><Link className="map-card-link" href="/worlds">Continue learning →</Link></div>}
      </section>

      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">MILESTONES</p><h2>Achievements</h2></div></div>
        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card" key={achievement.id}>
              <span aria-hidden="true">✦</span>
              <span className={earnedAchievementMap.has(achievement.id) ? "mission-status mission-done" : "mission-status"}>{earnedAchievementMap.has(achievement.id) ? "UNLOCKED" : "LOCKED"}</span>
              <h3>{achievement.title}</h3><p>{achievement.description}</p>
              {earnedAchievementMap.has(achievement.id) ? <small>Awarded {new Date(earnedAchievementMap.get(achievement.id) as string).toLocaleDateString()}</small> : <small>Keep learning to unlock this achievement.</small>}
            </article>
          ))}
        </div>
      </section>

      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">YOUR RECENT ACTIVITY</p><h2>Learning history</h2></div></div>
        {activities.length ? <div className="activity-list">
          {activities.map((activity, index) => (
            <article className="activity-row" key={activity.created_at + "-" + index}>
              <span className="activity-dot" aria-hidden="true" />
              <div><strong>{eventLabel(activity.event_type)}</strong><small>{new Date(activity.created_at).toLocaleString()}</small></div>
              <span className="activity-reward">{activity.amount > 0 ? "+" : ""}{activity.amount} {activity.currency.toUpperCase()}</span>
            </article>
          ))}
        </div> : <div className="map-preparing"><h2>Your learning history starts here.</h2><p>Validated XP and coin events will appear as you complete learning activities.</p></div>}
      </section>

      <p className="dashboard-note">XP, coins, streaks and mastery scores are educational progress indicators. They do not certify clinical or procedural competence and never replace qualified assessment, supervision or local protocols.</p>
    </main>
  );
}
