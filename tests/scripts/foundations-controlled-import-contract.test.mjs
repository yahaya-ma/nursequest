import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const actions = await readFile(new URL("../../app/staff/actions.ts", import.meta.url), "utf8");
const importer = await readFile(new URL("../../scripts/import-foundations-boss-battle.mjs", import.meta.url), "utf8");
const packageAction = (name, nextName) => {
  const start = actions.indexOf("export async function " + name);
  assert.notEqual(start, -1, name + " must exist");
  const end = nextName ? actions.indexOf("export async function " + nextName, start + 1) : actions.length;
  return actions.slice(start, end === -1 ? actions.length : end);
};

test("assessment imports require a separate exact-match private overlay", () => {
  const source = packageAction("importFoundationsAssessmentPackageAction", "importFoundationsClinicalCasePackageAction");
  assert.match(source, /JSON\.parse\(field\(formData,"privateOverlay"\)\)/);
  assert.match(source, /overlayMap\(overlay,slugs\)/);
  assert.match(source, /Private answer keys were supplied separately/);
  assert.match(source, /Medication Safety packages must declare two independent qualified reviewers/);
  assert.match(source, /import_foundations_assessment_package/);
  assert.match(source, /import_foundations_assessment_package/);
  assert.doesNotMatch(source, /publish_content_version|publish_level_bundle|record_content_review_decision/);
});

test("clinical-case imports use the separate overlay and atomic case-bundle RPC", () => {
  const source = packageAction("importFoundationsClinicalCasePackageAction", ""); 
  assert.match(source, /privateOverlay/);
  assert.match(source, /overlayMap/);
  assert.match(source, /import_foundations_clinical_case_package/);
  assert.match(source, /import_foundations_clinical_case_package/);
  assert.doesNotMatch(source, /publish_content_version|publish_level_bundle|record_content_review_decision/);
});

test("boss-battle CLI validates both files before any authenticated write path", () => {
  const validation = importer.indexOf("validateBossPackage(pkg)");
  const dryRun = importer.indexOf("if(dryRun)");
  const credentials = importer.indexOf("NURSEQUEST_CONTENT_EDITOR_EMAIL");
  const write = importer.indexOf("import_foundations_boss_battle_package");
  assert.ok(validation >= 0 && dryRun > validation && credentials > dryRun && write > credentials);
  assert.match(importer, /Never use a service-role key/);
  assert.match(importer, /import_foundations_boss_battle_package/);
  assert.match(importer, /No clinical review, approval or publication was performed/);
  assert.doesNotMatch(importer, /SUPABASE_SERVICE_ROLE_KEY/);
});

test("boss-battle CLI preflights lesson and every question reference before authentication or writes", () => {
  const preflight=importer.indexOf("preflightPackageReferences(pkg.references");
  const auth=importer.indexOf("signInWithPassword");
  const firstWrite=importer.indexOf("import_foundations_boss_battle_package");
  assert.ok(preflight>=0 && auth>preflight && firstWrite>preflight);
  assert.match(importer,/Boss briefing lesson/);
  assert.match(importer,/Boss question /);
});

test("all package import actions use a single atomic RPC, not separate mapping/reference writes", () => {
  for (const [name,next] of [
    ["importFoundationsLessonPackageAction","importFoundationsAssessmentPackageAction"],
    ["importFoundationsAssessmentPackageAction","importFoundationsClinicalCasePackageAction"],
    ["importFoundationsClinicalCasePackageAction",null],
  ]) {
    const source=packageAction(name,next);
    assert.match(source,/import_foundations_(lesson|assessment|clinical_case)_package/);
    assert.doesNotMatch(source,/ensure_foundations_quest_map|upsert_foundations_clinical_references|create_content_lesson_bundle|create_foundations_assessment_bundle|create_clinical_case_bundle/);
  }
  assert.match(importer,/import_foundations_boss_battle_package/);
  assert.doesNotMatch(importer,/ensure_foundations_quest_map|upsert_foundations_clinical_references|create_foundations_boss_battle_bundle/);
});
