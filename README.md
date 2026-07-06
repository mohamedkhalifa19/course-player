# Course Player — Next.js

Implements the course player spec: sticky/maximizable video, wide-mode toggle,
scroll-synced progress inside the curriculum, PDF/Exam popups, an icon row
replacing social icons (Curriculum / Comments / Ask Question / Leaderboard),
and a session-persisted "Ask a Question" draft. Set in Cairo throughout.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Layout

- **Main column:** Header → Video Player → Course Materials → Comments.
- **Side rail:** Weeks/curriculum (with the "You are here" progress track on
  top), plus a Leaderboard entry point. Exam and PDF lessons open their
  popups directly from the week list.
- Toggling **Wide** on the player collapses the grid to one column, so the
  side rail moves below the main content instead of beside it.

## Where things live

- `app/page.tsx` — page composition and shared state (active lesson, modal,
  question draft).
- `components/VideoPlayer.tsx` — sticky-on-scroll (mobile), Maximize
  (fullscreen), and the desktop Wide toggle.
- `components/Curriculum.tsx` — the "You are here" progress track (driven by
  scroll position) plus the week accordion; routes PDF/Exam lessons to their
  modals.
- `components/QuestionModal.tsx` — draft text is lifted to `page.tsx`, so if
  validation fails and the modal is reopened later in the session, the
  last-written text is exactly as left.
- `components/PdfModal.tsx` / `ExamModal.tsx` — sized-to-viewport popups;
  submitting the exam saves progress via `onComplete` even though the popup
  then closes.
- `data/course.ts` — all course content (materials, curriculum, comments,
  leaderboard). Swap in real data/API calls here.

## Font

Cairo is self-hosted via `@fontsource/cairo` (imported in `app/layout.tsx`),
so there's no runtime dependency on Google Fonts or any external network call.

## Notes

- Fullscreen ("Maximize") uses the standard Fullscreen API and fails silently
  where unsupported/blocked (e.g. iOS Safari, rotation-locked devices) rather
  than throwing.
- The video is a styled placeholder (no real media) — swap the gradient block
  in `VideoPlayer.tsx` for a `<video>` element with your source when ready.

