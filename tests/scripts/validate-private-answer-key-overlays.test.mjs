import test from "node:test";
import assert from "node:assert/strict";
import { validateOverlay } from "../../scripts/validate-private-answer-key-overlays.mjs";

const packageData={
  level_slug:"synthetic-overlay-test",
  questions:[
    {slug:"mcq",content_json:{question_format:"mcq",options:[{id:"a"},{id:"b"}]}},
    {slug:"boolean",content_json:{question_format:"true_false"}},
    {slug:"multi",content_json:{question_format:"multiple_select",options:[{id:"a"},{id:"b"},{id:"c"}]}},
    {slug:"matching",content_json:{question_format:"matching",left_items:[{id:"l1"},{id:"l2"}],right_options:[{id:"r1"},{id:"r2"}]}},
    {slug:"ordering",content_json:{question_format:"ordering",items:[{id:"s1"},{id:"s2"},{id:"s3"}]}},
    {slug:"calculation",content_json:{question_format:"calculation",unit:"mL"}},
    {slug:"image",content_json:{question_format:"image_identification",options:[{id:"img-a"},{id:"img-b"}]}}
  ]
};
const validAnswers={
  mcq:{answer:"a"},
  boolean:{answer:"true"},
  multi:{answer:["a","c"]},
  matching:{answer:{l1:"r2",l2:"r1"}},
  ordering:{answer:["s2","s1","s3"]},
  calculation:{answer:{value:2.5,unit:"mL"}},
  image:{answer:"img-b"}
};
function overlay(answers=validAnswers) {
  return {schema_version:1,package_slug:"synthetic-overlay-test",
    answer_keys:Object.fromEntries(Object.entries(answers).map(([slug,answer_key])=>[slug,{answer_key,scoring_rules:{}}]))};
}

test("accepts structurally valid keys for all supported evaluator formats",()=>{
  assert.deepEqual(validateOverlay(packageData,overlay()),[]);
});

test("rejects missing and unknown question slugs",()=>{
  const candidate=overlay();
  delete candidate.answer_keys.mcq;
  candidate.answer_keys.unexpected={answer_key:{answer:"a"},scoring_rules:{}};
  const errors=validateOverlay(packageData,candidate).join("\n");
  assert.match(errors,/Missing private answer key: mcq/);
  assert.match(errors,/Unknown private answer-key slug: unexpected/);
});

test("rejects invalid option IDs, duplicate selections and incomplete mappings",()=>{
  const candidate=overlay();
  candidate.answer_keys.mcq.answer_key.answer="not-an-option";
  candidate.answer_keys.multi.answer_key.answer=["a","a"];
  candidate.answer_keys.matching.answer_key.answer={l1:"r1"};
  const errors=validateOverlay(packageData,candidate).join("\n");
  assert.match(errors,/mcq: answer must be one existing option ID/);
  assert.match(errors,/multi: answer must be a non-empty array/);
  assert.match(errors,/matching: answer must map every left-item ID/);
});

test("rejects incomplete ordering and invalid calculation tolerance",()=>{
  const candidate=overlay();
  candidate.answer_keys.ordering.answer_key.answer=["s1","s1","s3"];
  candidate.answer_keys.calculation.answer_key.answer={value:2,unit:"mg"};
  candidate.answer_keys.calculation.scoring_rules.absolute_tolerance=-1;
  const errors=validateOverlay(packageData,candidate).join("\n");
  assert.match(errors,/ordering: answer must contain every ordering item ID exactly once/);
  assert.match(errors,/calculation: answer must contain a finite numeric value and the exact content unit/);
  assert.match(errors,/absolute_tolerance must be a number/);
});

test("rejects mismatched package identity and empty answer keys",()=>{
  const candidate=overlay();
  candidate.package_slug="different-package";
  candidate.answer_keys.mcq.answer_key={};
  const errors=validateOverlay(packageData,candidate).join("\n");
  assert.match(errors,/must use schema_version 1, match the package_slug/);
});
