import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function RegionPage({ params }: { params: Promise<{ regionSlug: string }> }) {
  const { regionSlug } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: region } = await supabase.from("regions")
    .select("id,slug,title,description,world_id,worlds(title)")
    .eq("slug", regionSlug).eq("publication_status", "published").maybeSingle();
  if (!region) notFound();

  const { data: publishedLevels } = await supabase.from("levels")
    .select("id,slug,title,description,sort_order,difficulty")
    .eq("region_id", region.id).eq("publication_status", "published").order("sort_order");
  const publishedLevelIds = publishedLevels?.map((level) => level.id) ?? [];
  const { data: publishedQuests } = publishedLevelIds.length
    ? await supabase.from("quests").select("id,level_id").in("level_id", publishedLevelIds).eq("publication_status", "published")
    : { data: [] };
  const levels = publishedLevels?.filter((level) => publishedQuests?.some((quest) => quest.level_id === level.id)) ?? [];

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link href="/dashboard">Dashboard</Link><Link href="/worlds">Learning worlds</Link>
          <Link href="/profile">Profile</Link><form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <p className="map-breadcrumb"><Link href="/worlds">Learning map</Link> / {region.title}</p>
      <section className="map-intro">
        <p className="eyebrow">FOUNDATIONS REALM · REGION</p>
        <h1>{region.title}</h1>
        <p className="muted">{region.description || "This region will guide you through structured learning levels and practical knowledge checks."}</p>
      </section>
      {levels?.length ? (
        <div className="map-level-list">
          {levels.map((level, index) => (
            <article className="map-level-card" key={level.id}>
              <span className="map-index">LEVEL {String(index + 1).padStart(2, "0")}</span>
              <h2>{level.title}</h2><p>{level.description}</p><Link className="map-card-link" href={`/regions/${regionSlug}/levels/${level.slug}`}>View level <span aria-hidden="true">→</span></Link>
              <span className="map-difficulty">Difficulty {level.difficulty}/5</span>
            </article>
          ))}
        </div>
      ) : (
        <section className="map-preparing">
          <span className="map-preparing-mark" aria-hidden="true">NQ</span>
          <h2>This region is being prepared.</h2>
          <p>Levels and quests will appear here after their learning content has been developed and clinically reviewed. We will not present unfinished material as approved nursing education.</p>
          <Link className="primary-button" href="/worlds">Back to learning map</Link>
        </section>
      )}
    </main>
  );
}
