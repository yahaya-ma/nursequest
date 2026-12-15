import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">NURSEQUEST · OFFLINE</p>
        <h1>You are offline.</h1>
        <p className="muted">NurseQuest could not reach the network. The installation shell is available. Lessons you explicitly saved on this device can be opened in the offline library. If a quest was already open when your connection dropped, submitted answers can be queued on this device and checked by the server after you reconnect and return to NurseQuest. New quests and account data still require a connection; XP and progress are confirmed only after server validation.</p>
        <Link className="primary-button" href="/">Try again</Link>
        <p><Link href="/offline-library">Open lessons saved on this device</Link></p>
        <p className="muted">Your progress is stored through the secure online learning service. Do not assume an answer or reward has been saved until the app confirms it.</p>
      </section>
    </main>
  );
}
