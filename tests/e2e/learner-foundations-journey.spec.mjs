import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
const learner = {
  email: "learner@nursequest.test",
  password: process.env.NURSEQUEST_LEARNER_PASSWORD
};

async function completeJourney(page, viewportLabel) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    failedRequests.push({ url: request.url(), error: request.failure()?.errorText });
  });

  await page.goto(baseURL + "/login");
  await expect(page.getByRole("heading", { name: "Continue your journey." })).toBeVisible();
  await page.getByLabel("Email address").fill(learner.email);
  await page.getByLabel("Password").fill(learner.password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard(?:\?.*)?$/);

  await expect(page.getByRole("heading", { name: "Welcome back, NurseQuest E2E Learner." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "E2E Learner Test Quest" })).toBeVisible();
  await expect(page.getByRole("link", { name: /^(Start learning|Continue learning)$/ })).toHaveAttribute(
    "href", "/regions/vital-signs-patient-assessment/levels/e2e-learner-level/quests/e2e-learner-quest"
  );
  await expect(page.getByRole("link", { name: "Revision practice" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Nori learning companion" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Listen to Nori" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sound off" })).toHaveCount(0);
  await expect(page.getByText("Your learning companion")).toBeVisible();
  await expect(page.getByRole("link", { name: "Content workbench" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Review queue" })).toHaveCount(0);

  await page.getByRole("link", { name: /Vital Signs and Patient Assessment/ }).click();
  await expect(page).toHaveURL(/\/regions\/vital-signs-patient-assessment$/);
  await expect(page.getByRole("heading", { name: "Vital Signs and Patient Assessment" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "E2E Learner Test Level" })).toBeVisible();

  await page.getByRole("link", { name: /View level/ }).click();
  await expect(page).toHaveURL(/\/regions\/vital-signs-patient-assessment\/levels\/e2e-learner-level$/);
  await expect(page.getByRole("heading", { name: "E2E Learner Test Level" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "E2E Learner Test Quest" })).toBeVisible();

  const questLink = page.getByRole("link", { name: /^(Start quest|Continue quest)$/ });
  await expect(questLink).toHaveAttribute(
    "href", "/regions/vital-signs-patient-assessment/levels/e2e-learner-level/quests/e2e-learner-quest"
  );
  await questLink.click();
  await expect(page).toHaveURL(/\/regions\/vital-signs-patient-assessment\/levels\/e2e-learner-level\/quests\/e2e-learner-quest$/);
  await expect(page.getByRole("heading", { name: "E2E Learner Test Quest" })).toBeVisible();
  await expect(page.getByText("Synthetic learner lesson")).toBeVisible();

  expect(consoleErrors, viewportLabel + " console errors").toEqual([]);
  expect(pageErrors, viewportLabel + " uncaught page errors").toEqual([]);
  expect(failedRequests, viewportLabel + " failed network requests").toEqual([]);
}

test("learner completes the Foundations journey on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await completeJourney(page, "desktop");
});

test("learner completes the Foundations journey on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await completeJourney(page, "mobile");
});
