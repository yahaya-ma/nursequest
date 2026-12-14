import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function validateOverlay(pkg,overlay) {
  const errors=[];
  const packageSlug=pkg?.boss_slug??pkg?.level_slug??pkg?.case_slug;
  const records=Array.isArray(pkg?.questions)?pkg.questions:pkg?.decision_points;
  if(typeof packageSlug!=="string"||!Array.isArray(records)||records.length===0) {
    return ["Package must contain a level_slug/case_slug and scored questions or decision_points."];
  }
  if(!overlay||typeof overlay!=="object"||Array.isArray(overlay)||overlay.schema_version!==1||
     overlay.package_slug!==packageSlug||!overlay.answer_keys||
     typeof overlay.answer_keys!=="object"||Array.isArray(overlay.answer_keys)) {
    return ["Overlay must use schema_version 1, match the package_slug and contain an answer_keys object."];
  }
  const expected=records.map((record)=>record?.slug);
  if(expected.some((slug)=>typeof slug!=="string"||!slug)||new Set(expected).size!==expected.length) {
    errors.push("Every scored package record must have a unique non-empty slug.");
    return errors;
  }
  const actual=Object.keys(overlay.answer_keys);
  for(const slug of expected) if(!Object.hasOwn(overlay.answer_keys,slug)) errors.push("Missing private answer key: "+slug);
  for(const slug of actual) if(!expected.includes(slug)) errors.push("Unknown private answer-key slug: "+slug);

  for(const record of records) {
    const slug=record.slug;
    const entry=overlay.answer_keys[slug];
    if(!entry||typeof entry!=="object"||Array.isArray(entry)) continue;
    const key=entry.answer_key;
    const rules=entry.scoring_rules??{};
    if(!key||typeof key!=="object"||Array.isArray(key)||!Object.hasOwn(key,"answer")) {
      errors.push(slug+": answer_key must be an object containing answer.");
      continue;
    }
    if(!rules||typeof rules!=="object"||Array.isArray(rules)) {
      errors.push(slug+": scoring_rules must be an object.");
      continue;
    }
    const answer=key.answer;
    const content=record.content_json??{};
    const ids=(items)=>Array.isArray(items)?items.map((item)=>item?.id).filter((id)=>typeof id==="string"):[];
    const optionIds=ids(content.options);
    switch(content.question_format) {
      case "mcq":
      case "image_identification":
        if(typeof answer!=="string"||!optionIds.includes(answer))
          errors.push(slug+": answer must be one existing option ID.");
        break;
      case "true_false":
        if(answer!=="true"&&answer!=="false")
          errors.push(slug+": answer must be the string true or false.");
        break;
      case "multiple_select":
        if(!Array.isArray(answer)||answer.length===0||answer.some((id)=>typeof id!=="string")||
           new Set(answer).size!==answer.length||answer.some((id)=>!optionIds.includes(id)))
          errors.push(slug+": answer must be a non-empty array of unique existing option IDs.");
        break;
      case "matching": {
        const leftIds=ids(content.left_items);
        const rightIds=ids(content.right_options);
        if(!answer||typeof answer!=="object"||Array.isArray(answer)||
           Object.keys(answer).length!==leftIds.length||
           leftIds.some((id)=>!Object.hasOwn(answer,id))||
           Object.entries(answer).some(([left,right])=>!leftIds.includes(left)||typeof right!=="string"||!rightIds.includes(right)))
          errors.push(slug+": answer must map every left-item ID to a valid right-option ID.");
        break;
      }
      case "ordering": {
        const itemIds=ids(content.items);
        if(!Array.isArray(answer)||answer.length!==itemIds.length||
           answer.some((id)=>typeof id!=="string"||!itemIds.includes(id))||
           new Set(answer).size!==answer.length)
          errors.push(slug+": answer must contain every ordering item ID exactly once.");
        break;
      }
      case "calculation":
        if(!answer||typeof answer!=="object"||Array.isArray(answer)||
           typeof answer.value!=="number"||!Number.isFinite(answer.value)||
           typeof answer.unit!=="string"||answer.unit!==content.unit)
          errors.push(slug+": answer must contain a finite numeric value and the exact content unit.");
        if(Object.hasOwn(rules,"absolute_tolerance")&&
           (typeof rules.absolute_tolerance!=="number"||!Number.isFinite(rules.absolute_tolerance)||
            rules.absolute_tolerance<0||rules.absolute_tolerance>1000000))
          errors.push(slug+": absolute_tolerance must be a number between 0 and 1,000,000.");
        break;
      default:
        errors.push(slug+": unsupported question format "+String(content.question_format)+".");
    }
  }
  return errors;
}

async function main() {
  const [packagePath,overlayPath]=process.argv.slice(2);
  if(!packagePath||!overlayPath) {
    console.error("Usage: node scripts/validate-private-answer-key-overlays.mjs <public-package.json> <private-overlay.json>");
    process.exitCode=2;
    return;
  }
  try {
    const pkg=JSON.parse(await readFile(resolve(packagePath),"utf8"));
    const overlay=JSON.parse(await readFile(resolve(overlayPath),"utf8"));
    const errors=validateOverlay(pkg,overlay);
    if(errors.length) {
      for(const error of errors) console.error("✖ "+error);
      process.exitCode=1;
    } else {
      console.log("Private answer-key overlay structure is valid for "+(pkg.level_slug??pkg.case_slug)+". This check does not establish clinical correctness or approval.");
    }
  } catch(error) {
    console.error("Unable to validate package/overlay: "+String(error));
    process.exitCode=1;
  }
}

if(process.argv[1]&&resolve(process.argv[1])===resolve(fileURLToPath(import.meta.url))) await main();
