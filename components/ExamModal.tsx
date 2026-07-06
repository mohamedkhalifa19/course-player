"use client";

import { useEffect, useState } from "react";
import { Lesson } from "@/data/course";

interface ExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: Lesson | null;
  onComplete: (lessonId: string) => void;
}

interface Question {
  prompt: string;
  options: string[];
}

const QUESTIONS: Question[] = [
  {
    prompt:
      "Among the following states, which one has the oldest rock formations in the country?",
    options: ["Asam", "Bahar", "Kamaltake", "Utter Pardesh"],
  },
  {
    prompt: "Which tag is used to define the main heading of an HTML page?",
    options: ["<h1>", "<head>", "<title>", "<main>"],
  },
  {
    prompt: "What does SEO stand for?",
    options: [
      "Search Engine Optimization",
      "Site Element Order",
      "Search Element Options",
      "Structured Entry Output",
    ],
  },
  {
    prompt: "Which of these best improves on-page SEO?",
    options: [
      "Descriptive page titles and headings",
      "Hiding keywords in white text",
      "Duplicating content across pages",
      "Disabling meta descriptions",
    ],
  },
  {
    prompt: "A JavaScript variable declared with `const` can be...",
    options: [
      "Reassigned freely",
      "Never reassigned after its initial value",
      "Only used inside loops",
      "Only a number",
    ],
  },
];

const START_SECONDS = 9 * 60 + 32;

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m} : ${s}`;
}

export default function ExamModal({
  isOpen,
  onClose,
  lesson,
  onComplete,
}: ExamModalProps) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(START_SECONDS);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCurrent(0);
      setAnswers({});
      setSecondsLeft(START_SECONDS);
      setFinished(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || finished) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [isOpen, finished]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !lesson) return null;

  const question = QUESTIONS[current];
  const selected = answers[current];

  const handleSelect = (optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [current]: optionIndex }));
  };

  const handleSubmit = () => {
    setFinished(true);
    onComplete(lesson.id); // progress is saved even though the popup then closes
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />

      <div className="relative flex h-[85vh] w-full max-w-sm flex-col overflow-hidden rounded-2xl shadow-2xl">
        {/* Header: back, timer, question dots */}
        <div className="shrink-0 bg-gradient-to-b from-[#4a5bd6] to-[#5b6be0] px-5 pb-8 pt-5 text-white">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              aria-label="Close exam"
              className="focus-ring rounded-full p-1 text-white/90 transition hover:bg-white/10"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M12.5 4L6 10l6.5 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className="flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 font-mono text-xs font-semibold text-ink shadow">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <circle cx="6.5" cy="7" r="5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M6.5 4.2V7l2 1.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M4.7 1.3l-1 .9M8.3 1.3l1 .9" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
              </svg>
              {formatTime(secondsLeft)}
            </span>
            <span className="w-6" />
          </div>

          <div className="mt-6 flex items-center justify-center gap-2.5">
            {QUESTIONS.map((_, i) => {
              const isCurrent = i === current;
              const isAnswered = answers[i] !== undefined;
              return (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`focus-ring flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium transition ${
                    isCurrent
                      ? "border-white bg-white text-[#4a5bd6]"
                      : isAnswered
                      ? "border-white/80 bg-white/20 text-white"
                      : "border-white/50 text-white/80"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question card */}
        <div className="-mt-4 flex flex-1 flex-col overflow-y-auto rounded-t-2xl bg-white px-5 pt-6">
          {!finished ? (
            <>
              <p className="font-display text-lg font-bold text-ink">
                {current + 1}.
              </p>
              <p className="mt-1 text-base font-semibold leading-snug text-ink">
                {question.prompt}
              </p>

              <div className="mt-5 space-y-3 pb-4">
                {question.options.map((opt, i) => {
                  const isSelected = selected === i;
                  return (
                    <button
                      key={i}
                      onClick={() => handleSelect(i)}
                      className={`focus-ring flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        isSelected
                          ? "border-[#5b6be0] bg-[#5b6be0] text-white"
                          : "border-line text-ink hover:border-[#5b6be0]/50"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                          isSelected
                            ? "border-white bg-white/20"
                            : "border-line"
                        }`}
                      >
                        {isSelected && (
                          <span className="h-2 w-2 rounded-sm bg-white" />
                        )}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="sticky bottom-0 mt-auto flex gap-3 border-t border-line bg-white py-4">
                {current > 0 && (
                  <button
                    onClick={() => setCurrent((c) => c - 1)}
                    className="focus-ring flex-1 rounded-full border border-line py-2.5 font-mono text-xs uppercase tracking-wide text-ink/70 transition hover:bg-ink/5"
                  >
                    Back
                  </button>
                )}
                {current < QUESTIONS.length - 1 ? (
                  <button
                    onClick={() => setCurrent((c) => c + 1)}
                    disabled={selected === undefined}
                    className="focus-ring flex-1 rounded-full bg-[#5b6be0] py-2.5 font-mono text-xs uppercase tracking-wide text-white transition disabled:opacity-40"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={selected === undefined}
                    className="focus-ring flex-1 rounded-full bg-gold py-2.5 font-mono text-xs uppercase tracking-wide text-ink transition disabled:opacity-40"
                  >
                    Submit Exam
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 pb-6 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/15 text-teal">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                  <path
                    d="M5 13.5l5.5 5.5L21 8"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="font-display text-lg font-semibold text-ink">
                Answers saved
              </p>
              <p className="max-w-xs text-sm text-ink/60">
                Your course progress has been updated with this attempt.
              </p>
              <button
                onClick={onClose}
                className="focus-ring mt-2 rounded-full bg-[#5b6be0] px-6 py-2.5 font-mono text-xs uppercase tracking-wide text-white"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
