"use client";

import { useMemo, useState } from "react";

const questions = [
  { prompt: "A patient tells the nurse, “I feel dizzy.” How should this information be classified?", options: ["Subjective data", "Objective data", "A confirmed diagnosis"], answer: 0, why: "It is subjective data because it is reported by the patient rather than directly measured or observed." },
  { prompt: "Which action best supports accurate nursing assessment?", options: ["Assume an unexpected finding is correct", "Validate unexpected or inconsistent findings", "Ignore information not already on the chart"], answer: 1, why: "Assessment information should be checked and validated before it is used to guide care." },
  { prompt: "What is the usual first step of the nursing process?", options: ["Planning", "Implementation", "Assessment"], answer: 2, why: "Assessment gathers and organises information that informs the rest of the nursing process." }
];

export default function LevelOnePreview() {
  const [section, setSection] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [showFinish, setShowFinish] = useState(false);
  const score = useMemo(() => questions.filter((q, i) => checked[i] && answers[i] === q.answer).length, [answers, checked]);
  const allChecked = questions.every((_, i) => checked[i]);

  return <div className="quest-player" style={{ maxWidth: 820, margin: "2rem auto" }}>
    <p className="eyebrow">THE FOUNDATIONS REALM · VITAL SIGNS & PATIENT ASSESSMENT</p>
    <h1>Purpose of Patient Assessment</h1>
    <p className="muted">Level 1 · Staff preview · Educational draft pending independent clinical review</p>
    <div className="boss-progress-track" role="progressbar" aria-label="Preview progress" aria-valuemin={0} aria-valuemax={4} aria-valuenow={section + 1}><span style={{ width: ((section + 1) / 4 * 100) + "%" }} /></div>
    <section className="staff-card" style={{ marginTop: 20 }}>
      <p className="eyebrow">NORI · YOUR LEARNING COMPANION</p>
      <h2>{section === 0 ? "Welcome, future nurse!" : section === 1 ? "Let's build your understanding." : section === 2 ? "Time to test what you know!" : "Look how far you've come!"}</h2>
      <p>{section === 0 ? "Your mission is to understand why nurses assess patients, where assessment information comes from, and how it guides safe, individualised care. Take it one step at a time." : section === 1 ? "Assessment is the systematic and ongoing collection, validation, organisation and documentation of information about a person's health and responses. It supports nursing judgement and care planning; it does not replace medical diagnosis." : section === 2 ? "Answer each question. Read the explanation after checking your answer. This is a local preview only: it does not save a learner record or award XP." : "You've reached the end of this preview. Review any explanations and note what should be improved before clinical review."}</p>
    </section>
    {section === 1 && <section className="staff-card"><h2>What assessment helps nurses do</h2><ul><li>Establish a baseline and recognise changes.</li><li>Identify actual or potential patient needs.</li><li>Understand the patient's concerns and preferences.</li><li>Plan, communicate and evaluate nursing care.</li><li>Reassess when the patient's condition or available information changes.</li></ul><h3>Two broad types of data</h3><p><strong>Subjective:</strong> information reported by the patient, such as pain or dizziness.</p><p><strong>Objective:</strong> findings observed or measured, such as a recorded blood pressure or visible work of breathing.</p><p className="muted">Safety reminder: interpret findings in context and follow local institutional policy and the responsible clinical team's instructions.</p></section>}
    {section === 2 && <div style={{ display: "grid", gap: 16 }}>{questions.map((q, i) => <section className="staff-card" key={q.prompt}><p className="eyebrow">CHALLENGE {i + 1} OF {questions.length}</p><h3>{q.prompt}</h3>{q.options.map((option, j) => <label key={option} style={{ display: "flex", gap: 10, alignItems: "center", padding: 10, border: "1px solid var(--border, #ddd)", borderRadius: 10, marginTop: 8 }}><input type="radio" name={"q" + i} checked={answers[i] === j} disabled={checked[i]} onChange={() => setAnswers((old) => ({ ...old, [i]: j }))} />{option}</label>)}<button className="primary-button" style={{ marginTop: 12 }} disabled={answers[i] === undefined || checked[i]} onClick={() => setChecked((old) => ({ ...old, [i]: true }))}>Check answer</button>{checked[i] && <p role="status" className={answers[i] === q.answer ? "form-success" : "form-error"}><strong>{answers[i] === q.answer ? "Correct!" : "Not quite."}</strong> {q.why}</p>}</section>)}</div>}
    {section === 3 && <section className="staff-card"><h2>Preview results</h2><p>You answered {Object.keys(checked).length} of {questions.length} questions.</p><p><strong>{score} correct</strong> out of {questions.length} checked questions.</p><p>This is a practice preview, not a clinical competency assessment. No XP, coins, streaks or progression have been recorded.</p><label style={{ display: "block", marginTop: 16 }}>Your review notes<textarea rows={4} placeholder="What felt engaging? What was confusing? What should be improved?" style={{ width: "100%", marginTop: 8 }} /></label></section>}
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 20 }}><button className="text-button" disabled={section === 0} onClick={() => setSection((s) => s - 1)}>Back</button>{section < 3 ? <button className="primary-button" onClick={() => setSection((s) => s + 1)}>{section === 2 && !allChecked ? "Continue anyway" : "Continue"}</button> : <button className="primary-button" onClick={() => setShowFinish(true)}>Finish preview</button>}</div>
    {showFinish && <p role="status" className="form-success">Preview completed. Return to the workbench to record your review notes.</p>}
  </div>;
}
