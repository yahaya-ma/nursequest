import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">NURSEQUEST · OFFLINE</p>
        <h1>You are offline.</h1>
        <p className="muted">NurseQuest could not reach the network. The installation shell is available. Lessons you explicitly saved on this device can be opened in the offline library; new lessons, questions, account data and progress still require a connection.</p>
        <Link className="primary-button" href="/">Try again</Link>
        <p><Link href="/offline-library">Open lessons saved on this device</Link></p>
        <p className="muted">Your progress is stored through the secure online learning service. Do not assume an answer or reward has been saved until the app confirms it.</p>
      </section>
    </main>
  );
}
