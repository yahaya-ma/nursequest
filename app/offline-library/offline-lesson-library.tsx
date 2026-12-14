"use client";

import { useEffect,useState } from "react";
import Link from "next/link";
import { listOfflineLessons,removeOfflineLesson,type OfflineLesson } from "@/lib/offline-lessons";

export default function OfflineLessonLibrary() {
  const [lessons,setLessons]=useState<OfflineLesson[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{
    let active=true;
    listOfflineLessons().then((items)=>{if(active)setLessons(items);})
      .catch((reason)=>{if(active)setError(reason instanceof Error?reason.message:"Could not load offline lessons.");})
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[]);
  async function remove(id:string) {
    try { await removeOfflineLesson(id);setLessons((current)=>current.filter((lesson)=>lesson.id!==id)); }
    catch(reason) { setError(reason instanceof Error?reason.message:"Could not remove this lesson."); }
  }
  return (
    <section className="offline-library">
      <p className="eyebrow">THIS DEVICE ONLY</p>
      <h1>Offline lesson library</h1>
      <p className="muted">Only published lesson text that you explicitly saved is available here. Questions and answer keys are never stored in this library. Answers submitted from an already-open quest may be held separately on this device until the server can validate them; rewards are never awarded offline.</p>
      {error&&<p className="form-error" role="alert">{error}</p>}
      {loading?<p className="muted">Loading saved lessons…</p>:null}
      {!loading&&!lessons.length?<div className="map-preparing"><h2>No lessons saved yet.</h2><p>Open a published lesson while online and choose “Save lesson for offline”.</p><Link className="primary-button" href="/worlds">Browse learning map</Link></div>:null}
      {lessons.map((lesson)=><article className="offline-lesson-card" key={lesson.id}>
        <div><p className="eyebrow">{lesson.slug}</p><h2>{lesson.title}</h2><p className="muted">Saved {new Date(lesson.savedAt).toLocaleString()}</p></div>
        {lesson.body&&<p className="player-body">{lesson.body}</p>}
        {lesson.sections?.map((section,index)=><section className="lesson-section" key={index}>{section.heading&&<h3>{section.heading}</h3>}{section.body&&<p>{section.body}</p>}</section>)}
        <button type="button" className="text-button" onClick={()=>remove(lesson.id)}>Remove from this device</button>
      </article>)}
      <p className="muted">Offline lessons are revision material only. Answers from an already-open quest can be queued separately and are checked by the server after reconnection. New quests still require a connection.</p>
    </section>
  );
}
