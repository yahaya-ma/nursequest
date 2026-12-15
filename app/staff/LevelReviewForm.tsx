"use client";

import { recordLevelReviewAction } from "./actions";

export type LevelReviewItem = {
  versionId: string;
  versionNumber: number;
  itemSlug: string;
  itemType: string;
  questTitle: string;
  questSortOrder: number;
  itemSortOrder: number;
  contentJson: Record<string, unknown>;
  rationale: string;
  answerKey: unknown;
  scoringRules: unknown;
  references: {
    title: string;
    issuing_organization: string;
    jurisdiction: string;
    source_url: string;
    publication_date: string | null;
    updated_date: string | null;
    notes: string;
  }[];
  requiredReviews: number;
};

function renderContent(item: LevelReviewItem) {
  const content = item.contentJson;
  return (
    <>
      {typeof content.prompt === "string" ? <p><strong>{content.prompt}</strong></p> : null}
      {typeof content.title === "string" ? <h4>{content.title}</h4> : null}
      {typeof content.scenario_title === "string" ? <p><strong>Scenario:</strong> {content.scenario_title}</p> : null}
      {typeof content.body === "string" ? <p>{content.body}</p> : null}
      {Array.isArray(content.options) ? <ol>{content.options.map((option, index) => {
        const value = option && typeof option === "object" ? option as Record<string, unknown> : {};
        return <li key={String(value.id ?? index)}>{String(value.text ?? value.id ?? "")}</li>;
      })}</ol> : null}
      {Array.isArray(content.items) ? <ol>{content.items.map((entry, index) => {
        const value = entry && typeof entry === "object" ? entry as Record<string, unknown> : {};
        return <li key={String(value.id ?? index)}>{String(value.text ?? value.id ?? "")}</li>;
      })}</ol> : null}
      {typeof content.explanation === "string" ? <p><strong>Prepared explanation:</strong> {content.explanation}</p> : null}
      {typeof content.unit === "string" ? <p><strong>Required unit:</strong> {content.unit}</p> : null}
      <details className="review-packet">
        <summary>View complete submitted content and protected answer</summary>
        <h4>Complete learner-facing content</h4>
        <pre>{JSON.stringify(content, null, 2)}</pre>
        {item.answerKey !== null && item.answerKey !== undefined ? <>
          <h4>Proposed answer — confidential reviewer material</h4>
          <pre>{JSON.stringify(item.answerKey, null, 2)}</pre>
          <h4>Scoring rules</h4>
          <pre>{JSON.stringify(item.scoringRules, null, 2)}</pre>
        </> : <p className="muted">No private answer key is attached.</p>}
      </details>
      <details className="review-packet">
        <summary>Clinical rationale and source evidence</summary>
        <h4>Clinical rationale</h4>
        <p>{item.rationale}</p>
        <h4>Clinical references</h4>
        {item.references.map((reference, index) => (
          <p key={index}>
            <strong>{reference.title}</strong> · {reference.issuing_organization} · {reference.jurisdiction}
            {reference.publication_date ? " · Published " + reference.publication_date : " · Publication date not supplied"}
            {reference.updated_date ? " · Updated " + reference.updated_date : null}
            <br />
            <a href={reference.source_url} target="_blank" rel="noreferrer">{reference.source_url}</a>
            {reference.notes ? <span className="muted">Source notes: {reference.notes}</span> : null}
          </p>
        ))}
      </details>
    </>
  );
}

export default function LevelReviewForm({
  levelId,
  levelTitle,
  regionTitle,
  items,
  alreadyReviewedCount,
}: {
  levelId: string;
  levelTitle: string;
  regionTitle: string;
  items: LevelReviewItem[];
  alreadyReviewedCount: number;
}) {
  return (
    <article className="staff-card staff-card-wide level-review-group">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{regionTitle}</p>
          <h3>{levelTitle}</h3>
          <p className="muted">
            {items.length} item{items.length === 1 ? "" : "s"} awaiting your review
            {alreadyReviewedCount ? " · " + alreadyReviewedCount + " already reviewed by you" : ""}
          </p>
        </div>
      </div>
      <p className="muted">
        Review the lesson, questions and case decisions below. Choose a finding for every item, add comments only where useful, then submit the entire level once.
        Your submission is saved together; if any item fails validation, none of the level decisions are recorded.
      </p>
      <form action={recordLevelReviewAction} className="staff-form level-review-form">
        <input type="hidden" name="levelId" value={levelId} />
        <label>Your professional designation
          <select name="reviewerDesignation" required defaultValue="">
            <option value="" disabled>Select your designation</option>
            <option value="RN">Registered Nurse (RN)</option>
            <option value="RM">Registered Midwife (RM)</option>
            <option value="RN, RM">Registered Nurse and Midwife (RN, RM)</option>
            <option value="BNSc">Bachelor of Nursing Science (BNSc)</option>
            <option value="MSc Nursing">MSc Nursing</option>
            <option value="PhD Nursing">PhD Nursing</option>
            <option value="Other qualified designation">Other qualified designation</option>
          </select>
        </label>
        <p className="muted">This is a professional designation declaration, not credential verification. Reviewer access must be granted only after the project owner verifies registration, qualifications and consent.</p>
        {items.map((item, index) => (
          <section className="staff-review-card level-review-item" key={item.versionId}>
            <input type="hidden" name="versionId" value={item.versionId} />
            <input type="hidden" name={"itemType_" + item.versionId} value={item.itemType} />
            <div>
              <span className="mission-status">ITEM {index + 1} OF {items.length}</span>
              <h4>{item.itemSlug} · v{item.versionNumber}</h4>
              <p className="muted">{item.itemType.replaceAll("_", " ")} · {item.questTitle} · {item.requiredReviews} independent approval(s) required</p>
              <div className="review-content">{renderContent(item)}</div>
            </div>
            {item.itemType === "question" ? (
              <label>Assessment
                <select name={"assessment_" + item.versionId} required defaultValue="">
                  <option value="" disabled>Select your finding</option>
                  <option value="correct">Correct — no change needed</option>
                  <option value="needs_correction">Needs correction</option>
                  <option value="remove">Remove this question</option>
                </select>
              </label>
            ) : (
              <label>Content decision
                <select name={"decision_" + item.versionId} required defaultValue="">
                  <option value="" disabled>Select your finding</option>
                  <option value="approved">Accept this content</option>
                  <option value="changes_requested">Request changes</option>
                  <option value="rejected">Reject this content</option>
                </select>
              </label>
            )}
            <details className="review-packet">
              <summary>Add a comment, correction or evidence (optional unless requesting changes)</summary>
              <label>Comment / issue
                <textarea name={"comment_" + item.versionId} rows={2} maxLength={4000} placeholder="Point to the exact statement, option, clinical issue or omission." />
              </label>
              <label>Suggested correction
                <textarea name={"correction_" + item.versionId} rows={2} maxLength={8000} placeholder="Provide replacement wording only when a change is needed." />
              </label>
              <label>Evidence / source / policy
                <textarea name={"evidence_" + item.versionId} rows={2} maxLength={4000} placeholder="Source title, section/page, guideline or facility SOP." />
              </label>
            </details>
            {item.itemType === "question" && item.contentJson.question_format === "calculation" ? (
              <label>Independent calculation working (required for calculation questions)
                <textarea name={"calculation_" + item.versionId} rows={3} maxLength={4000} required placeholder="Show your independent formula, conversions, working, units and rounding." />
              </label>
            ) : null}
          </section>
        ))}
        <label>Overall level comment (optional)
          <textarea name="levelComment" rows={3} maxLength={4000} placeholder="Add one general comment for the editor. Item-specific comments are already attached to their questions above." />
        </label>
        <button className="primary-button" type="submit">Submit review for this entire level ({items.length} items)</button>
      </form>
    </article>
  );
}
