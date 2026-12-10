"use client";

import { useState } from "react";
import Link from "next/link";

type DraftPackage = typeof import("@/content/drafts/foundations-realm/vital-signs-patient-assessment/level-01-purpose-of-patient-assessment.json");

type QuestionContent = {
  question_format: string;
  prompt: string;
  options?: { id: string; text: string }[];
  left_items?: { id: string; text: string }[];
  right_options?: { id: string; text: string }[];
  items?: { id: string; text: string }[];
  explanation: string;
};

export default function LevelOnePreview({ draft }: { draft: DraftPackage }) {
  const [notes, setNotes] = useState("");
  const [expanded, setExpanded] = useState<number[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [matches, setMatches] = useState<Record<string, Record<string, string>>>({});
  const [orders, setOrders] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(draft.questions.map((question) => {
      const content = question.content_json as QuestionContent;
      return [question.slug, content.items?.map((item) => item.id) ?? []];
    }))
  );
  const [draggedItem, setDraggedItem] = useState<{ slug: string; id: string } | null>(null);

  const lesson = draft.lesson.content_json;

  function toggleQuestion(index: number) {
    setExpanded((current) => current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index]);
  }

  function toggleMultiSelect(slug: string, optionId: string) {
    setAnswers((current) => {
      const selected = Array.isArray(current[slug]) ? current[slug] as string[] : [];
      const next = selected.includes(optionId)
        ? selected.filter((id) => id !== optionId)
        : [...selected, optionId];
      return { ...current, [slug]: next };
    });
  }

  function moveItem(slug: string, itemId: string, direction: -1 | 1) {
    setOrders((current) => {
      const order = [...(current[slug] ?? [])];
      const index = order.indexOf(itemId);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= order.length) return current;
      [order[index], order[target]] = [order[target], order[index]];
      return { ...current, [slug]: order };
    });
  }

  function dropItem(targetSlug: string, targetId: string) {
    if (!draggedItem || draggedItem.slug !== targetSlug || draggedItem.id === targetId) {
      setDraggedItem(null);
      return;
    }
    setOrders((current) => {
      const order = [...(current[targetSlug] ?? [])];
      const from = order.indexOf(draggedItem.id);
      const to = order.indexOf(targetId);
      if (from < 0 || to < 0) return current;
      order.splice(from, 1);
      order.splice(to, 0, draggedItem.id);
      return { ...current, [targetSlug]: order };
    });
    setDraggedItem(null);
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
        <p className="muted">Try the controls to check the question interactions. This is an editorial interaction preview: it does not grade answers, save learner progress, create a learner session or award rewards.</p>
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
        <p className="muted">Selections and ordering changes below are temporary and reset when this page is refreshed. No answer key is included in this draft, so correctness feedback is intentionally disabled.</p>

        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {draft.questions.map((question, index) => {
            const content = question.content_json as QuestionContent;
            const isExpanded = expanded.includes(index);
            const format = content.question_format;
            const selected = answers[question.slug];
            const order = orders[question.slug] ?? [];

            return (
              <section className="staff-card" key={question.slug}>
                <p className="eyebrow">CHALLENGE {index + 1} · {format.replaceAll("_", " ").toUpperCase()}</p>
                <h3>{content.prompt}</h3>

                {content.options && (
                  <fieldset style={{ border: 0, padding: 0, margin: "12px 0 0", display: "grid", gap: 8 }}>
                    <legend className="muted" style={{ marginBottom: 8 }}>
                      {format === "multiple_select" ? "Select all that apply." : "Select one answer."}
                    </legend>
                    {content.options.map((option) => {
                      const checked = format === "multiple_select"
                        ? Array.isArray(selected) && selected.includes(option.id)
                        : selected === option.id;
                      return (
                        <label key={option.id} style={{
                          display: "flex", gap: 10, alignItems: "flex-start", padding: 12,
                          border: "1px solid var(--border, #ddd)", borderRadius: 10,
                          background: checked ? "var(--surface-muted, #eef6f5)" : "transparent",
                          outline: checked ? "2px solid var(--accent, #2f7774)" : "none"
                        }}>
                          <input
                            type={format === "multiple_select" ? "checkbox" : "radio"}
                            name={"question-" + question.slug}
                            checked={checked}
                            onChange={() => format === "multiple_select"
                              ? toggleMultiSelect(question.slug, option.id)
                              : setAnswers((current) => ({ ...current, [question.slug]: option.id }))}
                          />
                          <span>{option.text}</span>
                        </label>
                      );
                    })}
                    <p className="muted" role="status" aria-live="polite">
                      {format === "multiple_select"
                        ? (Array.isArray(selected) ? selected.length : 0) + " option(s) selected"
                        : typeof selected === "string" ? "An option is selected" : "No option selected"}
                    </p>
                  </fieldset>
                )}

                {content.left_items && content.right_options && (
                  <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                    {content.left_items.map((item) => (
                      <label key={item.id} style={{ display: "block", padding: 12, border: "1px solid var(--border, #ddd)", borderRadius: 10 }}>
                        <strong>{item.text}</strong>
                        <select
                          value={matches[question.slug]?.[item.id] ?? ""}
                          onChange={(event) => setMatches((current) => ({
                            ...current,
                            [question.slug]: { ...(current[question.slug] ?? {}), [item.id]: event.target.value }
                          }))}
                          aria-label={"Match for " + item.text}
                          style={{ display: "block", marginTop: 8, width: "100%", padding: 10 }}
                        >
                          <option value="">Choose the matching type</option>
                          {content.right_options?.map((option) => (
                            <option key={option.id} value={option.id}>{option.text}</option>
                          ))}
                        </select>
                      </label>
                    ))}
                    <p className="muted" role="status" aria-live="polite">
                      {Object.values(matches[question.slug] ?? {}).filter(Boolean).length} of {content.left_items.length} matches selected
                    </p>
                  </div>
                )}

                {format === "ordering" && content.items && (
                  <div style={{ marginTop: 12 }}>
                    <p className="muted">Drag items into the correct sequence, or use the arrow buttons to move them. On touchscreens, use the arrow buttons.</p>
                    <ol style={{ display: "grid", gap: 8, paddingLeft: 24 }}>
                      {order.map((itemId, position) => {
                        const item = content.items?.find((entry) => entry.id === itemId);
                        if (!item) return null;
                        return (
                          <li
                            key={item.id}
                            draggable
                            onDragStart={() => setDraggedItem({ slug: question.slug, id: item.id })}
                            onDragOver={(event) => event.preventDefault()}
                            onDrop={() => dropItem(question.slug, item.id)}
                            onDragEnd={() => setDraggedItem(null)}
                            style={{ padding: 10, border: "1px solid var(--border, #ddd)", borderRadius: 10, background: "var(--surface-muted, #f7f8fa)", cursor: "grab" }}
                          >
                            <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "space-between" }}>
                              <span>{item.text}</span>
                              <span style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                                <button type="button" className="secondary-button" aria-label={"Move " + item.text + " up"} disabled={position === 0} onClick={() => moveItem(question.slug, item.id, -1)}>↑</button>
                                <button type="button" className="secondary-button" aria-label={"Move " + item.text + " down"} disabled={position === order.length - 1} onClick={() => moveItem(question.slug, item.id, 1)}>↓</button>
                              </span>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                    <p className="muted" role="status" aria-live="polite">Current order: {order.map((id) => content.items?.find((item) => item.id === id)?.text).filter(Boolean).join(" → ")}</p>
                  </div>
                )}

                {format === "true_false" && (
                  <fieldset style={{ display: "flex", gap: 16, marginTop: 12, border: 0, padding: 0 }}>
                    <legend className="muted">Choose true or false.</legend>
                    {["true", "false"].map((value) => (
                      <label key={value} style={{ display: "flex", gap: 6, alignItems: "center", padding: 8 }}>
                        <input
                          type="radio"
                          name={"question-" + question.slug}
                          checked={selected === value}
                          onChange={() => setAnswers((current) => ({ ...current, [question.slug]: value }))}
                        />
                        {value === "true" ? "True" : "False"}
                      </label>
                    ))}
                  </fieldset>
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

      <section className="staff-card" style={{ marginTop: 16 }}>
        <p className="eyebrow">NEXT APPROVAL STAGE</p>
        <h2>Prepare this content for independent clinical review</h2>
        <p>This source package is still a draft and has no private answer keys. It cannot be approved or published from this preview. The next step is to create versioned content in the clinical workbench, add private answer keys and scoring rules, attach the registered references, and submit each version for independent clinical review.</p>
        <p className="muted">Your current Administrator and Content Editor permissions allow you to prepare and submit drafts. A qualified Clinical Reviewer must make the independent clinical decision. You cannot approve your own work.</p>
        <Link href="/staff" className="primary-button" style={{ display: "inline-flex", justifyContent: "center", textDecoration: "none", marginTop: 8 }}>
          Open clinical content workbench
        </Link>
      </section>
    </div>
  );
}
