import Link from "next/link";

const pathways = [
  ["01", "Nursing Students", "Strengthen your foundations and build clinical reasoning."],
  ["02", "Intern Nurses", "Connect what you know with supervised clinical practice."],
  ["03", "Newly Qualified Nurses", "Build confidence as you transition into professional practice."],
  ["04", "Experienced Nurses", "Refresh knowledge and keep developing your practice."],
];

export default function Home() {
  return (
    <main className="landing-shell">
      <nav className="landing-nav">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <div className="nav-actions">
          <Link href="/login" className="nav-login">Sign in</Link>
          <Link href="/signup" className="nav-cta">Get started</Link>
        </div>
      </nav>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE NURSING SKILLS ACADEMY</p>
          <h1>Every challenge makes you a <em>better nurse.</em></h1>
          <p className="hero-description">A guided learning journey built to strengthen nursing knowledge, clinical reasoning and confidence — one challenge at a time.</p>
          <div className="hero-actions">
            <Link href="/signup" className="primary-button">Start learning</Link>
            <Link href="/login" className="secondary-button">I already have an account</Link>
          </div>
          <p className="hero-footnote">Start with the Foundations Realm.</p>
        </div>
        <div className="hero-art" aria-label="NurseQuest learning journey preview">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="nori-card">
            <span className="nori-star">✦</span>
            <div className="nori-avatar">N</div>
            <p className="nori-name">Meet Nori</p>
            <p className="nori-caption">Your learning companion</p>
          </div>
          <div className="floating-tag tag-top">LEARN</div>
          <div className="floating-tag tag-bottom">PRACTISE · GROW</div>
        </div>
      </section>
      <section className="pathway-section">
        <p className="eyebrow">YOUR JOURNEY, YOUR STAGE</p>
        <h2>One academy. Four pathways.</h2>
        <div className="pathway-grid">
          {pathways.map(([number,title,description]) => (
            <article className="pathway-card" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className="landing-footer">
        <span>NurseQuest · The Nursing Skills Academy</span>
        <span>Educational use only. Not a substitute for clinical supervision or institutional protocols.</span>
      </footer>
    </main>
  );
}
