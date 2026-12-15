import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
const email = process.env.NURSEQUEST_ONBOARDING_EMAIL;
const password = process.env.NURSEQUEST_ONBOARDING_PASSWORD;
const learnerEmail = process.env.NURSEQUEST_LEARNER_EMAIL;
const learnerPassword = process.env.NURSEQUEST_LEARNER_PASSWORD;

test("new learner completes onboarding and can edit My Nursing Journey", async ({ page }) => {
  expect(email, "Disposable onboarding account email must be configured").toBeTruthy();
  expect(password, "Disposable onboarding account password must be configured").toBeTruthy();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL + "/login");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/onboarding(?:\?.*)?$/);
  await expect(page.getByRole("heading", { name: "Let's make your learning count." })).toBeVisible();

  await page.getByLabel("What should we call you?").fill("NurseQuest Onboarding Test");
  await page.getByLabel("Nursing Student").check();
  await page.getByLabel("Country").fill("Nigeria");
  await page.getByLabel("School or institution").fill("Disposable Test Nursing School");
  await page.getByLabel("Current study year").selectOption("300");
  await page.getByRole("checkbox", { name: "Patient assessment", exact: true }).check();
  await page.getByLabel("Pharmacology").check();
  await page.getByLabel("Improve clinical reasoning").check();
  await page.getByLabel("Prepare for nursing exams").check();
  await page.getByRole("button", { name: "Complete my profile" }).click();
  await expect(page).toHaveURL(/\/dashboard(?:\?.*)?$/);

  await page.goto(baseURL + "/profile");
  await expect(page.getByRole("heading", { name: "My Nursing Journey" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "NurseQuest Onboarding Test" })).toBeVisible();
  await expect(page.getByText("Nigeria", { exact: true })).toBeVisible();
  await expect(page.getByText("Disposable Test Nursing School", { exact: true })).toBeVisible();
  await expect(page.getByText("300 Level", { exact: true })).toBeVisible();
  await expect(page.getByText("Patient assessment", { exact: true })).toBeVisible();
  await expect(page.getByText("Improve clinical reasoning", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Edit profile" }).click();
  await expect(page.getByLabel("Display name")).toHaveValue("NurseQuest Onboarding Test");
  await page.getByLabel("Display name").fill("NurseQuest Profile Edited");
  await page.getByLabel("Country").fill("Ghana");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page).toHaveURL(/\/profile\?saved=1$/);
  await expect(page.getByRole("heading", { name: "NurseQuest Profile Edited" })).toBeVisible();
  await expect(page.getByText("Ghana", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: "View progress" }).click();
  await expect(page).toHaveURL(/\/progress$/);
  await expect(page.getByRole("heading", { name: "Your progress" })).toBeVisible();

  expect(consoleErrors, "mobile onboarding/profile console errors").toEqual([]);
  expect(pageErrors, "mobile onboarding/profile uncaught errors").toEqual([]);
});

test("profile layout remains usable on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(baseURL + "/signup");
  await expect(page.getByRole("heading", { name: "Every challenge makes you better." })).toBeVisible();
  await expect(page.getByLabel(/name/i)).toBeVisible();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  expect(learnerEmail, "Disposable learner email must be configured").toBeTruthy();
  expect(learnerPassword, "Disposable learner password must be configured").toBeTruthy();
  await page.goto(baseURL + "/login");
  await page.getByLabel("Email address").fill(learnerEmail);
  await page.getByLabel("Password").fill(learnerPassword);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard(?:\?.*)?$/);
  await page.goto(baseURL + "/profile");
  await expect(page.getByRole("heading", { name: "My Nursing Journey" })).toBeVisible();
  await page.getByRole("link", { name: "Edit profile" }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeVisible();
});
