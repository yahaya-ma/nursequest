import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import QuestPlayer from "@/app/quests/quest-player";

type ContentVersion = { id: string; content_json: Record<string, unknown>; version_number: number };
function isSafeImageUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
type ContentItem = {
  id: string;
  slug: string;
  item_type: "lesson" | "question" | "clinical_case";
  sort_order: number;
  is_required: boolean;
  content_versions: ContentVersion[] | ContentVersion | null;
};

export default async function QuestPage({
  params,
}: {
  params: Promise<{ regionSlug: string; levelSlug: string; questSlug: string }>;
}) {
  const { regionSlug, levelSlug, questSlug } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed_at) redirect("/onboarding");

  const { data: region } = await supabase.from("regions")
    .select("id,title").eq("slug", regionSlug).eq("publication_status", "published").maybeSingle();
  if (!region) notFound();

  const { data: level } = await supabase.from("levels")
    .select("id,title").eq("region_id", region.id).eq("slug", levelSlug)
    .eq("publication_status", "published").maybeSingle();
  if (!level) notFound();

  const { data: quest } = await supabase.from("quests")
    .select("id,title,description,quest_type")
    .eq("level_id", level.id).eq("slug", questSlug)
    .eq("publication_status", "published").maybeSingle();
  if (!quest) notFound();

  const { data: rawItems } = await supabase.from("content_items")
    .select("id,slug,item_type,sort_order,is_required,content_versions!inner(id,content_json,version_number)")
    .eq("quest_id", quest.id)
    .in("item_type", ["lesson", "question", "clinical_case"])
    .eq("content_versions.status", "published")
    .order("sort_order", { ascending: true });

  const items = ((rawItems ?? []) as unknown as ContentItem[])
    .map((item) => {
      const versions = Array.isArray(item.content_versions)
        ? item.content_versions
        : item.content_versions ? [item.content_versions] : [];
      const version = [...versions].sort((a, b) => b.version_number - a.version_number)[0];
      if (!version || !version.content_json || typeof version.content_json !== "object") return null;
      if (item.item_type !== "lesson" && item.item_type !== "question" && item.item_type !== "clinical_case") return null;
      const content = version.content_json;
      const sections = Array.isArray(content.sections)
        ? content.sections.filter((section): section is { heading?: string; body?: string } =>
            Boolean(section) && typeof section === "object" &&
            (typeof (section as { heading?: unknown }).heading === "string" || typeof (section as { body?: unknown }).body === "string"))
        : undefined;
      const options = Array.isArray(content.options)
        ? content.options.filter((option): option is { id: string; text: string } =>
            Boolean(option) && typeof option === "object" &&
            typeof (option as { id?: unknown }).id === "string" &&
            typeof (option as { text?: unknown }).text === "string")
        : undefined;
      return {
        id: item.id,
        slug: item.slug,
        itemType: item.item_type,
        versionId: version.id,
        isRequired: item.is_required,
        content: {
          title: typeof content.title === "string" ? content.title : undefined,
          image: content.image && typeof content.image === "object" &&
            isSafeImageUrl((content.image as { url?: unknown }).url) &&
            typeof (content.image as { alt_text?: unknown }).alt_text === "string" &&
            typeof (content.image as { source?: unknown }).source === "string" &&
            typeof (content.image as { license?: unknown }).license === "string"
            ? {
                url: (content.image as { url: string }).url,
                alt_text: (content.image as { alt_text: string }).alt_text,
                source: (content.image as { source: string }).source,
                license: (content.image as { license: string }).license,
                attribution: typeof (content.image as { attribution?: unknown }).attribution === "string"
                  ? (content.image as { attribution: string }).attribution
                  : undefined,
              }
            : undefined,
          heading: typeof content.heading === "string" ? content.heading : undefined,
          body: typeof content.body === "string" ? content.body : undefined,
          sections,
          question_format: typeof content.question_format === "string" ? content.question_format : undefined,
          prompt: typeof content.prompt === "string" ? content.prompt : undefined,
          options,
          left_items: Array.isArray(content.left_items)
            ? content.left_items.filter((entry): entry is { id: string; text: string } =>
                Boolean(entry) && typeof entry === "object" &&
                typeof (entry as { id?: unknown }).id === "string" &&
                typeof (entry as { text?: unknown }).text === "string")
            : undefined,
          right_options: Array.isArray(content.right_options)
            ? content.right_options.filter((entry): entry is { id: string; text: string } =>
                Boolean(entry) && typeof entry === "object" &&
                typeof (entry as { id?: unknown }).id === "string" &&
                typeof (entry as { text?: unknown }).text === "string")
            : undefined,
          items: Array.isArray(content.items)
            ? content.items.filter((entry): entry is { id: string; text: string } =>
                Boolean(entry) && typeof entry === "object" &&
                typeof (entry as { id?: unknown }).id === "string" &&
                typeof (entry as { text?: unknown }).text === "string")
            : undefined,
          unit: typeof content.unit === "string" ? content.unit : undefined,
          unit_label: typeof content.unit_label === "string" ? content.unit_label : undefined,
          answer_placeholder: typeof content.answer_placeholder === "string" ? content.answer_placeholder : undefined,
          explanation: typeof content.explanation === "string" ? content.explanation : undefined,
          case_summary: typeof content.case_summary === "string" ? content.case_summary : undefined,
          patient_context: typeof content.patient_context === "string" ? content.patient_context : undefined,
          presenting_concern: typeof content.presenting_concern === "string" ? content.presenting_concern : undefined,
          history: Array.isArray(content.history)
            ? content.history.filter((entry): entry is string => typeof entry === "string")
            : undefined,
          assessment_findings: Array.isArray(content.assessment_findings)
            ? content.assessment_findings.filter((entry): entry is { label: string; value: string } =>
                Boolean(entry) && typeof entry === "object" &&
                typeof (entry as { label?: unknown }).label === "string" &&
                typeof (entry as { value?: unknown }).value === "string")
            : undefined,
          case_safety_note: typeof content.case_safety_note === "string" ? content.case_safety_note : undefined,
        },
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link href="/dashboard">Dashboard</Link><Link href="/worlds">Learning map</Link>
          <Link href="/profile">Profile</Link><form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <p className="map-breadcrumb"><Link href="/worlds">Learning map</Link> / <Link href={`/regions/${regionSlug}`}>{region.title}</Link> / <Link href={`/regions/${regionSlug}/levels/${levelSlug}`}>{level.title}</Link> / {quest.title}</p>
      <section className="map-intro">
        <p className="eyebrow">QUEST · {quest.quest_type.replace("_", " ").toUpperCase()}</p>
        <h1>{quest.title}</h1>
        <p className="muted">{quest.description}</p>
      </section>
      <QuestPlayer userId={user.id} questId={quest.id} questType={quest.quest_type} items={items} />
    </main>
  );
}
