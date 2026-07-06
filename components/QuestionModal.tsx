"use client";

import { useState } from "react";
import Modal from "./Modal";

interface QuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  draft: string;
  onDraftChange: (value: string) => void;
  onSubmitted: () => void;
}

export default function QuestionModal({
  isOpen,
  onClose,
  draft,
  onDraftChange,
  onSubmitted,
}: QuestionModalProps) {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!draft.trim()) {
      setError("Write your question before sending it.");
      return;
    }
    setSubmitting(true);
    setError(null);
    // Simulated network round-trip. On failure the draft is kept intact
    // so re-opening this modal shows exactly what was last written.
    setTimeout(() => {
      setSubmitting(false);
      const failed = draft.trim().length < 12;
      if (failed) {
        setError(
          "Couldn't send — add a bit more detail so the instructor can help (12+ characters)."
        );
        return;
      }
      onSubmitted();
      setError(null);
    }, 500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Ask a Question" widthClass="max-w-lg">
      <p className="text-sm text-ink/60">
        Your question goes to the instructor and the class discussion board.
      </p>
      <textarea
        value={draft}
        onChange={(e) => onDraftChange(e.target.value)}
        rows={5}
        placeholder="What would you like to ask?"
        className="focus-ring mt-3 w-full resize-none rounded-lg border border-line bg-white/60 p-3 text-sm text-ink placeholder:text-ink/40"
      />
      {error && (
        <p className="mt-2 rounded-md bg-rose/10 px-3 py-2 text-sm text-rose">
          {error}
        </p>
      )}
      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={onClose}
          className="focus-ring rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-wide text-ink/70 transition hover:bg-ink/5"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="focus-ring rounded-full bg-gold px-4 py-2 font-mono text-xs uppercase tracking-wide text-ink transition hover:bg-gold/90 disabled:opacity-60"
        >
          {submitting ? "Sending…" : "Send Question"}
        </button>
      </div>
    </Modal>
  );
}
