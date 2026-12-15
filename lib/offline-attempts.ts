export type OfflineAnswer = string | number | boolean | null | OfflineAnswer[] | { [key: string]: OfflineAnswer };

export type PendingOfflineAttempt = {
  clientSubmissionId: string;
  userId: string;
  sessionId: string;
  contentVersionId: string;
  answer: OfflineAnswer;
  createdAt: number;
  lastError?: string;
};

const DATABASE = "nursequest-offline-attempts";
const STORE = "pending-attempts";
const VERSION = 1;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(new Error("Offline answer storage is unavailable in this browser."));
  }
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE)) {
        database.createObjectStore(STORE, { keyPath: "clientSubmissionId" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not open offline answer storage."));
    request.onblocked = () => reject(new Error("Offline answer storage is busy in another tab. Close other NurseQuest tabs and retry."));
  });
}

type OfflineAttemptInput = Omit<PendingOfflineAttempt, "createdAt" | "lastError" | "answer"> & { answer: unknown };

function containsSensitiveField(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(containsSensitiveField);
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).some(([key, nested]) =>
      ["answer_key", "scoring_rules", "correct_answer", "rationale", "feedback_json"].includes(key.toLowerCase()) ||
      containsSensitiveField(nested),
    );
  }
  return false;
}

function validateAttempt(input: OfflineAttemptInput): OfflineAnswer {
  if (containsSensitiveField(input.answer)) {
    throw new Error("Private answer keys, scoring rules and feedback cannot be queued offline.");
  }
  if (!UUID_PATTERN.test(input.clientSubmissionId) ||
      !UUID_PATTERN.test(input.userId) ||
      !UUID_PATTERN.test(input.sessionId) ||
      !UUID_PATTERN.test(input.contentVersionId)) {
    throw new Error("This offline answer could not be identified safely. Reopen the quest while online.");
  }
  let serialized: string | undefined;
  try {
    serialized = JSON.stringify(input.answer);
  } catch {
    throw new Error("This answer cannot be stored for later verification.");
  }
  if (typeof serialized !== "string" || serialized.length > 4000 || input.answer === null || input.answer === undefined) {
    throw new Error("Enter a valid answer before saving it for synchronization.");
  }
  return JSON.parse(serialized) as OfflineAnswer;
}

export async function queueOfflineAttempt(
  input: OfflineAttemptInput,
): Promise<void> {
  const answer = validateAttempt(input);
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE, "readwrite");
      transaction.objectStore(STORE).put({ ...input, answer, createdAt: Date.now() });
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not save this answer on this device."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Offline answer saving was cancelled."));
    });
  } finally {
    database.close();
  }
}

export async function listPendingOfflineAttempts(userId: string): Promise<PendingOfflineAttempt[]> {
  if (!UUID_PATTERN.test(userId)) return [];
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction(STORE, "readonly").objectStore(STORE).getAll();
      request.onsuccess = () => {
        const attempts = (request.result as PendingOfflineAttempt[])
          .filter((attempt) => attempt.userId === userId)
          .sort((a, b) => a.createdAt - b.createdAt);
        resolve(attempts);
      };
      request.onerror = () => reject(request.error ?? new Error("Could not load pending offline answers."));
    });
  } finally {
    database.close();
  }
}

export async function removePendingOfflineAttempt(clientSubmissionId: string): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE, "readwrite");
      transaction.objectStore(STORE).delete(clientSubmissionId);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not remove a synchronized answer."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Offline answer removal was cancelled."));
    });
  } finally {
    database.close();
  }
}

export async function recordOfflineAttemptError(clientSubmissionId: string, message: string): Promise<void> {
  const database = await openDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction(STORE, "readwrite");
      const store = transaction.objectStore(STORE);
      const request = store.get(clientSubmissionId);
      request.onsuccess = () => {
        if (request.result) store.put({ ...request.result, lastError: message.slice(0, 240) });
      };
      request.onerror = () => reject(request.error ?? new Error("Could not record the synchronization error."));
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error("Could not record the synchronization error."));
      transaction.onabort = () => reject(transaction.error ?? new Error("Offline answer update was cancelled."));
    });
  } finally {
    database.close();
  }
}
