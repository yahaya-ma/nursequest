import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const dashboard = await readFile(new URL("../../app/dashboard/page.tsx", import.meta.url), "utf8");

test("spaced-repetition review remains available to every learner", () => {
  assert.match(dashboard, /<Link href="\/review">Review questions<\/Link>/);
  assert.doesNotMatch(dashboard, /isStaff\s*\?[^\n]*href="\/review"/);
});

test("staff content workbench navigation remains staff-only", () => {
  assert.match(dashboard, /\{isStaff\s*\?\s*<Link href="\/staff">Content workbench<\/Link>\s*:\s*null\}/);
});
