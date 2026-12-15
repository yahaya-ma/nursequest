import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { validateBossPackage } from "./validate-foundations-boss-battle.mjs";
import { validateOverlay } from "./validate-private-answer-key-overlays.mjs";
import { preflightPackageReferences } from "../lib/foundations-import-preflight.mjs";

const args=process.argv.slice(2);
const pathArgs=args.filter(arg=>!arg.startsWith("--"));
const packagePath=resolve(pathArgs[0]??"content/drafts/foundations-realm/boss-battle/foundations-boss-battle.json");
const overlayPath=resolve(pathArgs[1]??"content/private/foundations-realm/foundations-boss-battle.private-overlay.json");
const dryRun=args.includes("--dry-run");

function fail(message){console.error("✖ "+message);process.exitCode=1;}
async function main(){
  const pkg=JSON.parse(await readFile(packagePath,"utf8"));
  const overlay=JSON.parse(await readFile(overlayPath,"utf8"));
  const packageErrors=validateBossPackage(pkg);
  const overlayErrors=validateOverlay(pkg,overlay);
  const referenceErrors=preflightPackageReferences(pkg.references,[
    {label:"Boss briefing lesson",keys:pkg.lesson?.reference_keys},
    ...(pkg.questions??[]).map(question=>({label:"Boss question "+String(question.slug),keys:question.reference_keys})),
  ]);
  if(packageErrors.length||overlayErrors.length||referenceErrors.length){
    for(const error of packageErrors)console.error("Package: "+error);
    for(const error of overlayErrors)console.error("Overlay: "+error);
    for(const error of referenceErrors)console.error("Reference preflight: "+error);
    process.exitCode=1;return;
  }

  const sortOrderRaw=process.env.NURSEQUEST_BOSS_SORT_ORDER??"2";
  if(!/^\d+$/.test(sortOrderRaw)||Number(sortOrderRaw)<1)throw new Error("NURSEQUEST_BOSS_SORT_ORDER must be a positive integer.");
  const boss={
    slug:pkg.boss_slug,
    title:pkg.title,
    description:pkg.content_scope,
    sort_order:Number(sortOrderRaw),
    world_slug:pkg.world_slug,
    region_slug:pkg.production_region_slug,
    level_slug:pkg.production_level_slug,
    completion_requirements:{all_required_questions_correct:true}
  };
  const refsByKey=new Map();
  const referenceKeys=[...new Set([
    ...(pkg.lesson.reference_keys??[]),
    ...pkg.questions.flatMap(q=>q.reference_keys??[])
  ])];
  for(const key of referenceKeys){
    const ref=pkg.references.find(item=>item.key===key);
    if(!ref)throw new Error("Package refers to unknown clinical reference: "+key);
  }

  if(dryRun){
    console.log("Boss package and private overlay structure are valid.");
    console.log(JSON.stringify({boss_slug:pkg.boss_slug,level:pkg.production_level_slug,questions:pkg.questions.length,formats:[...new Set(pkg.questions.map(q=>q.content_json.question_format))],references:referenceKeys.length,dry_run:true},null,2));
    return;
  }

  const url=process.env.SUPABASE_URL??process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey=process.env.SUPABASE_ANON_KEY??process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const email=process.env.NURSEQUEST_CONTENT_EDITOR_EMAIL;
  const password=process.env.NURSEQUEST_CONTENT_EDITOR_PASSWORD;
  if(!url||!anonKey||!email||!password)
    throw new Error("Set SUPABASE_URL, SUPABASE_ANON_KEY, NURSEQUEST_CONTENT_EDITOR_EMAIL and NURSEQUEST_CONTENT_EDITOR_PASSWORD. Never use a service-role key.");
  const supabase=createClient(url,anonKey,{auth:{persistSession:false,autoRefreshToken:false}});
  const {error:authError}=await supabase.auth.signInWithPassword({email,password});
  if(authError)throw new Error("Content-editor sign-in failed: "+authError.message);

  const lesson={
    slug:pkg.lesson.slug,sort_order:1,item_type:"lesson",is_required:true,
    content_json:pkg.lesson.content_json,rationale:pkg.lesson.rationale,
    reference_keys:pkg.lesson.reference_keys
  };
  const questions=pkg.questions.map((question,index)=>{
    const privateEntry=overlay.answer_keys[question.slug];
    return {
      slug:question.slug,sort_order:index+2,item_type:"question",is_required:true,
      content_json:question.content_json,rationale:question.rationale,
      answer_key:privateEntry.answer_key,
      scoring_rules:privateEntry.scoring_rules??{},
      reference_keys:question.reference_keys
    };
  });

  // One authenticated RPC owns mapping, reference registration and the complete
  // content bundle in one PostgreSQL transaction. A failure rolls everything back.
  const {data,error}=await supabase.rpc("import_foundations_boss_battle_package",{
    p_region_slug:pkg.production_region_slug,
    p_level_slug:pkg.production_level_slug,
    p_references:pkg.references,
    p_boss:boss,
    p_lesson:lesson,
    p_questions:questions
  });
  if(error)throw new Error("Atomic boss-battle package import rolled back: "+error.message);
  console.log("Foundations boss battle imported successfully as draft.");
  console.log(JSON.stringify({quest_id:data.quest_id,quest_slug:data.quest_slug,quest_type:data.quest_type,quest_status:data.quest_status,idempotent:data.idempotent,bundle:data.bundle},null,2));
  console.log("No clinical review, approval or publication was performed.");
  await supabase.auth.signOut();
}
main().catch(error=>fail(error instanceof Error?error.message:String(error)));
