import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
const editor = { email: "editor@nursequest.test", password: process.env.NURSEQUEST_E2E_PASSWORD };
const reviewers = [
  { email: "reviewer-one@nursequest.test", password: process.env.NURSEQUEST_REVIEWER_ONE_PASSWORD },
  { email: "reviewer-two@nursequest.test", password: process.env.NURSEQUEST_REVIEWER_TWO_PASSWORD }
];

async function signIn(page, reviewer) {
  expect(reviewer.password, "Disposable reviewer password must be configured").toBeTruthy();
  await page.goto(baseURL + "/login");
  await page.getByLabel("Email address").fill(reviewer.email);
  await page.getByLabel("Password").fill(reviewer.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/(onboarding|dashboard|staff)(?:\/|$)/);
  if (new URL(page.url()).pathname === "/onboarding") {
    await page.locator("#displayName").fill("NurseQuest CI Reviewer");
    await page.locator('input[name="pathway"][value="nursing_student"]').check();
    await page.getByRole("button", { name: "Continue to NurseQuest" }).click();
  }
  await expect(page).toHaveURL(/\/(dashboard|staff)(?:\/|$)/);
  await page.goto(baseURL + "/staff");
  await expect(page.getByRole("heading", { name: "Clinical content workbench" })).toBeVisible();
}

async function submitWholeLevel(page, reviewerLabel, checkAtomicGuard = false) {
  const group = page.locator(".level-review-group");
  await expect(group).toHaveCount(1);
  await expect(group.getByText("e2e-two-reviewer-calculation · v1")).toBeVisible();
  await expect(group.getByText("e2e-two-reviewer-mcq · v1")).toBeVisible();
  await expect(group.locator('select[name^="assessment_"]')).toHaveCount(2);
  await expect(group.getByRole("button", { name: "Submit review for this entire level (2 items)" })).toHaveCount(1);

  await group.getByLabel("Your professional designation").selectOption("RN");
  await group.locator('select[name^="assessment_"]').nth(0).selectOption("correct");
  await group.locator('select[name^="assessment_"]').nth(1).selectOption("correct");
  const firstItem = group.locator(".level-review-item").first();
  await firstItem.getByText("Add a comment, correction or evidence (optional unless requesting changes)").click();
  await firstItem.getByLabel("Comment / issue").fill(reviewerLabel + " item-level reviewer comment.");
  await firstItem.getByLabel("Evidence / source / policy").fill("Synthetic CI fixture evidence; not clinical guidance.");
  await group.locator('textarea[name^="calculation_"]').fill("Synthetic independent working: 1 + 1 = 2 mL.");
  if (checkAtomicGuard) {
    await group.locator('input[name="versionId"]').nth(1).evaluate((node) => node.remove());
    await group.getByRole("button", { name: "Submit review for this entire level (2 items)" }).click();
    await expect(page).toHaveURL(/\/staff\?error=/, { timeout: 20000 });
    await expect(page.locator('p.form-error[role="alert"]')).toContainText("level review is incomplete or has changed");
    await page.goto(baseURL + "/staff");
    await expect(page.locator(".level-review-group").locator('input[name="versionId"]')).toHaveCount(2);
    await group.getByLabel("Your professional designation").selectOption("RN");
    await group.locator('select[name^="assessment_"]').nth(0).selectOption("correct");
    await group.locator('select[name^="assessment_"]').nth(1).selectOption("correct");
    await firstItem.getByText("Add a comment, correction or evidence (optional unless requesting changes)").click();
    await firstItem.getByLabel("Comment / issue").fill(reviewerLabel + " item-level reviewer comment.");
    await firstItem.getByLabel("Evidence / source / policy").fill("Synthetic CI fixture evidence; not clinical guidance.");
    await group.locator('textarea[name^="calculation_"]').fill("Synthetic independent working: 1 + 1 = 2 mL.");
  }
  await group.getByLabel("Overall level comment (optional)").fill(
    reviewerLabel + " independently reviewed both synthetic items in this level."
  );
  await group.getByRole("button", { name: "Submit review for this entire level (2 items)" }).click();

  await expect(page).toHaveURL(/\/staff\?success=/, { timeout: 20000 });
  await expect(page.getByRole("status")).toContainText("independent review for this level was recorded");
  await expect(page.getByText("e2e-two-reviewer-calculation · v1")).toHaveCount(0);
  await expect(page.getByText("e2e-two-reviewer-mcq · v1")).toHaveCount(0);
}

test.describe.serial("level-wide independent clinical reviewer workflow", () => {
  test("first reviewer submits all items in one level action without releasing them", async ({ page }) => {
    await signIn(page, reviewers[0]);
    await submitWholeLevel(page, "Reviewer one", true);
  });

  test("second distinct reviewer submits the same level and completes both independent review gates", async ({ page }) => {
    await signIn(page, reviewers[1]);
    await submitWholeLevel(page, "Reviewer two");
  });

  test("content author sees each reviewer comment, evidence and calculation working", async ({ page }) => {
    await signIn(page, editor);
    const feedback = page.locator("#reviewer-feedback");
    await expect(feedback.getByRole("heading", { name: "Comments from clinical reviewers" })).toBeVisible();

    // The feedback card renders labels (e.g. "Comment:") in <strong> nodes,
    // so assert against each complete item card rather than an exact text node.
    const reviewerOneCalculation = feedback.locator(".staff-review-card")
      .filter({ hasText: "e2e-two-reviewer-calculation · v1" })
      .filter({ hasText: "Reviewer one item-level reviewer comment." });
    await expect(reviewerOneCalculation).toHaveCount(1);
    await expect(reviewerOneCalculation).toContainText("Synthetic CI fixture evidence; not clinical guidance.");
    await expect(reviewerOneCalculation).toContainText("Synthetic independent working: 1 + 1 = 2 mL.");
    await expect(reviewerOneCalculation).toContainText("Reviewer one independently reviewed both synthetic items in this level.");

    const reviewerOneMcq = feedback.locator(".staff-review-card")
      .filter({ hasText: "e2e-two-reviewer-mcq · v1" })
      .filter({ hasText: "Reviewer one independently reviewed both synthetic items in this level." });
    await expect(reviewerOneMcq).toHaveCount(1);

    const reviewerTwoCalculation = feedback.locator(".staff-review-card")
      .filter({ hasText: "e2e-two-reviewer-calculation · v1" })
      .filter({ hasText: "Reviewer two item-level reviewer comment." });
    await expect(reviewerTwoCalculation).toHaveCount(1);
    await expect(reviewerTwoCalculation).toContainText("Synthetic CI fixture evidence; not clinical guidance.");
    await expect(reviewerTwoCalculation).toContainText("Synthetic independent working: 1 + 1 = 2 mL.");
    await expect(reviewerTwoCalculation).toContainText("Reviewer two independently reviewed both synthetic items in this level.");

    const reviewerTwoMcq = feedback.locator(".staff-review-card")
      .filter({ hasText: "e2e-two-reviewer-mcq · v1" })
      .filter({ hasText: "Reviewer two independently reviewed both synthetic items in this level." });
    await expect(reviewerTwoMcq).toHaveCount(1);
  });
});
