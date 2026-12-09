export type OfflineLesson = {
  id: string;
  slug: string;
  title: string;
  body?: string;
  sections?: { heading?: string; body?: string }[];
  savedAt: number;
};

const DATABASE = "nursequest-offline";
const STORE = "published-lessons";
const VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") return Promise.reject(new Error("Offline storage is unavailable in this browser."));
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open(DATABASE,VERSION);
    request.onupgradeneeded=()=>{
      const database=request.result;
      if(!database.objectStoreNames.contains(STORE)) database.createObjectStore(STORE,{keyPath:"id"});
    };
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error??new Error("Could not open offline storage."));
  });
}

export async function saveOfflineLesson(lesson:Omit<OfflineLesson,"savedAt">):Promise<void> {
  const database=await openDatabase();
  await new Promise<void>((resolve,reject)=>{
    const transaction=database.transaction(STORE,"readwrite");
    transaction.objectStore(STORE).put({...lesson,savedAt:Date.now()});
    transaction.oncomplete=()=>resolve();
    transaction.onerror=()=>reject(transaction.error??new Error("Could not save this lesson."));
    transaction.onabort=()=>reject(transaction.error??new Error("Offline save was cancelled."));
  });
  database.close();
}

export async function listOfflineLessons():Promise<OfflineLesson[]> {
  const database=await openDatabase();
  const lessons=await new Promise<OfflineLesson[]>((resolve,reject)=>{
    const request=database.transaction(STORE,"readonly").objectStore(STORE).getAll();
    request.onsuccess=()=>resolve((request.result as OfflineLesson[]).sort((a,b)=>b.savedAt-a.savedAt));
    request.onerror=()=>reject(request.error??new Error("Could not load saved lessons."));
  });
  database.close();
  return lessons;
}

export async function removeOfflineLesson(id:string):Promise<void> {
  const database=await openDatabase();
  await new Promise<void>((resolve,reject)=>{
    const transaction=database.transaction(STORE,"readwrite");
    transaction.objectStore(STORE).delete(id);
    transaction.oncomplete=()=>resolve();
    transaction.onerror=()=>reject(transaction.error??new Error("Could not remove the saved lesson."));
    transaction.onabort=()=>reject(transaction.error??new Error("Removal was cancelled."));
  });
  database.close();
}
