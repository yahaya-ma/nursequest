"use client";

import { useState } from "react";
import { saveOfflineLesson } from "@/lib/offline-lessons";

export default function OfflineSaveButton({lesson}:{lesson:{id:string;slug:string;title:string;body?:string;sections?:{heading?:string;body?:string}[]}}) {
  const [saved,setSaved]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  async function save() {
    setBusy(true);setError("");
    try {
      await saveOfflineLesson(lesson);
      setSaved(true);
    } catch (reason) {
      setError(reason instanceof Error?reason.message:"Could not save this lesson on this device.");
    } finally { setBusy(false); }
  }
  return (
    <div className="offline-save-control">
      <button className="secondary-button" type="button" onClick={save} disabled={busy||saved}>
        {busy?"Saving…":saved?"Saved on this device":"Save lesson for offline"}
      </button>
      {error&&<p className="form-error" role="alert">{error}</p>}
      {saved&&<p className="muted" role="status">This lesson is stored on this device only. This save does not include questions, answer keys or progress. Answers from an already-open quest may be queued separately for server verification.</p>}
    </div>
  );
}
