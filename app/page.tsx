"use client";

import { useCallback, useState } from "react";
import VideoPlayer from "@/components/VideoPlayer";
import CourseHeader from "@/components/CourseHeader";
import CourseMaterials from "@/components/CourseMaterials";
import Curriculum from "@/components/Curriculum";
import Comments from "@/components/Comments";
import QuestionModal from "@/components/QuestionModal";
import LeaderboardModal from "@/components/LeaderboardModal";
import PdfModal from "@/components/PdfModal";
import ExamModal from "@/components/ExamModal";
import {
  course,
  sections,
  comments as initialComments,
  leaderboard,
  Lesson,
  Comment,
} from "@/data/course";

type ModalKind = "question" | "leaderboard" | "pdf" | "exam" | null;

export default function Home() {
  const [isWide, setIsWide] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState(
    sections[0].lessons[0].id,
  );
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [comments, setComments] = useState<Comment[]>(initialComments);

  // Ask-a-question draft lives here so it survives a failed submit / reopen.
  const [questionDraft, setQuestionDraft] = useState("");

  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [modalLesson, setModalLesson] = useState<Lesson | null>(null);

  const closeModal = () => setActiveModal(null);

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleProgress = useCallback(() => {}, []);

  const activeLesson =
    sections.flatMap((s) => s.lessons).find((l) => l.id === activeLessonId) ??
    sections[0].lessons[0];

  const handleOpenPdf = (lesson: Lesson) => {
    setModalLesson(lesson);
    setActiveModal("pdf");
  };

  const handleOpenExam = (lesson: Lesson) => {
    setModalLesson(lesson);
    setActiveModal("exam");
  };

  const handleExamComplete = (lessonId: string) => {
    setCompletedIds((prev) => new Set(prev).add(lessonId));
  };

  const handleQuestionSubmitted = () => {
    setQuestionDraft("");
    closeModal();
  };

  const handleAddComment = (body: string) => {
    setComments((prev) => [
      { id: `c${prev.length + 1}`, name: "You", date: "Just now", body },
      ...prev,
    ]);
  };

  return (
    <>
      <main className="min-h-screen bg-panel pb-16 hidden md:block">
        <div className="mx-auto max-w-6xl px-4 pt-6 md:px-8">
          <div
            className={`grid gap-8 transition-all duration-300 ${
              isWide ? "grid-cols-1" : "md:grid-cols-[2fr_1fr]"
            }`}
          >
            {/* Main column: Header → Video → Course Materials → Comments */}
            <div>
              <CourseHeader title={course.title} />

              <VideoPlayer
                title={course.videoTitle}
                isWide={isWide}
                onToggleWide={() => setIsWide((w) => !w)}
                activeLessonTitle={activeLesson.title}
                onGoToCurriculum={() => scrollToId("curriculum")}
                onGoToComments={() => scrollToId("comments")}
                onOpenQuestion={() => setActiveModal("question")}
                onOpenLeaderboard={() => setActiveModal("leaderboard")}
              />

              <div className="mt-6">
                <CourseMaterials
                  instructor={course.instructor}
                  duration={course.duration}
                  lessons={course.lessons}
                  enrolled={course.enrolled}
                  language={course.language}
                />
              </div>

              <div className="mt-8">
                <Comments comments={comments} onSubmit={handleAddComment} />
              </div>
            </div>

            {/* Side rail: Weeks / curriculum — exam & pdf lessons and the
              leaderboard are reached from here (and the header icon). */}
            <aside className="space-y-4 md:sticky md:top-6 md:self-start">
              <Curriculum
                sections={sections}
                activeLessonId={activeLessonId}
                completedIds={completedIds}
                onSelectVideo={(lesson) => setActiveLessonId(lesson.id)}
                onOpenPdf={handleOpenPdf}
                onOpenExam={handleOpenExam}
                onProgress={handleProgress}
              />
            </aside>
          </div>
        </div>

        <QuestionModal
          isOpen={activeModal === "question"}
          onClose={closeModal}
          draft={questionDraft}
          onDraftChange={setQuestionDraft}
          onSubmitted={handleQuestionSubmitted}
        />
        <LeaderboardModal
          isOpen={activeModal === "leaderboard"}
          onClose={closeModal}
          courseTitle={course.title}
          entries={leaderboard}
        />
        <PdfModal
          isOpen={activeModal === "pdf"}
          onClose={closeModal}
          lesson={modalLesson}
        />
        <ExamModal
          isOpen={activeModal === "exam"}
          onClose={closeModal}
          lesson={modalLesson}
          onComplete={handleExamComplete}
        />
      </main>{" "}
      <main className="min-h-screen bg-panel pb-16 block md:hidden">
        <div className="mx-auto max-w-6xl px-4 pt-6 md:px-8">
          <div
            className={`grid gap-8 transition-all duration-300 ${
              isWide ? "grid-cols-1" : "md:grid-cols-[2fr_1fr]"
            }`}
          >
            {/* Main column: Header → Video → Course Materials → Comments */}
            <div>
              <CourseHeader title={course.title} />

              <VideoPlayer
                title={course.videoTitle}
                isWide={isWide}
                onToggleWide={() => setIsWide((w) => !w)}
                activeLessonTitle={activeLesson.title}
                onGoToCurriculum={() => scrollToId("curriculum")}
                onGoToComments={() => scrollToId("comments")}
                onOpenQuestion={() => setActiveModal("question")}
                onOpenLeaderboard={() => setActiveModal("leaderboard")}
              />

              <div className="mt-6">
                <CourseMaterials
                  instructor={course.instructor}
                  duration={course.duration}
                  lessons={course.lessons}
                  enrolled={course.enrolled}
                  language={course.language}
                />
              </div>
            </div>

            {/* Side rail: Weeks / curriculum — exam & pdf lessons and the
              leaderboard are reached from here (and the header icon). */}
            <aside className="space-y-4 md:sticky md:top-6 md:self-start">
              <Curriculum
                sections={sections}
                activeLessonId={activeLessonId}
                completedIds={completedIds}
                onSelectVideo={(lesson) => setActiveLessonId(lesson.id)}
                onOpenPdf={handleOpenPdf}
                onOpenExam={handleOpenExam}
                onProgress={handleProgress}
              />
            </aside>
          </div>
        </div>

        <QuestionModal
          isOpen={activeModal === "question"}
          onClose={closeModal}
          draft={questionDraft}
          onDraftChange={setQuestionDraft}
          onSubmitted={handleQuestionSubmitted}
        />
        <LeaderboardModal
          isOpen={activeModal === "leaderboard"}
          onClose={closeModal}
          courseTitle={course.title}
          entries={leaderboard}
        />
        <PdfModal
          isOpen={activeModal === "pdf"}
          onClose={closeModal}
          lesson={modalLesson}
        />
        <ExamModal
          isOpen={activeModal === "exam"}
          onClose={closeModal}
          lesson={modalLesson}
          onComplete={handleExamComplete}
        />
        <div className="mt-8 p-4">
          <Comments comments={comments} onSubmit={handleAddComment} />
        </div>
      </main>
    </>
  );
}
