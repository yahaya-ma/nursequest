import Link from "next/link";
import OfflineLessonLibrary from "./offline-lesson-library";

export default function OfflineLibraryPage() {
  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Offline library navigation">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/worlds">Learning map</Link>
        </nav>
      </header>
      <OfflineLessonLibrary />
    </main>
  );
}
