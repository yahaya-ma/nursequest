import { test, expect } from "@playwright/test";

test.describe.configure({ mode: "serial" });

test("saves a published lesson and opens the offline library on a mobile viewport", async ({ page, context }) => {
  expect(email, "Disposable learner email must be configured").toBeTruthy();
  expect(password, "Disposable learner password must be configured").toBeTruthy();
  await page.setViewportSize({ width: 390, height: 844 });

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
  await expect(page.getByRole("button", { name: "Saved on this device" })).toBeVisible();

  await page.goto(baseURL + "/offline-library");
  await expect(page.getByRole("heading", { name: "Offline lesson library" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Synthetic learner lesson" })).toBeVisible();
  await expect(page.getByText(/Questions and answer keys are never stored/i)).toBeVisible();

  const manifest = await page.evaluate(async () => {
    const response = await fetch("/manifest.webmanifest");
    if (!response.ok) throw new Error("PWA manifest could not be loaded");
    return response.json();
  });
  expect(manifest.display).toBe("standalone");
  expect(manifest.icons.some((icon) => icon.sizes === "192x192")).toBe(true);
  expect(manifest.icons.some((icon) => icon.sizes === "512x512")).toBe(true);
  expect(manifest.icons.some((icon) => icon.purpose === "maskable")).toBe(true);

  const serviceWorkerReady = await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return false;
    const registration = await navigator.serviceWorker.ready;
    if (!registration.active) return false;
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => {
        navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true });
      });
    }
    return Boolean(navigator.serviceWorker.controller);
  });
  expect(serviceWorkerReady, "NurseQuest service worker should control the offline library").toBe(true);

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Offline lesson library" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Synthetic learner lesson" })).toBeVisible();
  await expect(page.getByText(/Synthetic offline synchronization question/)).toHaveCount(0);

  await page.goto(baseURL + "/offline");
  await expect(page.getByRole("heading", { name: "You are offline." })).toBeVisible();
});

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
  await expect(page.getByText(/^Your answer is waiting for a connection\./)).toBeVisible();

  let droppedCommittedResponse = false;
  await page.route("**/regions/**", async (route) => {
    const request = route.request();
    if (!droppedCommittedResponse && request.method() === "POST" && request.headers()["next-action"]) {
      const committedResponse = await route.fetch();
      expect(committedResponse.status()).toBe(200);
      expect(await committedResponse.text()).toBeTruthy();
      droppedCommittedResponse = true;
      await route.abort("failed");
      return;
    }
    await route.continue();
  });

  await context.setOffline(false);
  await expect.poll(() => droppedCommittedResponse).toBe(true);
  await expect(page.getByText(/could not be synchronized/i)).toBeVisible({ timeout: 30000 });
  await page.getByRole("button", { name: "Retry sync" }).click();
  await expect(page.getByText("Correct!")).toBeVisible({ timeout: 30000 });
  await expect(page.getByText("+10 XP awarded")).toBeVisible();
  await expect(page.getByText(/offline answer was checked by the server/i)).toBeVisible();
  await expect(page.getByText(/Your answers and rewards are synchronized/i)).toBeVisible();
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
