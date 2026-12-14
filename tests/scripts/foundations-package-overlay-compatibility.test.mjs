import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { validateOverlay } from "../../scripts/validate-private-answer-key-overlays.mjs";

const manifest=JSON.parse(await readFile(resolve("content/import-maps/foundations-realm.json"),"utf8"));
const packages=[...manifest.level_packages,...manifest.case_packages,...(manifest.boss_battle_packages??[])];

test("every mapped Foundations level and case package is recognized by the private-overlay validator",async()=>{
  assert.equal(packages.length,21,"Expected 12 level packages, 8 case packages and 1 boss battle package");
  for(const entry of packages){
    const pkg=JSON.parse(await readFile(resolve(entry.package_path),"utf8"));
    const slug=pkg.boss_slug??pkg.level_slug??pkg.case_slug;
    const records=pkg.questions??pkg.decision_points;
    assert.ok(slug,entry.package_path+": package slug is required");
    assert.ok(Array.isArray(records)&&records.length>0,entry.package_path+": scored records are required");
    const emptyOverlay={
      schema_version:1,
      package_slug:slug,
      answer_keys:Object.fromEntries(records.map((record)=>[record.slug,{answer_key:{},scoring_rules:{}}]))
    };
    const errors=validateOverlay(pkg,emptyOverlay);
    assert.equal(errors.length,records.length,entry.package_path+": expected exactly one empty-key error per scored record");
    for(const record of records){
      assert.ok(errors.includes(record.slug+": answer_key must be an object containing answer."),
        entry.package_path+": validator must recognize "+record.content_json?.question_format+" for "+record.slug);
    }
  }
});

test("all mapped scored items use a format supported by the private-overlay validator",async()=>{
  const supported=new Set(["mcq","image_identification","true_false","multiple_select","matching","ordering","calculation"]);
  const unsupported=[];
  for(const entry of packages){
    const pkg=JSON.parse(await readFile(resolve(entry.package_path),"utf8"));
    for(const record of pkg.questions??pkg.decision_points??[]){
      if(!supported.has(record.content_json?.question_format))
        unsupported.push(entry.package_path+"#"+record.slug+":"+String(record.content_json?.question_format));
    }
  }
  assert.deepEqual(unsupported,[]);
});
