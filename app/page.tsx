export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
        The Nursing Skills Academy
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        NurseQuest
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
        Every challenge makes you a better nurse.
      </p>
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="font-semibold text-slate-900">The Foundations Realm is being prepared.</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          This is the initial application shell. Learning pathways, progress tracking and Nori will be
          introduced in their approved development phases.
        </p>
      </div>
      <p className="mt-8 text-xs text-slate-500">Educational use only · Not a substitute for clinical supervision or institutional protocols.</p>
    </main>
  );
}
