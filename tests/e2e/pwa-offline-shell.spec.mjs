import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
const email = process.env.NURSEQUEST_LEARNER_EMAIL;
const password = process.env.NURSEQUEST_LEARNER_PASSWORD;

test("installs the offline shell and opens a saved lesson without network access", async ({ page, context }) => {
  expect(email, "Disposable learner email must be configured").toBeTruthy();
  expect(password, "Disposable learner password must be configured").toBeTruthy();

  await page.goto(baseURL + "/login");
  await page.getByLabel("Email address").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard(?:\/|$)/);

  await page.goto(
    baseURL + "/regions/vital-signs-patient-assessment/levels/e2e-learner-level/quests/e2e-learner-quest"
  );
  await expect(page.getByText("Synthetic learner lesson")).toBeVisible();
  await page.getByRole("button", { name: "Save lesson for offline" }).click();
  await expect(page.getByRole("button", { name: "Saved on this device" })).toBeDisabled();

  await page.goto(baseURL + "/offline-library");
  await expect(page.getByRole("heading", { name: "Offline lesson library" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Synthetic learner lesson" })).toBeVisible();

  const serviceWorkerReady = await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return false;
    const registration = await navigator.serviceWorker.ready;
    if (!registration.active) return false;
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => {
        navigator.serviceWorker.addEventListener("controllerchange", () => resolve(), { once: true });
      });
    }
    return Boolean(navigator.serviceWorker.controller);
  });
  expect(serviceWorkerReady).toBe(true);

  await context.setOffline(true);
  await page.goto(baseURL + "/offline-library");
  await expect(page.getByRole("heading", { name: "Offline lesson library" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Synthetic learner lesson" })).toBeVisible();

  await page.goto(baseURL + "/dashboard?offline-test=uncached");
  await expect(page.getByText(/NurseQuest could not reach the network/i)).toBeVisible();
  await expect(page.getByText(/installation shell is available/i)).toBeVisible();

  await context.setOffline(false);
});
