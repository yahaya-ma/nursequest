import Link from "next/link";
import { signUp } from "@/app/auth/actions";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <p className="eyebrow">START YOUR JOURNEY</p>
        <h1>Every challenge makes you better.</h1>
        <p className="muted">Create your account first. We’ll set up your nursing learning journey in the next step.</p>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <form action={signUp} className="auth-form">
          <label htmlFor="displayName">Your name</label>
          <input id="displayName" name="displayName" type="text" minLength={2} maxLength={80} autoComplete="name" required />
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" minLength={8} autoComplete="new-password" required />
          <button type="submit" className="primary-button">Create account</button>
        </form>
        <p className="auth-foot">Already registered? <Link href="/login">Sign in</Link></p>
        <p className="legal-note">NurseQuest supports learning. It does not certify clinical competence or replace supervision.</p>
      </section>
    </main>
  );
}
