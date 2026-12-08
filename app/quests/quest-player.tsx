"use client";

import { useState, useTransition } from "react";
import { submitQuestion } from "./actions";

type LessonSection = { heading?: string; body?: string };
type QuestionOption = { id: string; text: string };
type PlayerItem = {
  id: string;
  slug: string;
  itemType: "lesson" | "question";
  versionId: string;
  content: {
    title?: string;
    heading?: string;
    body?: string;
    sections?: LessonSection[];
    question_format?: string;
    prompt?: string;
    options?: QuestionOption[];
    explanation?: string;
  };
};

export default function QuestPlayer({ items }: { items: PlayerItem[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, { isCorrect: boolean; xpAwarded: number }>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  function choose(itemId: string, value: string) {
    if (results[itemId]) return;
    setAnswers((current) => ({ ...current, [itemId]: value }));
    setErrors((current) => ({ ...current, [itemId]: "" }));
  }

  function submit(item: PlayerItem) {
    const answer = answers[item.id];
    if (!answer) {
      setErrors((current) => ({ ...current, [item.id]: "Choose an answer first." }));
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

  if (!items.length) {
    return <div className="map-preparing"><h2>Learning content is being prepared.</h2><p>This quest has no published lesson or question items yet.</p></div>;
  }

  return (
    <div className="quest-player">
      {items.map((item, index) => {
        const content = item.content;
        const result = results[item.id];
        const options = content.options ?? (content.question_format === "true_false" ? [{ id: "true", text: "True" }, { id: "false", text: "False" }] : []);
        const format = content.question_format;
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
                {format !== "mcq" && format !== "true_false" ? (
                  <p className="player-limitation">This question format is not enabled in the current player yet. It will become available after its evaluator and interaction have been implemented and tested.</p>
                ) : (
                  <>
                    <fieldset className="question-options" disabled={Boolean(result) || pending}>
                      <legend className="sr-only">Select one answer</legend>
                      {options.map((option) => (
                        <label className={answers[item.id] === option.id ? "question-option selected" : "question-option"} key={option.id}>
                          <input
                            type="radio"
                            name={item.id}
                            value={option.id}
                            checked={answers[item.id] === option.id}
                            onChange={() => choose(item.id, option.id)}
                          />
                          <span>{option.text}</span>
                        </label>
                      ))}
                    </fieldset>
                    {!result && <button className="primary-button" type="button" onClick={() => submit(item)} disabled={pending || !answers[item.id]}>{pending ? "Checking…" : "Check answer"}</button>}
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
