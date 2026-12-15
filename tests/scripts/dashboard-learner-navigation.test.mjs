import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const dashboard = await readFile(new URL("../../app/dashboard/page.tsx", import.meta.url), "utf8");
const learnerNav = await readFile(new URL("../../components/learner-nav.tsx", import.meta.url), "utf8");
const learnerNavMenu = await readFile(new URL("../../components/learner-nav-menu.tsx", import.meta.url), "utf8");

test("dashboard uses the shared learner navigation", () => {
  assert.match(dashboard, /<LearnerNav active="dashboard" \/>/);
});

test("revision practice remains available to every learner", () => {
  assert.match(learnerNavMenu, /\{ href: "\/review", label: "Revision practice"/);
  assert.match(learnerNav, /supabase\.rpc\("has_role", \{ required_role \}\)/);
  assert.doesNotMatch(learnerNavMenu, /isStaff[^\n]*href="\/review"/);
});

test("staff workbench navigation is rendered only for authorized staff", () => {
  const gate = learnerNavMenu.indexOf("{isStaff ? (");
  const staffLink = learnerNavMenu.indexOf('<Link href="/staff"');
  const gateEnd = learnerNavMenu.indexOf(") : null;", gate);
  assert.ok(gate >= 0 && staffLink > gate && gateEnd > staffLink, "staff link must be inside the isStaff conditional");
});
