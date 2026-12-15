import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";

async function createTemplate(packagePath) {
  const pkg=JSON.parse(await readFile(resolve(packagePath),"utf8"));
  const records=Array.isArray(pkg.questions)?pkg.questions:pkg.decision_points;
  if(!Array.isArray(records)||records.length===0) throw new Error(packagePath+": package must contain questions or decision_points.");
  const answer_keys={};
  for(const record of records) {
    if(typeof record.slug!=="string"||!record.slug) throw new Error(packagePath+": every scored item needs a slug.");
    if(Object.hasOwn(answer_keys,record.slug)) throw new Error(packagePath+": duplicate scored-item slug "+record.slug);
    answer_keys[record.slug]={answer_key:{},scoring_rules:{}};
  }
  return JSON.stringify({
    schema_version:1,
    package_slug:pkg.boss_slug??pkg.level_slug??pkg.case_slug,
    warning:"TEMPLATE ONLY. Every answer_key must be authored and clinically verified by qualified humans. Empty keys are intentionally rejected by the importer.",
    answer_keys
  },null,2)+"\n";
}

if(process.argv[2]==="--all") {
  const manifest=JSON.parse(await readFile(resolve("content/import-maps/foundations-realm.json"),"utf8"));
  const entries=[...manifest.level_packages,...manifest.case_packages,...(manifest.boss_battle_packages??[])];
  const outputDir=resolve("content/private/foundations-realm");
  await mkdir(outputDir,{recursive:true});
  for(const entry of entries) {
    const template=await createTemplate(entry.package_path);
    const filename=basename(entry.package_path).replace(/\.json$/,".private-overlay.json");
    await writeFile(join(outputDir,filename),template,{encoding:"utf8",flag:"wx"});
  }
  console.log("Created "+entries.length+" empty private overlay templates in content/private/foundations-realm/. Fill and clinically verify every key; never commit these files.");
} else {
  const packagePath=process.argv[2];
  if(!packagePath) {
    console.error("Usage: node scripts/generate-private-answer-key-template.mjs <package-json-path> | --all");
    process.exit(2);
  }
  process.stdout.write(await createTemplate(packagePath));
}
