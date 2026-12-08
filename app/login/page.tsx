import Link from "next/link";
import { signIn } from "@/app/auth/actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Continue your journey.</h1>
        <p className="muted">Sign in to return to your learning path.</p>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <form action={signIn} className="auth-form">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
          <button type="submit" className="primary-button">Sign in</button>
        </form>
        <p className="auth-foot">New to NurseQuest? <Link href="/signup">Create an account</Link></p>
      </section>
    </main>
  );
}
