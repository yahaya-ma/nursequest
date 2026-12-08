import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

type DueReview = {
  id: string;
  content_item_id: string;
  due_at: string;
  interval_days: number;
  lapse_count: number;
};
type ContentRow = {
  id: string;
  slug: string;
  content_versions: { content_json: Record<string, unknown>; version_number: number }[] | { content_json: Record<string, unknown>; version_number: number } | null;
};

export default async function ReviewPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id",user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: dueRows } = await supabase.from("spaced_repetition_items")
    .select("id,content_item_id,due_at,interval_days,lapse_count")
    .eq("user_id",user.id).lte("due_at",new Date().toISOString())
    .order("due_at",{ascending:true}).limit(30);
  const dueItems = (dueRows ?? []) as DueReview[];
  const contentIds = dueItems.map((item)=>item.content_item_id);
  const { data: contentRows } = contentIds.length
    ? await supabase.from("content_items")
        .select("id,slug,content_versions!inner(content_json,version_number)")
        .in("id",contentIds).eq("content_versions.status","published")
    : { data: [] as ContentRow[] };

  const contentMap = new Map<string,{slug:string;prompt:string}>();
  for (const row of (contentRows ?? []) as unknown as ContentRow[]) {
    const versions = Array.isArray(row.content_versions)
      ? row.content_versions
      : row.content_versions ? [row.content_versions] : [];
    const latest = [...versions].sort((a,b)=>b.version_number-a.version_number)[0];
    contentMap.set(row.id,{
      slug:row.slug,
      prompt:typeof latest?.content_json?.prompt==="string" ? latest.content_json.prompt : row.slug.replaceAll("-"," "),
    });
  }
  const availableItems = dueItems.filter((item)=>contentMap.has(item.content_item_id));

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link href="/dashboard">Dashboard</Link><Link href="/worlds">Learning map</Link>
          <Link href="/progress">Progress</Link><Link href="/profile">Profile</Link>
          <form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <section className="map-intro">
        <p className="eyebrow">SPACED REPETITION</p>
        <h1>Review due questions</h1>
        <p className="muted">Revisit questions at scheduled intervals to strengthen long-term retention.</p>
      </section>
      <section className="progress-section">
        <div className="section-heading"><div><p className="eyebrow">READY WHEN YOU ARE</p><h2>{availableItems.length} due {availableItems.length===1?"question":"questions"}</h2></div></div>
        {availableItems.length ? <div className="mission-list">
          {availableItems.map((item)=>{
            const content=contentMap.get(item.content_item_id);
            return <article className="mission-card" key={item.id}>
              <span className="mission-status">DUE FOR REVIEW</span>
              <h3>{content?.prompt}</h3>
              <p>Previous interval: {Number(item.interval_days)} days · Lapses: {item.lapse_count}</p>
              <Link className="primary-button" href={"/review/"+item.id}>Start review</Link>
            </article>;
          })}
        </div> : <div className="map-preparing"><h2>You are up to date.</h2><p>When a question becomes due, it will appear here. Keep learning to build your review schedule.</p><Link className="primary-button" href="/worlds">Continue learning</Link></div>}
      </section>
    </main>
  );
}
