import test from "node:test";
import assert from "node:assert/strict";
import { preflightPackageReferences } from "../../lib/foundations-import-preflight.mjs";
import { readFile } from "node:fs/promises";

const validRef = (key="NMCN_CODE") => ({
  key, title:"Code of Professional Conduct", issuing_organization:"Nursing and Midwifery Council of Nigeria",
  jurisdiction:"Nigeria", source_url:"https://example.gov.ng/code", publication_date:"2024",
  accessed_on:"2026-12-12", supports:["professional conduct"]
});

test("validates reference definitions locally, including HTTPS and required metadata", () => {
  assert.deepEqual(preflightPackageReferences([validRef()],[{label:"Lesson",keys:["NMCN_CODE"]}]),[]);
  const invalid = validRef();
  invalid.source_url = "http://example.gov.ng/code";
  invalid.title = " ";
  invalid.accessed_on = "2026-02-30";
  const errors = preflightPackageReferences([invalid],[{label:"Lesson",keys:["NMCN_CODE"]}]);
  assert.ok(errors.some(error=>error.includes("title")));
  assert.ok(errors.some(error=>error.includes("HTTPS")));
  assert.ok(errors.some(error=>error.includes("accessed_on")));
});

test("rejects duplicate reference definitions and duplicate keys within a content item", () => {
  const errors = preflightPackageReferences([validRef(),validRef()],[{label:"Question q1",keys:["NMCN_CODE","NMCN_CODE"]}]);
  assert.ok(errors.some(error=>error.includes("Duplicate clinical reference key")));
  assert.ok(errors.some(error=>error.includes("duplicate reference keys")));
});

test("checks lesson, each question, case brief and each case decision point against local definitions", () => {
  const refs=[validRef("LESSON_REF"),validRef("Q_REF"),validRef("CASE_REF"),validRef("DECISION_REF")];
  const groups=[
    {label:"Lesson",keys:["LESSON_REF"]},
    {label:"Question q1",keys:["Q_REF","MISSING_QUESTION_REF"]},
    {label:"Case brief",keys:["CASE_REF"]},
    {label:"Decision point d1",keys:["MISSING_DECISION_REF"]},
  ];
  const errors=preflightPackageReferences(refs,groups);
  assert.ok(errors.some(error=>error.includes("MISSING_QUESTION_REF")));
  assert.ok(errors.some(error=>error.includes("MISSING_DECISION_REF")));
});

test("preflight is wired before the first database RPC in all lesson, assessment and case actions", async () => {
  const actions=await readFile(new URL("../../app/staff/actions.ts",import.meta.url),"utf8");
  const section=(name,next)=> {
    const start=actions.indexOf("export async function "+name);
    assert.notEqual(start,-1,name+" exists");
    const end=next?actions.indexOf("export async function "+next,start+1):actions.length;
    return actions.slice(start,end===-1?actions.length:end);
  };
  const lesson=section("importFoundationsLessonPackageAction","ensureFoundationsQuestMapAction");
  const assessment=section("importFoundationsAssessmentPackageAction","importFoundationsClinicalCasePackageAction");
  const clinicalCase=section("importFoundationsClinicalCasePackageAction","");
  for(const source of [lesson,assessment,clinicalCase]) {
    const preflight=source.indexOf("preflightPackageReferences");
    const firstRpc=source.search(/\\.rpc\\(/);
    assert.ok(preflight>=0,"preflight is present");
    assert.ok(firstRpc<0||preflight<firstRpc,"preflight must precede RPC calls");
  }
  assert.match(assessment,/label:"Lesson"/);
  assert.match(assessment,/label:"Question "/);
  assert.match(clinicalCase,/label:"Case brief"/);
  assert.match(clinicalCase,/label:"Decision point "/);
});
