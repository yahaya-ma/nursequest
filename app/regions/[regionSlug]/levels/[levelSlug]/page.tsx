import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function LevelPage({
  params,
}: {
  params: Promise<{ regionSlug: string; levelSlug: string }>;
}) {
  const { regionSlug, levelSlug } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: region } = await supabase.from("regions")
    .select("id,title").eq("slug", regionSlug).eq("publication_status","published").maybeSingle();
  if (!region) notFound();

  const { data: level } = await supabase.from("levels")
    .select("id,title,description,difficulty,sort_order")
    .eq("region_id",region.id).eq("slug",levelSlug)
    .eq("publication_status","published").maybeSingle();
  if (!level) notFound();

  const { data: quests } = await supabase.from("quests")
    .select("id,slug,title,description,quest_type,sort_order")
    .eq("level_id",level.id).eq("publication_status","published").order("sort_order");

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link href="/dashboard">Dashboard</Link><Link href="/worlds">Learning map</Link>
          <Link href="/profile">Profile</Link><form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <p className="map-breadcrumb"><Link href="/worlds">Learning map</Link> / <Link href={`/regions/${regionSlug}`}>{region.title}</Link> / {level.title}</p>
      <section className="map-intro">
        <p className="eyebrow">LEVEL · DIFFICULTY {level.difficulty}/5</p>
        <h1>{level.title}</h1><p className="muted">{level.description}</p>
      </section>
      {quests?.length ? (
        <section className="quest-list">
          <h2>Quests in this level</h2>
          {quests.map((quest,index)=><article className="map-level-card" key={quest.id}>
            <span className="map-index">QUEST {String(index+1).padStart(2,"0")} · {quest.quest_type.replace("_"," ").toUpperCase()}</span>
            <h3>{quest.title}</h3><p>{quest.description}</p><Link className="map-card-link" href={`/regions/${regionSlug}/levels/${levelSlug}/quests/${quest.slug}`}>Start quest <span aria-hidden="true">→</span></Link>
          </article>)}
        </section>
      ) : <section className="map-preparing">
        <span className="map-preparing-mark" aria-hidden="true">NQ</span>
        <h2>Quests are being prepared.</h2>
        <p>This level will become available when its lessons, questions, explanations and references have completed clinical review and publication.</p>
        <Link className="primary-button" href={`/regions/${regionSlug}`}>Back to region</Link>
      </section>}
    </main>
  );
}
