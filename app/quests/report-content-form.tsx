"use client";

import { useState, useTransition, type FormEvent } from "react";
import { reportClinicalContentIssue, type ClinicalIssueCategory } from "./actions";

const categories: { value: ClinicalIssueCategory; label: string }[] = [
  { value: "clinical_accuracy", label: "Clinical accuracy or safety concern" },
  { value: "outdated_reference", label: "Outdated or incorrect reference" },
  { value: "unclear_explanation", label: "Unclear explanation" },
  { value: "answer_or_rationale", label: "Answer or rationale may be incorrect" },
  { value: "technical_issue", label: "Technical issue" },
  { value: "other", label: "Other" },
];

export default function ReportContentForm({ contentVersionId }: { contentVersionId: string }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<ClinicalIssueCategory>("clinical_accuracy");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [pending, startTransition] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    startTransition(async () => {
      const result = await reportClinicalContentIssue(contentVersionId, category, description);
      if (!result.ok) {
        setIsError(true);
        setMessage(result.error);
        return;
      }
      setIsError(false);
      setMessage("Thank you. Your report has been submitted for review.");
      setDescription("");
      setOpen(false);
    });
  }

  return (
    <div className="content-report">
      <button type="button" className="content-report-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        Report a content issue
      </button>
      {open && (
        <form className="content-report-form" onSubmit={submit}>
          <label>
            What is the issue?
            <select value={category} onChange={(event) => setCategory(event.target.value as ClinicalIssueCategory)} disabled={pending}>
              {categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Describe what you noticed
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} minLength={10} maxLength={4000} rows={4} required disabled={pending} placeholder="Explain what appears incorrect, unclear or unsafe. Do not include patient-identifying information." />
          </label>
          <p className="content-report-privacy">Reports are linked to this content version and your signed-in account. Never include patient names or identifying details.</p>
          {message && <p className={isError ? "form-error" : "form-success"} role="status">{message}</p>}
          <div className="content-report-actions">
            <button type="submit" className="primary-button" disabled={pending || description.trim().length < 10}>{pending ? "Submitting…" : "Submit report"}</button>
            <button type="button" className="secondary-button" onClick={() => setOpen(false)} disabled={pending}>Cancel</button>
          </div>
        </form>
      )}
      {!open && message && <p className={isError ? "form-error" : "form-success"} role="status">{message}</p>}
    </div>
  );
}
