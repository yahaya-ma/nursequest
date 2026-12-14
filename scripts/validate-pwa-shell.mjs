import { readFile } from "node:fs/promises";
import { access } from "node:fs/promises";
import { join } from "node:path";

const root=process.cwd();
const errors=[];
const manifestPath=join(root,"public","manifest.webmanifest");
const workerPath=join(root,"public","sw.js");
const layoutPath=join(root,"app","layout.tsx");
const offlinePath=join(root,"app","offline","page.tsx");
const libraryPath=join(root,"app","offline-library","page.tsx");
const storagePath=join(root,"lib","offline-lessons.ts");
const attemptsPath=join(root,"lib","offline-attempts.ts");
const syncPath=join(root,"components","offline-attempt-sync.tsx");
const playerPath=join(root,"app","quests","quest-player.tsx");

let manifest;
let worker="";
let layout="";
let offline="";
let libraryPage="";
let storage="";
let attempts="";
let sync="";
let player="";
try { manifest=JSON.parse(await readFile(manifestPath,"utf8")); }
catch { errors.push("PWA manifest is missing or invalid JSON"); }
try { worker=await readFile(workerPath,"utf8"); }
catch { errors.push("Service worker is missing"); }
try { layout=await readFile(layoutPath,"utf8"); }
catch { errors.push("Root layout is missing"); }
try { offline=await readFile(offlinePath,"utf8"); }
catch { errors.push("Offline fallback route is missing"); }
try { libraryPage=await readFile(libraryPath,"utf8"); }
catch { errors.push("Offline lesson library route is missing"); }
try { storage=await readFile(storagePath,"utf8"); }
catch { errors.push("Local offline lesson storage module is missing"); }
try { attempts=await readFile(attemptsPath,"utf8"); }
catch { errors.push("Local offline answer queue module is missing"); }
try { sync=await readFile(syncPath,"utf8"); }
catch { errors.push("Offline answer synchronization component is missing"); }
try { player=await readFile(playerPath,"utf8"); }
catch { errors.push("Quest player is missing"); }

if(manifest) {
  if(manifest.name!=="NurseQuest — The Nursing Skills Academy") errors.push("Manifest name is incorrect");
  if(manifest.start_url!=="/"||manifest.scope!=="/") errors.push("Manifest start URL and scope must be root-relative");
  if(manifest.display!=="standalone") errors.push("Manifest must use standalone display mode");
  if(!Array.isArray(manifest.icons)||manifest.icons.length<2) errors.push("Manifest requires multiple app icons");
  for(const icon of manifest.icons??[]) {
    if(typeof icon.src!=="string"||!icon.src.startsWith("/")) errors.push("Manifest icon path must be same-origin and root-relative");
    else {
      try { await access(join(root,"public",icon.src.slice(1))); }
      catch { errors.push("Manifest icon file does not exist: "+icon.src); }
    }
  }
}
if(!layout.includes('manifest: "/manifest.webmanifest"')) errors.push("Next metadata does not reference the PWA manifest");
if(!layout.includes("<PwaRegister />")) errors.push("Root layout does not register the service worker component");
if(!layout.includes("<OfflineAttemptSync />")) errors.push("Root layout does not mount authenticated offline answer synchronization");
if(!worker.includes('url.pathname.startsWith("/api/")')||!worker.includes('url.pathname.startsWith("/auth/")')) errors.push("Service worker must explicitly exclude API and auth routes");
if(!worker.includes('caches.match(OFFLINE_URL)')) errors.push("Navigation fallback does not use the offline route");
if(!worker.includes('url.pathname.startsWith("/_next/static/")')) errors.push("Service worker static asset allowlist is missing");
if(worker.includes('url.pathname.startsWith("/dashboard")')||worker.includes('url.pathname.startsWith("/profile")')) errors.push("Authenticated account routes must not be explicitly cached");
if(!offline.includes("explicitly saved on this device")||!offline.includes("checked by the server after you reconnect")||!offline.includes("server validation")) errors.push("Offline page must explain local answer queuing and server-only validation/rewards");
if(!worker.includes("OFFLINE_LIBRARY_URL")||!worker.includes("cache.addAll([OFFLINE_URL, OFFLINE_LIBRARY_URL])")) errors.push("Service worker must precache the offline library application shell");
if(!libraryPage.includes("OfflineLessonLibrary")) errors.push("Offline library route must render the saved lesson library");
if(!storage.includes("published-lessons")||!storage.includes("indexedDB.open")) errors.push("Offline storage must use a dedicated local IndexedDB lesson store");
if(storage.includes("answer_key")||storage.includes("question_attempt")||storage.includes("progress")) errors.push("Offline lesson storage must not persist answers, attempts or progress");
if(!attempts.includes("pending-attempts")||!attempts.includes("clientSubmissionId")||!attempts.includes("userId")||!attempts.includes("sessionId")||!attempts.includes("contentVersionId")||!attempts.includes("indexedDB.open")) errors.push("Offline answer queue must persist idempotent, user/session-bound attempts in IndexedDB");
if(!attempts.includes("containsSensitiveField")||!attempts.includes('"answer_key"')||!attempts.includes('"scoring_rules"')) errors.push("Offline answer queue must reject private answer keys and scoring rules before persistence");
if(!sync.includes("listPendingOfflineAttempts")||!sync.includes("submitQuestion")||!sync.includes("window.addEventListener(\"online\"")||!sync.includes("removePendingOfflineAttempt")) errors.push("Offline answer synchronization must retry through the authenticated server action on reconnect");
if(!player.includes("queueOfflineAttempt")||!player.includes("navigator.onLine")||!player.includes("nursequest:offline-attempt-synced")||!player.includes("Saved on this device")) errors.push("Quest player must queue offline responses and accept server-validated sync events");

if(errors.length) {
  for(const error of errors) console.error("✖ "+error);
  process.exitCode=1;
} else {
  console.log("PWA validation passed: manifest, offline shell, private-route exclusions, user-bound offline answer queue and server-validated synchronization verified.");
}
