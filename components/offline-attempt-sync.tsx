"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { submitQuestion } from "@/app/quests/actions";
import {
  listPendingOfflineAttempts,
  recordOfflineAttemptError,
  removePendingOfflineAttempt,
} from "@/lib/offline-attempts";

type SyncedAttemptDetail = {
  userId: string;
  contentVersionId: string;
  isCorrect: boolean;
  xpAwarded: number;
};

const SYNC_EVENT = "nursequest:offline-attempt-synced";

export default function OfflineAttemptSync() {
  const [pendingCount, setPendingCount] = useState(0);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [online, setOnline] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const running = useRef(false);
  const retryRequested = useRef(false);

  const syncPending = useCallback(async () => {
    if (running.current) {
      retryRequested.current = true;
      return;
    }
    running.current = true;
    setBusy(true);
    try {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      const userId = session?.user.id;
      if (!userId) {
        setPendingCount(0);
        setMessage("");
        return;
      }

      const pending = await listPendingOfflineAttempts(userId);
      setPendingCount(pending.length);
      if (!pending.length) {
        setMessage("");
        return;
      }
      if (!navigator.onLine) {
        setMessage(pending.length + " saved answer" + (pending.length === 1 ? " is" : "s are") + " waiting for a connection.");
        return;
      }

      setMessage("Checking and synchronizing " + pending.length + " saved answer" + (pending.length === 1 ? "" : "s") + "…");
      let synced = 0;
      let failed = 0;
      for (const attempt of pending) {
        try {
          const result = await submitQuestion(
            attempt.contentVersionId,
            attempt.answer,
            attempt.clientSubmissionId,
            attempt.sessionId,
          );
          if (!result.ok) {
            await recordOfflineAttemptError(attempt.clientSubmissionId, result.error);
            failed += 1;
            continue;
          }

          await removePendingOfflineAttempt(attempt.clientSubmissionId);
          const detail: SyncedAttemptDetail = {
            userId,
            contentVersionId: attempt.contentVersionId,
            isCorrect: result.isCorrect,
            xpAwarded: result.xpAwarded,
          };
          window.dispatchEvent(new CustomEvent<SyncedAttemptDetail>(SYNC_EVENT, { detail }));
          synced += 1;
        } catch {
          await recordOfflineAttemptError(attempt.clientSubmissionId, "Connection interrupted before the server confirmed this answer.");
          failed += 1;
        }
      }

      const remaining = await listPendingOfflineAttempts(userId);
      setPendingCount(remaining.length);
      if (remaining.length) {
        setMessage(failed + " answer" + (failed === 1 ? "" : "s") + " could not be synchronized. Keep this device and sign in to the same account; retry when online.");
      } else if (synced) {
        setMessage(synced + " offline answer" + (synced === 1 ? " was" : "s were") + " checked by the server. Your answers and rewards are synchronized.");
      } else {
        setMessage("");
      }
    } catch {
      setMessage("Offline answers could not be checked. Keep this device and retry when online.");
    } finally {
      running.current = false;
      setBusy(false);
      if (retryRequested.current) {
        retryRequested.current = false;
        void syncPending();
      }
    }
  }, []);

  useEffect(() => { setDismissed(false); }, [message]);

  useEffect(() => {
    void syncPending();
    setOnline(navigator.onLine);
    const handleOnline = () => { setOnline(true); void syncPending(); };
    const handleOffline = () => setOnline(false);
    const handleQueued = () => { void syncPending(); };
    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { void syncPending(); });
    const handleVisible = () => {
      if (document.visibilityState === "visible") void syncPending();
    };
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("nursequest:offline-attempt-queued", handleQueued);
    document.addEventListener("visibilitychange", handleVisible);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("nursequest:offline-attempt-queued", handleQueued);
      document.removeEventListener("visibilitychange", handleVisible);
      subscription.unsubscribe();
    };
  }, [syncPending]);

  if ((!message && pendingCount === 0) || (dismissed && pendingCount === 0)) return null;
  return (
    <aside className="offline-sync-status" role="status" aria-live="polite">
      <span>{message || pendingCount + " offline answer" + (pendingCount === 1 ? "" : "s") + " waiting to synchronize."}</span>
      {pendingCount > 0 && online && (
        <button type="button" className="text-button" disabled={busy} onClick={() => void syncPending()}>
          {busy ? "Syncing…" : "Retry sync"}
        </button>
      )}
      {pendingCount === 0 && message && <button type="button" className="offline-sync-dismiss" aria-label="Dismiss synchronization message" onClick={() => setDismissed(true)}>Dismiss</button>}
    </aside>
  );
}
