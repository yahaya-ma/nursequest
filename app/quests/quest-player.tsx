"use client";

import { useState, useTransition } from "react";
import { submitQuestion } from "./actions";

type LessonSection = { heading?: string; body?: string };
type QuestionOption = { id: string; text: string };
type MatchItem = { id: string; text: string };
type PlayerContent = {
  title?: string;
  heading?: string;
  body?: string;
  sections?: LessonSection[];
  question_format?: string;
  prompt?: string;
  options?: QuestionOption[];
  left_items?: MatchItem[];
  right_options?: QuestionOption[];
  items?: MatchItem[];
  unit?: string;
  unit_label?: string;
  answer_placeholder?: string;
  explanation?: string;
};
type PlayerItem = {
  id: string;
  slug: string;
  itemType: "lesson" | "question";
  versionId: string;
  content: PlayerContent;
};
type AnswerValue = string | string[] | Record<string, string> | { value: number; unit: string };

function hasAnswer(value: AnswerValue | undefined): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (value && typeof value === "object") {
    return Object.keys(value).length > 0;
  }
  return false;
}

export default function QuestPlayer({ items }: { items: PlayerItem[] }) {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [calculationInputs, setCalculationInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, { isCorrect: boolean; xpAwarded: number }>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  function choose(itemId: string, value: AnswerValue) {
    if (results[itemId]) return;
    setAnswers((current) => ({ ...current, [itemId]: value }));
    setErrors((current) => ({ ...current, [itemId]: "" }));
  }

  function submit(item: PlayerItem) {
    const answer = answers[item.id];
    if (!hasAnswer(answer)) {
      setErrors((current) => ({ ...current, [item.id]: "Enter or select an answer first." }));
      return;
    }
    const submissionId = crypto.randomUUID();
    startTransition(async () => {
      const result = await submitQuestion(item.versionId, answer, submissionId);
      if (!result.ok) {
        setErrors((current) => ({ ...current, [item.id]: result.error }));
        return;
      }
      setResults((current) => ({
        ...current,
        [item.id]: { isCorrect: result.isCorrect, xpAwarded: result.xpAwarded },
      }));
    });
  }

  function moveOrder(item: PlayerItem, index: number, direction: -1 | 1) {
    const current = answers[item.id] ?? item.content.items?.map((entry) => entry.id);
    if (!Array.isArray(current)) return;
    const target = index + direction;
    if (target < 0 || target >= current.length) return;
    const next = [...current];
    [next[index], next[target]] = [next[target], next[index]];
    choose(item.id, next);
  }

  if (!items.length) {
    return <div className="map-preparing"><h2>Learning content is being prepared.</h2><p>This quest has no published lesson or question items yet.</p></div>;
  }

  return (
    <div className="quest-player">
      {items.map((item, index) => {
        const content = item.content;
        const result = results[item.id];
        const format = content.question_format;
        const options = content.options ?? (format === "true_false" ? [{ id: "true", text: "True" }, { id: "false", text: "False" }] : []);
        const selected = answers[item.id] ?? (format === "ordering" ? (content.items ?? []).map((entry) => entry.id) : undefined);
        const locked = Boolean(result) || pending;
        const matchingComplete = format !== "matching" || Boolean(content.left_items?.length) && (content.left_items ?? []).every((entry) => {
          const mapping = selected && !Array.isArray(selected) && typeof selected === "object" ? selected as Record<string, string> : {};
          return Boolean(mapping[entry.id]);
        });
        const supported = ["mcq", "true_false", "multiple_select", "matching", "ordering", "calculation"].includes(format ?? "");
        return (
          <article className="player-item" key={item.id}>
            <span className="map-index">{item.itemType === "lesson" ? "LEARN" : `CHECK YOUR KNOWLEDGE · ${index + 1}`}</span>
            {item.itemType === "lesson" ? (
              <>
                <h2>{content.title ?? content.heading ?? "Lesson"}</h2>
                {content.body && <p className="player-body">{content.body}</p>}
                {content.sections?.map((section, sectionIndex) => (
                  <section className="lesson-section" key={sectionIndex}>
                    {section.heading && <h3>{section.heading}</h3>}
                    {section.body && <p>{section.body}</p>}
                  </section>
                ))}
              </>
            ) : (
              <>
                <h2>{content.prompt ?? "Question"}</h2>
                {!supported ? (
                  <p className="player-limitation">This question format is not enabled yet. It will become available after its dedicated interaction and evaluator have been implemented and tested.</p>
                ) : (
                  <>
                    {format === "mcq" || format === "true_false" ? (
                      <fieldset className="question-options" disabled={locked}>
                        <legend className="sr-only">Select one answer</legend>
                        {options.map((option) => (
                          <label className={selected === option.id ? "question-option selected" : "question-option"} key={option.id}>
                            <input type="radio" name={item.id} value={option.id} checked={selected === option.id} onChange={() => choose(item.id, option.id)} />
                            <span>{option.text}</span>
                          </label>
                        ))}
                      </fieldset>
                    ) : null}

                    {format === "multiple_select" ? (
                      <fieldset className="question-options" disabled={locked}>
                        <legend className="question-instruction">Select all that apply</legend>
                        {options.map((option) => {
                          const values = Array.isArray(selected) ? selected : [];
                          return (
                            <label className={values.includes(option.id) ? "question-option selected" : "question-option"} key={option.id}>
                              <input type="checkbox" value={option.id} checked={values.includes(option.id)} onChange={(event) => choose(item.id, event.target.checked ? [...values, option.id] : values.filter((value) => value !== option.id))} />
                              <span>{option.text}</span>
                            </label>
                          );
                        })}
                      </fieldset>
                    ) : null}

                    {format === "matching" ? (
                      <div className="question-options" aria-label="Match each item">
                        {(content.left_items ?? []).map((left) => {
                          const mapping = selected && !Array.isArray(selected) && typeof selected === "object" ? selected as Record<string, string> : {};
                          return (
                            <label className="matching-row" key={left.id}>
                              <span>{left.text}</span>
                              <select value={mapping[left.id] ?? ""} disabled={locked} onChange={(event) => choose(item.id, { ...mapping, [left.id]: event.target.value })}>
                                <option value="">Choose a match</option>
                                {(content.right_options ?? []).map((option) => <option key={option.id} value={option.id}>{option.text}</option>)}
                              </select>
                            </label>
                          );
                        })}
                      </div>
                    ) : null}

                    {format === "ordering" ? (
                      <ol className="ordering-list" aria-label="Arrange items in the correct order">
                        {(Array.isArray(selected) ? selected : (content.items ?? []).map((entry) => entry.id)).map((id, orderIndex, orderedIds) => {
                          const entry = (content.items ?? []).find((candidate) => candidate.id === id);
                          if (!entry) return null;
                          return (
                            <li className="ordering-item" key={id}>
                              <span>{orderIndex + 1}. {entry.text}</span>
                              <span className="ordering-controls">
                                <button type="button" aria-label={`Move ${entry.text} up`} disabled={locked || orderIndex === 0} onClick={() => moveOrder(item, orderIndex, -1)}>↑</button>
                                <button type="button" aria-label={`Move ${entry.text} down`} disabled={locked || orderIndex === orderedIds.length - 1} onClick={() => moveOrder(item, orderIndex, 1)}>↓</button>
                              </span>
                            </li>
                          );
                        })}
                      </ol>
                    ) : null}

                    {format === "calculation" ? (
                      <div className="calculation-input">
                        <label htmlFor={`calculation-${item.id}`}>Your answer</label>
                        <div className="calculation-field">
                          <input
                            id={`calculation-${item.id}`}
                            type="number"
                            inputMode="decimal"
                            step="any"
                            placeholder={content.answer_placeholder ?? "Enter a number"}
                            value={calculationInputs[item.id] ?? ""}
                            disabled={locked}
                            onChange={(event) => {
                              const value = event.target.value;
                              setCalculationInputs((current) => ({ ...current, [item.id]: value }));
                              if (value.trim() !== "" && Number.isFinite(Number(value)) && content.unit) {
                                choose(item.id, { value: Number(value), unit: content.unit });
                              } else {
                                setAnswers((current) => {
                                  const next = { ...current };
                                  delete next[item.id];
                                  return next;
                                });
                              }
                            }}
                          />
                          <span>{content.unit_label ?? content.unit ?? "Unit not configured"}</span>
                        </div>
                      </div>
                    ) : null}

                    {!result && <button className="primary-button" type="button" onClick={() => submit(item)} disabled={pending || !hasAnswer(selected) || !matchingComplete}>{pending ? "Checking…" : "Check answer"}</button>}
                    {errors[item.id] && <p className="form-error" role="alert">{errors[item.id]}</p>}
                    {result && (
                      <div className={result.isCorrect ? "answer-feedback correct" : "answer-feedback incorrect"} role="status">
                        <strong>{result.isCorrect ? "Correct!" : "Not quite."}</strong>
                        <p>{content.explanation ?? "Review the lesson and try another question."}</p>
                        <span>+{result.xpAwarded} XP awarded</span>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </article>
        );
      })}
      <p className="player-safety-note">NurseQuest supports learning. It does not certify clinical competence or replace supervision, professional judgement or local clinical protocols.</p>
    </div>
  );
}
