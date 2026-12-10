"use client";

import { useState } from "react";

type DraftPackage = typeof import("@/content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json").default;

export default function LevelOnePreview({ draft }: { draft: DraftPackage }) {
  const [notes, setNotes] = useState("");
  const [expanded, setExpanded] = useState<number[]>([]);
  const lesson = draft.lesson.content_json;

  function toggleQuestion(index: number) {
    setExpanded((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  return (
    <div className="quest-player" style={{ maxWidth: 860, margin: "2rem auto" }}>
      <p className="eyebrow">THE FOUNDATIONS REALM · VITAL SIGNS &amp; PATIENT ASSESSMENT</p>
      <h1>{draft.level_title}</h1>
      <p className="muted">Staff-only content preview · Draft · Not clinically approved or published</p>
      <div className="staff-card" style={{ marginTop: 20 }}>
        <p className="eyebrow">NORI · YOUR LEARNING COMPANION</p>
        <h2>Your mission</h2>
        <p>{draft.lesson.rationale}</p>
        <p className="muted">Explore the lesson and question formats below. This review view uses the exact draft package and does not create a learner session, score answers, save progress or award rewards.</p>
      </div>

      <section className="staff-card" style={{ marginTop: 16 }}>
        <p className="eyebrow">LESSON</p>
        <h2>{lesson.title}</h2>
        <p>{lesson.body}</p>
        {lesson.sections.map((section, index) => (
          <div key={section.heading} style={{ marginTop: 20 }}>
            <h3>{index + 1}. {section.heading}</h3>
            <p>{section.body}</p>
          </div>
        ))}
        <p className="muted" style={{ marginTop: 20 }}><strong>Safety note:</strong> {lesson.safety_note}</p>
      </section>

      <section style={{ marginTop: 24 }}>
        <p className="eyebrow">QUEST CONTENT · {draft.questions.length} ITEMS</p>
        <h2>Challenge review</h2>
        <p className="muted">Question wording and options are loaded from the source draft. Answer keys are not present in this package, so this preview intentionally does not mark responses correct or incorrect.</p>
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {draft.questions.map((question, index) => {
            const content = question.content_json;
            const isExpanded = expanded.includes(index);
            return (
              <section className="staff-card" key={question.slug}>
                <p className="eyebrow">CHALLENGE {index + 1} · {content.question_format.replace("_", " ").toUpperCase()}</p>
                <h3>{content.prompt}</h3>
                {"options" in content && (
                  <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
                    {content.options.map((option) => (
                      <label key={option.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: 10, border: "1px solid var(--border, #ddd)", borderRadius: 10 }}>
                        <input type={content.question_format === "multiple_select" ? "checkbox" : "radio"} name={"question-" + index} />
                        <span>{option.text}</span>
                      </label>
                    ))}
                  </div>
                )}
                {"left_items" in content && (
                  <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                    {content.left_items.map((item) => (
                      <div key={item.id} style={{ padding: 10, border: "1px solid var(--border, #ddd)", borderRadius: 10 }}>
                        <strong>{item.text}</strong>
                        <select defaultValue="" aria-label={"Match for " + item.text} style={{ display: "block", marginTop: 8, width: "100%", padding: 8 }}>
                          <option value="" disabled>Select a match</option>
                          {content.right_options.map((option) => <option key={option.id} value={option.id}>{option.text}</option>)}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
                {"items" in content && (
                  <ol style={{ marginTop: 12, paddingLeft: 24 }}>
                    {content.items.map((item) => <li key={item.id} style={{ marginBottom: 8 }}>{item.text}</li>)}
                  </ol>
                )}
                {content.question_format === "true_false" && (
                  <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                    <label><input type="radio" name={"question-" + index} /> True</label>
                    <label><input type="radio" name={"question-" + index} /> False</label>
                  </div>
                )}
                <button className="text-button" style={{ marginTop: 12 }} onClick={() => toggleQuestion(index)} aria-expanded={isExpanded}>
                  {isExpanded ? "Hide explanation" : "View explanation"}
                </button>
                {isExpanded && <p role="note" style={{ marginTop: 10 }}>{content.explanation}</p>}
              </section>
            );
          })}
        </div>
      </section>

      <section className="staff-card" style={{ marginTop: 24 }}>
        <p className="eyebrow">EDITORIAL REVIEW</p>
        <h2>What should we improve?</h2>
        <textarea rows={5} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Record your feedback here. Copy it before leaving; this preview does not save notes." style={{ width: "100%", marginTop: 8 }} />
        <p className="muted">Draft status: {draft.status} · Clinical review: {draft.clinical_review_status} · Publication: {draft.publish_status}</p>
        <p className="muted">{draft.clinical_safety_note}</p>
      </section>
    </div>
  );
}
