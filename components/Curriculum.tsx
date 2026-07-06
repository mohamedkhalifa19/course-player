"use client";

import { useEffect, useRef, useState } from "react";
import { Lesson, Section } from "@/data/course";
import { File, FileText, Lock } from "lucide-react";

interface CurriculumProps {
  sections: Section[];
  activeLessonId: string;
  completedIds: Set<string>;
  onSelectVideo: (lesson: Lesson) => void;
  onOpenPdf: (lesson: Lesson) => void;
  onOpenExam: (lesson: Lesson) => void;
  onProgress: (pct: number) => void;
}

function LessonIcon({ type }: { type: Lesson["type"] }) {
  if (type === "pdf") {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M3 1.5h5l3 3v8H3v-11z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "exam") {
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M2 3h10M2 7h10M2 11h6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M4 2.5l8 4.5-8 4.5v-9z" fill="currentColor" />
    </svg>
  );
}

/** Progress header: a filling track with a "You are here" avatar marker,
 *  matching the reference — sits above the week accordion. */
function ProgressTrack({ pct }: { pct: number }) {
  const percent = Math.round(pct * 100);
  return (
    <div className="mb-5">
      <div className="relative pt-6">
        <div
          className="absolute -top-1 flex -translate-x-1/2 flex-col items-center transition-[left] duration-150 ease-linear"
          style={{ left: `${percent}%` }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-panel bg-teal text-[9px] font-semibold text-paper shadow">
            You
          </span>
          <span className="mt-4 font-mono text-[11px] text-teal">
            {percent}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-teal transition-[width] duration-150 ease-linear"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Curriculum({
  sections,
  activeLessonId,
  completedIds,
  onSelectVideo,
  onOpenPdf,
  onOpenExam,
  onProgress,
}: CurriculumProps) {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set([...sections.map((section) => section.id)]),
  );
  const [pct, setPct] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const viewportLine = window.innerHeight * 0.4;
      const total = rect.height;
      const scrolledPast = viewportLine - rect.top;
      const value =
        total > 0 ? Math.min(1, Math.max(0, scrolledPast / total)) : 0;
      setPct(value);
      onProgress(value);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [onProgress]);

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.type === "pdf") onOpenPdf(lesson);
    else if (lesson.type === "exam") onOpenExam(lesson);
    else onSelectVideo(lesson);
  };

  return (
    <section id="curriculum" className="scroll-mt-24 rounded-lg   bg-panel p-4">
      <h2 className="mb-4 font-display text-base font-semibold text-ink">
        Topics for This Course
      </h2>

      <ProgressTrack pct={pct} />

      <div ref={containerRef} className="space-y-2">
        {sections.map((section) => {
          const isOpen = openSections.has(section.id);
          return (
            <div
              key={section.id}
              className="overflow-hidden rounded-lg border border-line bg-white/50"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="focus-ring flex w-full flex-col items-start px-4 py-3 text-left"
                aria-expanded={isOpen}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-medium text-ink">{section.title}</span>
                  <span className="font-mono text-xs text-ink/50">
                    {isOpen ? "–" : "+"}
                  </span>
                </div>
                {section.description && (
                  <span className="mt-1 text-sm text-ink/50">
                    {section.description}
                  </span>
                )}
              </button>

              {isOpen && (
                <ul className="border-t border-line">
                  {section.lessons.map((lesson) => {
                    const isActive = lesson.id === activeLessonId;
                    const isDone = completedIds.has(lesson.id);
                    return (
                      <li
                        key={lesson.id}
                        className="border-b border-line last:border-b-0"
                      >
                        <button
                          onClick={() => handleLessonClick(lesson)}
                          className={`focus-ring flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition hover:bg-teal/5 ${
                            isActive ? "bg-gold/10" : ""
                          }`}
                        >
                          <span className="flex items-center gap-2 text-ink/80">
                            <span
                              className={isDone ? "text-teal" : "text-ink/40"}
                            >
                              <FileText className="h-3.5 w-3.5 text-ink/30" />{" "}
                            </span>
                            {lesson.title}
                          </span>

                          <span className="flex items-center gap-2">
                            {lesson.type === "exam" ? (
                              <div className="flex flex-col items-end gap-2 p">
                                {/* Questions Badge */}
                                <div className="inline-flex items-center rounded bg-[#e8f7f4] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#49a895]">
                                  {lesson.meta?.split("-")[0]}
                                </div>

                                {/* Minutes Badge */}
                                <div className="inline-flex items-center rounded bg-[#fff0f2] px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#eb6b7c]">
                                  {lesson.meta?.split("-")[1]}
                                </div>
                              </div>
                            ) : (
                              <span
                                className={`whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${""}`}
                              >
                                <Lock className="h-3.5 w-3.5 text-ink/30" />
                              </span>
                            )}
                            {lesson.locked && (
                              <Lock className="h-3.5 w-3.5 text-ink/30" />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
