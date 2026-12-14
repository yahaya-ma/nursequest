import { test, expect } from "@playwright/test";

const baseURL = "http://127.0.0.1:3000";
const email = process.env.NURSEQUEST_LEARNER_EMAIL;
const password = process.env.NURSEQUEST_LEARNER_PASSWORD;

test("queues a response offline and awards XP only after server validation on reconnect", async ({ page, context }) => {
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
  await expect(page.getByText("Synthetic offline synchronization question: select Option A.")).toBeVisible();

  await context.setOffline(true);
  await page.getByRole("radio", { name: "Option A" }).check();
  await page.getByRole("button", { name: "Check answer" }).click();

  await expect(page.getByText("Saved on this device")).toBeVisible();
  await expect(page.getByText(/XP awarded/)).toHaveCount(0);
  await expect(page.getByText(/waiting for a connection/i)).toBeVisible();

  await context.setOffline(false);
  await expect(page.getByText("Correct!")).toBeVisible({ timeout: 30000 });
  await expect(page.getByText("+10 XP awarded")).toBeVisible();
  await expect(page.getByText(/offline answer was checked by the server/i)).toBeVisible();
  await expect(page.getByText(/Your progress and rewards are synchronized/i)).toBeVisible();
  await expect(page.getByText(/Quest completed/i)).toBeVisible({ timeout: 30000 });

  const pendingAttempts = await page.evaluate(async () => {
    const database = await new Promise((resolve, reject) => {
      const request = indexedDB.open("nursequest-offline-attempts", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return await new Promise((resolve, reject) => {
      const request = database.transaction("pending-attempts", "readonly")
        .objectStore("pending-attempts").getAll();
      request.onsuccess = () => { database.close(); resolve(request.result.length); };
      request.onerror = () => { database.close(); reject(request.error); };
    });
  });
  expect(pendingAttempts).toBe(0);
});
