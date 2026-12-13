import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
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

async function approveCalculation(page, reviewerLabel) {
  await expect(page.getByText("e2e-two-reviewer-calculation · v1")).toBeVisible();
  await expect(page.locator(".review-content").getByText("Synthetic CI calculation: calculate the test volume.", { exact: true })).toBeVisible();
  await expect(page.getByText("Proposed answer (private — for reviewer verification)")).toBeVisible();
  await expect(page.getByText("Independent approvals required: 2")).toBeVisible();
  await page.getByLabel("Your professional designation").selectOption("RN");
  await page.getByLabel("Question assessment").selectOption("correct");
  await page.getByLabel("Overall decision").selectOption("approved");
  await page.getByLabel("Overall review note").fill(reviewerLabel + " independently reviewed the synthetic calculation fixture.");
  await page.getByRole("button", { name: "Submit my clinical review" }).click();
  await expect(page).toHaveURL(/\/staff\?success=/, { timeout: 20000 });
  await expect(page.getByRole("status")).toContainText("Clinical review decision recorded");
  // Staff panels may independently expose alerts; the success URL and status above
  // are the submission-specific assertions for this action.
}

test.describe.serial("independent clinical reviewer workflow", () => {
  test("first reviewer sees the complete packet and records approval without releasing it", async ({ page }) => {
    await signIn(page, reviewers[0]);
    await approveCalculation(page, "Reviewer one");
    await expect(page.getByText("e2e-two-reviewer-calculation · v1")).toHaveCount(0);
  });

  test("second distinct reviewer independently approves and completes the two-review gate", async ({ page }) => {
    await signIn(page, reviewers[1]);
    await approveCalculation(page, "Reviewer two");
    await expect(page.getByText("e2e-two-reviewer-calculation · v1")).toHaveCount(0);
  });
});
