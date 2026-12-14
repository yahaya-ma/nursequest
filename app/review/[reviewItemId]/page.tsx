import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";
import QuestPlayer from "@/app/quests/quest-player";

type Version = { id:string; content_json:Record<string,unknown>; version_number:number };
type ItemRow = {
  id:string; slug:string; quest_id:string;
  content_versions:Version[]|Version|null;
};

function stringItems(value:unknown):{id:string;text:string}[]|undefined {
  if(!Array.isArray(value)) return undefined;
  return value.filter((entry):entry is {id:string;text:string}=>
    Boolean(entry)&&typeof entry==="object"&&
    typeof (entry as {id?:unknown}).id==="string"&&
    typeof (entry as {text?:unknown}).text==="string");
}

export default async function ReviewItemPage({params}:{params:Promise<{reviewItemId:string}>}) {
  const {reviewItemId}=await params;
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user) redirect("/login");
  const {data:profile}=await supabase.from("profiles")
    .select("onboarding_completed_at").eq("id",user.id).maybeSingle();
  if(!profile?.onboarding_completed_at) redirect("/onboarding");

  const {data:review}=await supabase.from("spaced_repetition_items")
    .select("id,content_item_id,due_at").eq("id",reviewItemId)
    .eq("user_id",user.id).lte("due_at",new Date().toISOString()).maybeSingle();
  if(!review) notFound();

  const {data:rawItem}=await supabase.from("content_items")
    .select("id,slug,quest_id,content_versions!inner(id,content_json,version_number)")
    .eq("id",review.content_item_id).eq("item_type","question")
    .eq("content_versions.status","published").maybeSingle();
  if(!rawItem) notFound();
  const item=rawItem as unknown as ItemRow;
  const versions=Array.isArray(item.content_versions)?item.content_versions:
    item.content_versions?[item.content_versions]:[];
  const version=[...versions].sort((a,b)=>b.version_number-a.version_number)[0];
  if(!version||!version.content_json) notFound();
  const content=version.content_json;
  const playerItem={
    id:item.id,slug:item.slug,itemType:"question" as const,versionId:version.id,isRequired:true,
    content:{
      question_format:typeof content.question_format==="string"?content.question_format:undefined,
      prompt:typeof content.prompt==="string"?content.prompt:undefined,
      options:stringItems(content.options),
      left_items:stringItems(content.left_items),
      right_options:stringItems(content.right_options),
      items:stringItems(content.items),
      unit:typeof content.unit==="string"?content.unit:undefined,
      unit_label:typeof content.unit_label==="string"?content.unit_label:undefined,
      answer_placeholder:typeof content.answer_placeholder==="string"?content.answer_placeholder:undefined,
      explanation:typeof content.explanation==="string"?content.explanation:undefined,
    },
  };

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <Link href="/" className="brand-mark">NQ <span>NurseQuest</span></Link>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link href="/dashboard">Dashboard</Link><Link href="/review">Review queue</Link>
          <Link href="/progress">Progress</Link><Link href="/profile">Profile</Link>
          <form action={signOut}><button className="text-button" type="submit">Sign out</button></form>
        </nav>
      </header>
      <p className="map-breadcrumb"><Link href="/review">Review queue</Link> / Scheduled question</p>
      <section className="map-intro">
        <p className="eyebrow">SPACED REPETITION · REVIEW</p>
        <h1>Strengthen your recall</h1>
        <p className="muted">Answer this question to complete the review and calculate your next interval.</p>
      </section>
      <QuestPlayer userId={user.id} questId={item.quest_id} items={[playerItem]} mode="review" reviewItemId={review.id}/>
    </main>
  );
}
