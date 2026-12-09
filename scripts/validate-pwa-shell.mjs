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

let manifest;
let worker="";
let layout="";
let offline="";
let libraryPage="";
let storage="";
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
if(!worker.includes('url.pathname.startsWith("/api/")')||!worker.includes('url.pathname.startsWith("/auth/")')) errors.push("Service worker must explicitly exclude API and auth routes");
if(!worker.includes('caches.match(OFFLINE_URL)')) errors.push("Navigation fallback does not use the offline route");
if(!worker.includes('url.pathname.startsWith("/_next/static/")')) errors.push("Service worker static asset allowlist is missing");
if(worker.includes('url.pathname.startsWith("/dashboard")')||worker.includes('url.pathname.startsWith("/profile")')) errors.push("Authenticated account routes must not be explicitly cached");
if(!offline.includes("explicitly saved on this device")||!offline.includes("progress still require a connection")) errors.push("Offline page must distinguish saved lessons from online-only questions/progress");
if(!worker.includes("OFFLINE_LIBRARY_URL")||!worker.includes("cache.addAll([OFFLINE_URL, OFFLINE_LIBRARY_URL])")) errors.push("Service worker must precache the offline library application shell");
if(!libraryPage.includes("OfflineLessonLibrary")) errors.push("Offline library route must render the saved lesson library");
if(!storage.includes("published-lessons")||!storage.includes("indexedDB.open")) errors.push("Offline storage must use a dedicated local IndexedDB lesson store");
if(storage.includes("answer_key")||storage.includes("question_attempt")||storage.includes("progress")) errors.push("Offline lesson storage must not persist answers, attempts or progress");

if(errors.length) {
  for(const error of errors) console.error("✖ "+error);
  process.exitCode=1;
} else {
  console.log("PWA shell validation passed: manifest, icon files, registration, offline fallback and private-route exclusions verified.");
}
