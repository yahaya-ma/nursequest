import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read=(path)=>readFileSync(new URL(path,import.meta.url),"utf8");
const onboarding=read("../../app/onboarding/page.tsx");
const onboardingActions=read("../../app/onboarding/actions.ts");
const profile=read("../../app/profile/page.tsx");
const profileActions=read("../../app/profile/actions.ts");
const migration=read("../../supabase/migrations/20261215130000_extend_learner_profiles.sql");
const signup=read("../../app/signup/page.tsx");

test("signup stays short and routes learners into onboarding",()=>{
 assert.match(signup,/Your name/);
 assert.match(signup,/Email address/);
 assert.match(signup,/Password/);
 assert.doesNotMatch(signup,/institution|studyYear|interests|yearsExperience/);
});

test("onboarding offers optional identity, interests and goals",()=>{
 for(const field of ["country","institution","studyYear","yearsExperience","interests","goals"]) assert.match(onboarding,new RegExp(field));
 assert.match(onboarding,/Optional details can be skipped/);
 assert.match(onboardingActions,/getUser\(\)/);
 assert.match(onboardingActions,/validList/);
});

test("profile can edit learner-owned details and links to real progress",()=>{
 for(const field of ["country","institution","study_year","years_experience","learning_interests","learning_goals"]) assert.match(profile,new RegExp(field));
 assert.match(profile,/href="\/progress"/);
 assert.match(profileActions,/getUser\(\)/);
 assert.match(profileActions,/\.eq\("id", user\.id\)/);
});

test("database extension preserves optionality and restricts allowed values",()=>{
 for(const field of ["country","institution","study_year","years_experience","learning_interests","learning_goals"]) assert.match(migration,new RegExp("add column if not exists "+field));
 assert.match(migration,/learning_interests <@ array/);
 assert.match(migration,/learning_goals <@ array/);
 assert.doesNotMatch(migration,/drop column|delete from|truncate/i);
});

test("profile avoids collecting unnecessary sensitive identifiers",()=>{
 assert.doesNotMatch(onboarding,/name="(?:registrationNumber|dateOfBirth|homeAddress|phoneNumber)"/i);
});
