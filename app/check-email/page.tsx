import Link from "next/link";

export default function CheckEmailPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <p className="eyebrow">ONE MORE STEP</p>
        <h1>Check your email.</h1>
        <p className="muted">If email confirmation is enabled, Supabase has sent a verification link. Confirm your address before signing in.</p>
        <Link href="/login" className="primary-button button-link">Return to sign in</Link>
      </section>
    </main>
  );
}
