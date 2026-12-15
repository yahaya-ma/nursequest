import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const dashboard = await readFile(new URL("../../app/dashboard/page.tsx", import.meta.url), "utf8");
const learnerNav = await readFile(new URL("../../components/learner-nav.tsx", import.meta.url), "utf8");

test("dashboard uses the shared learner navigation", () => {
  assert.match(dashboard, /<LearnerNav active="dashboard" \/>/);
});

test("spaced-repetition review remains available to every learner", () => {
  assert.match(learnerNav, /<Link href="\/review">Review questions<\/Link>/);
  assert.doesNotMatch(learnerNav, /isStaff\s*\?[^\n]*href="\/review"/);
});

test("staff content workbench navigation remains staff-only", () => {
  assert.match(learnerNav, /\{isStaff\s*\?\s*<Link href="\/staff">Content workbench<\/Link>\s*:\s*null\}/);
});
