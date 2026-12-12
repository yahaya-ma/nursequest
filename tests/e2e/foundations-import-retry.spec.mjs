import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
const email = process.env.NURSEQUEST_E2E_EMAIL;
const password = process.env.NURSEQUEST_E2E_PASSWORD;

const packagePayload = {
  status: "draft",
  publish_status: "not_published",
  world_slug: "foundations-realm",
  region_slug: "infection-prevention-control",
  level_slug: "hand-hygiene-and-ppe",
  references: [{
    key: "E2E_RECEIPT_RETRY_REFERENCE",
    title: "NurseQuest disposable import test reference",
    issuing_organization: "NurseQuest CI",
    jurisdiction: "Test only",
    source_url: "https://example.org/nursequest-e2e-receipt-retry",
    publication_date: "2025",
    accessed_on: "2026-12-12",
    supports: ["Automated import idempotency test only"]
  }],
  lesson: {
    slug: "e2e-lost-response-lesson",
    item_type: "lesson",
    rationale: "Synthetic test content used only to verify idempotent import recovery.",
    reference_keys: ["E2E_RECEIPT_RETRY_REFERENCE"],
    content_json: {
      schema_version: 1,
      title: "Synthetic receipt retry lesson",
      body: "This synthetic text exists only in the disposable CI database. It is not clinical teaching content."
    }
  },
  questions: []
};

test("recovers a committed lesson import after its browser response is dropped", async ({ page }) => {
  expect(email, "E2E editor email must be configured").toBeTruthy();
  expect(password, "E2E editor password must be configured").toBeTruthy();

  await page.goto(baseURL + "/login");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  // New accounts are intentionally routed through the real onboarding flow.
  await expect(page).toHaveURL(/\/(onboarding|dashboard|staff)(?:\/|$)/);
  if (new URL(page.url()).pathname === "/onboarding") {
    await page.getByLabel("What should we call you?").fill("NurseQuest CI Editor");
    await page.getByLabel("Nursing Student").check();
    await page.getByRole("button", { name: "Continue to NurseQuest" }).click();
  }
  await expect(page).toHaveURL(/\/(dashboard|staff)(?:\/|$)/);
  await page.goto(baseURL + "/staff");
  await expect(page.getByRole("heading", { name: "Clinical content workbench" })).toBeVisible();

  let droppedCommittedResponse = false;
  await page.route("**/staff*", async (route) => {
    const request = route.request();
    if (!droppedCommittedResponse && request.method() === "POST" &&
        request.headers()["next-action"]) {
      // Fetch performs the real server action to completion (including its DB
      // transaction), then intentionally withhold that response from the browser.
      const committedResponse = await route.fetch();
      expect(committedResponse.status()).toBeLessThan(500);
      droppedCommittedResponse = true;
      await route.abort("failed");
      return;
    }
    await route.continue();
  });

  const importButton = page.getByRole("button", { name: "Map and import lesson package" });
  const packageField = page.getByPlaceholder("Paste one complete content/drafts/foundations-realm level package JSON file.");
  await packageField.fill(JSON.stringify(packagePayload));
  await importButton.click();
  await expect.poll(() => droppedCommittedResponse).toBe(true);

  // Reload to recover a clean form after the deliberately lost action response.
  await page.goto(baseURL + "/staff");
  await expect(page.getByRole("heading", { name: "Clinical content workbench" })).toBeVisible();
  await page.getByPlaceholder("Paste one complete content/drafts/foundations-realm level package JSON file.").fill(JSON.stringify(packagePayload));
  await page.getByRole("button", { name: "Map and import lesson package" }).click();

  await expect(page.getByRole("status")).toContainText(
    "Recovered the original successful lesson import receipt",
    { timeout: 20000 }
  );
});
