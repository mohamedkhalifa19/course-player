export type LessonType = "video" | "pdf" | "exam";

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  meta?: string; // e.g. "10 minutes" or "9 questions"
  metaTone?: "info" | "warning"; // added: explicit styling instead of guessing from text
  locked?: boolean; // added: drives the padlock icon
  fileUrl?: string; // for pdf
}
export interface Section {
  id: string;
  title: string;
  description?: string; // e.g. "Advanced story telling techniques for writers: Personas, Characters & Plots"
  lessons: Lesson[];
}

export interface Comment {
  id: string;
  name: string;
  date: string;
  body: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
}

export const course = {
  title: "Starting SEO as your Home Based Business",
  instructor: "Edward Norton",
  duration: "3 weeks",
  lessons: 8,
  enrolled: 65,
  language: "English",
  videoTitle: "Introduction — Why SEO, Why Now",
  posterAlt: "Instructor recording the course introduction",
};

export const sections: Section[] = [
  {
    id: "week-1-4",
    title: "Week 1–4 · Course Introduction",
    lessons: [
      { id: "l-intro", title: "Introduction", type: "video", meta: "8:05" },
      {
        id: "l-overview",
        title: "Course Overview",
        type: "video",
        meta: "6:40",
      },
      {
        id: "l-overview-quiz",
        title: "Course Overview",
        type: "exam",
        meta: "9 questions-10 minutes",
      },
      {
        id: "l-exercise",
        title: "Course Exercise / Reference Files",
        type: "pdf",
        fileUrl: "/sample.pdf",
      },
      {
        id: "l-code-editor",
        title: "Code Editor Installation (Optional)",
        type: "video",
        meta: "4:12",
      },
      {
        id: "l-embed-php",
        title: "Embedding PHP in HTML",
        type: "video",
        meta: "11:30",
      },
    ],
  },
  {
    id: "week-5-8",
    title: "Week 5–8 · JavaScript Language Basics",
    lessons: [
      {
        id: "l-defining-functions",
        title: "Defining Functions",
        type: "video",
        meta: "7:22",
      },
      {
        id: "l-function-params",
        title: "Function Parameters",
        type: "video",
        meta: "5:58",
      },
      {
        id: "l-return-values",
        title: "Return Values from Functions",
        type: "exam",
        meta: "9 questions-15 minutes",
      },
      {
        id: "l-global-scope",
        title: "Global Variable and Scope",
        type: "video",
        meta: "6:10",
      },
      {
        id: "l-const",
        title: "Never Way of Creating a Constant",
        type: "video",
        meta: "4:45",
      },
      { id: "l-constants", title: "Constants", type: "video", meta: "3:30" },
    ],
  },
  {
    id: "week-5-8 2 ",
    title: "Week 5–8 · JavaScript Language Basics",
    lessons: [
      {
        id: "l-defining-functions",
        title: "Defining Functions",
        type: "video",
        meta: "7:22",
      },
      {
        id: "l-function-params",
        title: "Function Parameters",
        type: "video",
        meta: "5:58",
      },
      {
        id: "l-return-values",
        title: "Return Values from Functions",
        type: "exam",
        meta: "9 questions-15 minutes",
      },
      {
        id: "l-global-scope",
        title: "Global Variable and Scope",
        type: "video",
        meta: "6:10",
      },
      {
        id: "l-const",
        title: "Never Way of Creating a Constant",
        type: "video",
        meta: "4:45",
      },
      { id: "l-constants", title: "Constants", type: "video", meta: "3:30" },
    ],
  },
];

export const allLessonIds: string[] = sections.flatMap((s) =>
  s.lessons.map((l) => l.id),
);

export const comments: Comment[] = [
  {
    id: "c1",
    name: "Marcus Webb",
    date: "Oct 15, 2021",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "c2",
    name: "Marcus Webb",
    date: "Oct 15, 2021",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: "c3",
    name: "Marcus Webb",
    date: "Oct 15, 2021",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, name: "Salma Shaheen", points: 980 },
  { rank: 2, name: "Omar Farouk", points: 915 },
  { rank: 3, name: "Layla Hassan", points: 860 },
  { rank: 4, name: "Youssef Adel", points: 790 },
  { rank: 5, name: "Nourhan Tarek", points: 742 },
];
