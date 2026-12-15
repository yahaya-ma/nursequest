"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Image from "next/image";
import { completeQuestSession, completeSpacedRepetitionReview, startQuestSession, startSpacedRepetitionSession, submitQuestion } from "./actions";
import ReportContentForm from "./report-content-form";
import OfflineSaveButton from "./offline-save-button";
import NoriCompanion, { type NoriMood } from "@/components/nori-companion";
import { queueOfflineAttempt } from "@/lib/offline-attempts";

type LessonSection = { heading?: string; body?: string };
type QuestionOption = { id: string; text: string };
type MatchItem = { id: string; text: string };
type PlayerContent = {
  image?: { url: string; alt_text: string; source: string; license: string; attribution?: string };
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
  case_summary?: string;
  patient_context?: string;
  presenting_concern?: string;
  history?: string[];
  assessment_findings?: { label: string; value: string }[];
  case_safety_note?: string;
};
type PlayerItem = {
  id: string;
  slug: string;
  itemType: "lesson" | "question" | "clinical_case";
  versionId: string;
  isRequired: boolean;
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

export default function QuestPlayer({
  userId,
  questId,
  items,
  mode = "quest",
  reviewItemId,
  questType = "practice",
}: {
  userId: string;
  questId: string;
  items: PlayerItem[];
  mode?: "quest" | "review";
  reviewItemId?: string;
  questType?: string;
}) {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [calculationInputs, setCalculationInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, { isCorrect: boolean; xpAwarded: number }>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attemptFeedback, setAttemptFeedback] = useState<Record<string, string>>({});
  const [queuedOffline, setQueuedOffline] = useState<Record<string, boolean>>({});
  const resultsRef = useRef(results);
  const bossBattle = questType === "boss_battle";
  const requiredQuestionCount = items.filter((item) => item.itemType === "question" && item.isRequired).length;
  const bossCompletedCount = items.filter((item) => item.itemType === "question" && item.isRequired && results[item.id]?.isCorrect).length;
  const [pending, startTransition] = useTransition();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionError, setSessionError] = useState("");
  const [completionMessage, setCompletionMessage] = useState("");
  const [sessionLoading, setSessionLoading] = useState(true);
  const [noriMessage, setNoriMessage] = useState("Welcome! Take your time, read each clinical clue carefully, and focus on the reasoning behind your answer.");
  const [noriMood, setNoriMood] = useState<NoriMood>("welcoming");
  const [noriEvent, setNoriEvent] = useState("quest-opened");
  const questionItems = items.filter((item) => item.itemType === "question");
  const answeredQuestionCount = questionItems.filter((item) => Boolean(results[item.id])).length;
  const questionProgressPercent = questionItems.length ? Math.round((answeredQuestionCount / questionItems.length) * 100) : 0;
  const completionInFlight = useRef(false);
  const completedSessionIdRef = useRef<string | null>(null);

  const finalizeSession = useCallback(async (targetSessionId: string) => {
    if (completionInFlight.current || completedSessionIdRef.current === targetSessionId) return;
    completionInFlight.current = true;
    try {
      if (mode === "review") {
        const completion = await completeSpacedRepetitionReview(targetSessionId);
        if (completion.ok) completedSessionIdRef.current = targetSessionId;
        setCompletionMessage(completion.ok
          ? "Review completed. Your next review is scheduled in " + completion.intervalDays + " days."
          : completion.error);
        if (completion.ok) {
          setNoriMessage("Excellent work. Your review is complete, and the next recall session has been scheduled.");
          setNoriMood("celebrating");
          setNoriEvent(crypto.randomUUID());
        }
      } else {
        const completion = await completeQuestSession(targetSessionId);
        if (completion.ok) completedSessionIdRef.current = targetSessionId;
        setCompletionMessage(completion.ok
          ? completion.levelCompleted
            ? "Quest completed. You have also completed this level."
            : completion.nextLevelUnlocked
              ? "Quest completed. The next level is now unlocked."
              : "Quest completed. Your progress has been saved."
          : completion.error);
        if (completion.ok) {
          setNoriMessage("Well done. Your learning progress has been confirmed by NurseQuest.");
          setNoriMood("celebrating");
          setNoriEvent(crypto.randomUUID());
        }
      }
    } catch {
      setCompletionMessage("We could not confirm completion. Keep this device and retry when connected.");
    } finally {
      completionInFlight.current = false;
    }
  }, [mode]);

  useEffect(() => {
    let active = true;
    const sessionRequest = mode === "review" && reviewItemId
      ? startSpacedRepetitionSession(reviewItemId)
      : startQuestSession(questId);
    sessionRequest.then((result) => {
      if (!active) return;
      if (!result.ok) {
        setSessionError(result.error);
      } else {
        setSessionId(result.sessionId);
        const restored: Record<string, { isCorrect: boolean; xpAwarded: number }> = { ...resultsRef.current };
        for (const item of items) {
          const saved = result.results[item.versionId];
          if (saved && (!bossBattle || saved.isCorrect)) {
            const existing = restored[item.id];
            if (!existing || existing.xpAwarded === 0) restored[item.id] = saved;
          }
        }
        resultsRef.current = restored;
        setResults(restored);
        if (Object.keys(restored).length) {
          setNoriMessage("Welcome back. Your progress has been restored. Continue carefully and use each explanation to strengthen your clinical reasoning.");
          setNoriMood("encouraging");
          setNoriEvent("session-restored");
        }
        const requiredQuestions = items.filter((item) => item.itemType === "question" && item.isRequired);
        if (requiredQuestions.length > 0 && requiredQuestions.every((item) => Boolean(restored[item.id]))) {
          void finalizeSession(result.sessionId);
        }
      }
      setSessionLoading(false);
    }).catch(() => {
      if (!active) return;
      setSessionError("We could not restore your learning session. Refresh and try again.");
      setSessionLoading(false);
    });
    return () => { active = false; };
  }, [questId, items, mode, reviewItemId, bossBattle, finalizeSession]);

  useEffect(() => { resultsRef.current = results; }, [results]);

  useEffect(() => {
    function handleOfflineAttemptSynced(event: Event) {
      const detail = (event as CustomEvent<{ userId: string; contentVersionId: string; isCorrect: boolean; xpAwarded: number }>).detail;
      if (!detail || detail.userId !== userId) return;
      const item = items.find((candidate) => candidate.versionId === detail.contentVersionId);
      if (!item) return;
      setQueuedOffline((current) => ({ ...current, [item.id]: false }));
      setErrors((current) => ({ ...current, [item.id]: "" }));
      if (bossBattle && !detail.isCorrect) {
        setAttemptFeedback((current) => ({ ...current, [item.id]: "Not quite. Review the question and try again. This offline attempt was checked by the server; incorrect boss battle attempts do not award XP." }));
        setNoriMessage("Not quite. Revisit the patient information, identify the key clinical clue, and try again.");
        setNoriMood("concerned");
        setNoriEvent(crypto.randomUUID());
        return;
      }
      setAttemptFeedback((current) => ({ ...current, [item.id]: "" }));
      const nextResults = {
        ...resultsRef.current,
        [item.id]: { isCorrect: detail.isCorrect, xpAwarded: detail.xpAwarded },
      };
      resultsRef.current = nextResults;
      setResults(nextResults);
      setNoriMessage(detail.isCorrect
        ? "Your saved answer has been checked by the server. Read the rationale and keep building your clinical reasoning."
        : "Your saved answer has been checked by the server. Review the explanation and try again.");
      setNoriMood(detail.isCorrect ? "celebrating" : "concerned");
      setNoriEvent(crypto.randomUUID());
      const requiredQuestions = items.filter((candidate) => candidate.itemType === "question" && candidate.isRequired);
      if (requiredQuestions.length > 0 && requiredQuestions.every((candidate) => Boolean(nextResults[candidate.id])) && sessionId) {
        void finalizeSession(sessionId);
      }
    }
    window.addEventListener("nursequest:offline-attempt-synced", handleOfflineAttemptSynced);
    return () => window.removeEventListener("nursequest:offline-attempt-synced", handleOfflineAttemptSynced);
  }, [userId, items, bossBattle, mode, sessionId, finalizeSession]);

  function choose(itemId: string, value: AnswerValue) {
    if (results[itemId]) return;
    setAnswers((current) => ({ ...current, [itemId]: value }));
    setErrors((current) => ({ ...current, [itemId]: "" }));
    setAttemptFeedback((current) => ({ ...current, [itemId]: "" }));
  }

  function submit(item: PlayerItem) {
    const answer = answers[item.id];
    if (!hasAnswer(answer)) {
      setErrors((current) => ({ ...current, [item.id]: "Enter or select an answer first." }));
      return;
    }
    if (!sessionId) {
      setSessionError("Your learning session is not ready. Refresh and try again.");
      return;
    }
    const submissionId = crypto.randomUUID();
    startTransition(async () => {
      if (!navigator.onLine) {
        try {
          await queueOfflineAttempt({ userId, sessionId, contentVersionId: item.versionId, clientSubmissionId: submissionId, answer });
          setQueuedOffline((current) => ({ ...current, [item.id]: true }));
          window.dispatchEvent(new Event("nursequest:offline-attempt-queued"));
          setErrors((current) => ({ ...current, [item.id]: "" }));
        } catch (reason) {
          setErrors((current) => ({ ...current, [item.id]: reason instanceof Error ? reason.message : "Could not save this answer offline." }));
        }
        return;
      }
      let result: Awaited<ReturnType<typeof submitQuestion>>;
      try {
        result = await submitQuestion(item.versionId, answer, submissionId, sessionId);
      } catch {
        try {
          await queueOfflineAttempt({ userId, sessionId, contentVersionId: item.versionId, clientSubmissionId: submissionId, answer });
          setQueuedOffline((current) => ({ ...current, [item.id]: true }));
          window.dispatchEvent(new Event("nursequest:offline-attempt-queued"));
          setAttemptFeedback((current) => ({ ...current, [item.id]: "" }));
          setErrors((current) => ({ ...current, [item.id]: "" }));
        } catch (reason) {
          setErrors((current) => ({ ...current, [item.id]: reason instanceof Error ? reason.message : "We could not confirm or save this answer. Keep the quest open and retry when connected." }));
        }
        return;
      }
      if (!result.ok) {
        setErrors((current) => ({ ...current, [item.id]: result.error }));
        return;
      }
      if (bossBattle && !result.isCorrect) {
        setAttemptFeedback((current) => ({ ...current, [item.id]: "Not quite. Review the question and try again. Incorrect boss battle attempts do not award XP." }));
        setNoriMessage("Not quite—and that is part of learning. Revisit the patient information, identify the key clinical clue, and try again.");
        setNoriMood("concerned");
        setNoriEvent(crypto.randomUUID());
        return;
      }
      setAttemptFeedback((current) => ({ ...current, [item.id]: "" }));
      const nextResults = {
        ...resultsRef.current,
        [item.id]: { isCorrect: result.isCorrect, xpAwarded: result.xpAwarded },
      };
      resultsRef.current = nextResults;
      setResults(nextResults);
      setNoriMessage(result.isCorrect
        ? "Well done! Your answer is correct. Read the rationale to understand why this is the safest choice."
        : "Not quite. That is an opportunity to learn. Read the explanation, identify the missed clue, and carry that lesson forward.");
      setNoriMood(result.isCorrect ? "celebrating" : "concerned");
      setNoriEvent(crypto.randomUUID());
      const requiredQuestions = items.filter((candidate) => candidate.itemType === "question" && candidate.isRequired);
      if (requiredQuestions.length > 0 && requiredQuestions.every((candidate) => Boolean(nextResults[candidate.id]))) {
        await finalizeSession(sessionId);
      }
    });
  }

  function requestNoriHint() {
    const target = items.find((item) => item.itemType === "question" && !results[item.id] && !queuedOffline[item.id]);
    const format = target?.content.question_format;
    const hint = format === "calculation"
      ? "Check the unit requested and write down the known values before choosing the operation."
      : format === "matching"
        ? "Work through one pair at a time. Match each term to the description that uniquely defines it."
        : format === "ordering"
          ? "Think about what must happen first to keep the patient safe, then follow the sequence asked for."
          : format === "image_identification"
            ? "Inspect the visible features carefully and compare them with exactly what the prompt asks you to identify."
            : format === "multiple_select"
              ? "Evaluate every option independently. More than one option may be appropriate, so do not stop at the first plausible choice."
              : "Return to the patient details. Identify the most important clue, then eliminate options that do not address it.";
    setNoriMessage(hint);
    setNoriMood("thinking");
    setNoriEvent(crypto.randomUUID());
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

  if (sessionLoading) return <div className="map-preparing"><h2>{mode === "review" ? "Preparing your review…" : "Preparing your quest…"}</h2><p>Restoring your learning session.</p></div>;
  if (sessionError && !sessionId) return <div className="map-preparing"><h2>{mode === "review" ? "Review unavailable" : "Quest unavailable"}</h2><p role="alert">{sessionError}</p></div>;
  if (!items.length) {
    return <div className="map-preparing"><h2>Learning content is being prepared.</h2><p>This quest has no published lesson or question items yet.</p></div>;
  }

  return (
    <div className="quest-player">
      <NoriCompanion
        message={completionMessage ? "Quest complete! You have finished this challenge. Take a moment to reflect on what you learned." : noriMessage}
        mood={completionMessage ? "celebrating" : noriMood}
        eventKey={noriEvent}
        showControls
        onHintRequest={requestNoriHint}
      />
      {bossBattle && mode === "quest" && (
        <section className="boss-battle-banner" aria-label="Boss battle progress">
          <p className="eyebrow">FINAL CHALLENGE · BOSS BATTLE</p>
          <h2>Defeat the challenge</h2>
          <p>Answer every required question correctly to complete this battle. You can retry incorrect answers; incorrect attempts earn no XP.</p>
          <div className="boss-progress-track" role="progressbar" aria-label="Boss battle progress" aria-valuemin={0} aria-valuemax={requiredQuestionCount} aria-valuenow={bossCompletedCount}>
            <span style={{ width: requiredQuestionCount ? ((bossCompletedCount / requiredQuestionCount) * 100) + "%" : "0%" }} />
          </div>
          <strong>{bossCompletedCount} / {requiredQuestionCount} questions cleared</strong>
        </section>
      )}
      {questionItems.length > 0 && (
        <section className="quest-progress-overview" aria-label="Question progress">
          <div><span>{mode === "review" ? "RECALL CHECK" : "QUEST PROGRESS"}</span><strong>{answeredQuestionCount} of {questionItems.length} questions answered</strong></div>
          <div className="quest-progress-track" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={questionItems.length} aria-valuenow={answeredQuestionCount}>
            <span style={{ width: questionProgressPercent + "%" }} />
          </div>
        </section>
      )}
      {completionMessage && <div className="answer-feedback correct" role="status"><strong>{mode === "review" ? "Review complete" : bossBattle ? "Boss defeated" : "Quest progress"}</strong><p>{completionMessage}</p></div>}
      {sessionError && <p className="form-error" role="alert">{sessionError}</p>}
      {items.map((item, index) => {
        const content = item.content;
        const result = results[item.id];
        const format = content.question_format;
        const options = content.options ?? (format === "true_false" ? [{ id: "true", text: "True" }, { id: "false", text: "False" }] : []);
        const selected = answers[item.id] ?? (format === "ordering" ? (content.items ?? []).map((entry) => entry.id) : undefined);
        const locked = Boolean(result) || Boolean(queuedOffline[item.id]) || pending;
        const matchingComplete = format !== "matching" || Boolean(content.left_items?.length) && (content.left_items ?? []).every((entry) => {
          const mapping = selected && !Array.isArray(selected) && typeof selected === "object" ? selected as Record<string, string> : {};
          return Boolean(mapping[entry.id]);
        });
        const supported = ["mcq", "true_false", "multiple_select", "matching", "ordering", "calculation", "image_identification"].includes(format ?? "") && (format !== "image_identification" || Boolean(content.image));
        return (
          <article className="player-item" key={item.id}>
            <span className="map-index">{mode === "review" ? "SPACED REVIEW" : item.itemType === "lesson" ? "LEARN" : `QUESTION ${questionItems.findIndex((question) => question.id === item.id) + 1} OF ${questionItems.length}`}</span>
            {item.itemType === "clinical_case" ? (
              <section className="clinical-case-brief" aria-labelledby={"case-title-" + item.id}>
                <h2 id={"case-title-" + item.id}>{content.title ?? "Clinical case"}</h2>
                {content.case_summary && <p className="player-body">{content.case_summary}</p>}
                {content.patient_context && <section className="lesson-section"><h3>Patient context</h3><p>{content.patient_context}</p></section>}
                {content.presenting_concern && <section className="lesson-section"><h3>Presenting concern</h3><p>{content.presenting_concern}</p></section>}
                {content.history && content.history.length > 0 && <section className="lesson-section"><h3>Relevant history</h3><ul>{content.history.map((entry, entryIndex) => <li key={entryIndex}>{entry}</li>)}</ul></section>}
                {content.assessment_findings && content.assessment_findings.length > 0 && <section className="lesson-section"><h3>Available assessment findings</h3><dl className="case-findings">{content.assessment_findings.map((finding, findingIndex) => <div key={findingIndex}><dt>{finding.label}</dt><dd>{finding.value}</dd></div>)}</dl></section>}
                {content.case_safety_note && <p className="player-safety-note">{content.case_safety_note}</p>}
              </section>
            ) : item.itemType === "lesson" ? (
              <>
                <h2>{content.title ?? content.heading ?? "Lesson"}</h2>
                {content.body && <p className="player-body">{content.body}</p>}
                {content.sections?.map((section, sectionIndex) => (
                  <section className="lesson-section" key={sectionIndex}>
                    {section.heading && <h3>{section.heading}</h3>}
                    {section.body && <p>{section.body}</p>}
                  </section>
                ))}
                {mode === "quest" && <OfflineSaveButton lesson={{
                  id: item.versionId,
                  slug: item.slug,
                  title: content.title ?? content.heading ?? "Nursing lesson",
                  body: content.body,
                  sections: content.sections,
                }} />}
              </>
            ) : (
              <>
                <h2>{content.prompt ?? "Question"}</h2>
                {format === "image_identification" && content.image && (
                  <figure className="identification-image">
                    <Image src={content.image.url} alt={content.image.alt_text} width={1200} height={800} unoptimized sizes="(max-width: 700px) 100vw, 700px" />
                    <figcaption>
                      Source: {content.image.source} · Licence: {content.image.license}
                      {content.image.attribution ? " · " + content.image.attribution : ""}
                    </figcaption>
                  </figure>
                )}
                {!supported ? (
                  <p className="player-limitation">This question format is not enabled yet. It will become available after its dedicated interaction and evaluator have been implemented and tested.</p>
                ) : (
                  <>
                    {format === "mcq" || format === "true_false" || format === "image_identification" ? (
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

                    {!result && !queuedOffline[item.id] && <button className="primary-button" type="button" onClick={() => submit(item)} disabled={pending || !sessionId || !hasAnswer(selected) || !matchingComplete}>{pending ? "Checking…" : bossBattle ? "Submit challenge answer" : "Check answer"}</button>}
                    {queuedOffline[item.id] && <div className="answer-feedback queued" role="status"><strong>Saved on this device</strong><p>Your answer is waiting for a connection. NurseQuest will check it against the server answer key and award any XP only after synchronization. Keep this device and sign in to the same account.</p></div>}
                    {attemptFeedback[item.id] && <div className="answer-feedback incorrect" role="status"><strong>Try again</strong><p>{attemptFeedback[item.id]}</p></div>}
                    {errors[item.id] && <p className="form-error" role="alert">{errors[item.id]}</p>}
                    {result && (
                      <div className={result.isCorrect ? "answer-feedback correct" : "answer-feedback incorrect"} role="status">
                        <strong>{result.isCorrect ? "Correct!" : "Not quite."}</strong>
                        <p>{content.explanation ?? "Review the lesson and try another question."}</p>
                        <span>{result.xpAwarded > 0 ? `+${result.xpAwarded} XP awarded` : mode === "review" ? "Review answer recorded." : "This question was already completed in your resumed session."}</span>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
            <ReportContentForm contentVersionId={item.versionId} />
          </article>
        );
      })}
      <p className="player-safety-note">NurseQuest supports learning. It does not certify clinical competence or replace supervision, professional judgement or local clinical protocols.</p>
    </div>
  );
}
