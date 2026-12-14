import type {
  ExamSummary,
  QuestionSummary,
  StudentSummary,
} from "@/types/domain";

/**
 * TEMPORARY PHASE 1 UI PLACEHOLDERS
 * Replace with Supabase admin queries in later phases.
 */
export const placeholderAdminExams: ExamSummary[] = [
  {
    id: "placeholder-admin-exam-1",
    title: "[Placeholder] FMGE Comprehensive Paper A",
    track: "FMGE",
    subject: "All 19 Medical Subjects",
    durationMinutes: 150,
    totalQuestions: 150,
    totalMarks: 150,
    negativeMarking: "0",
    status: "Published",
  },
  {
    id: "placeholder-admin-exam-2",
    title: "[Placeholder] NEET Biology High-Yield Module",
    track: "NEET",
    subject: "Botany & Zoology",
    durationMinutes: 90,
    totalQuestions: 90,
    totalMarks: 360,
    negativeMarking: "-1",
    status: "Draft",
  },
  {
    id: "placeholder-admin-exam-3",
    title: "[Placeholder] JEE Advanced Mechanics & Optics",
    track: "JEE",
    subject: "Physics",
    durationMinutes: 120,
    totalQuestions: 54,
    totalMarks: 180,
    negativeMarking: "Partial / -1",
    status: "Scheduled",
    scheduledAt: "Scheduled",
  },
];

export const placeholderQuestions: QuestionSummary[] = [
  {
    id: "placeholder-q-1",
    stem: "[Placeholder] Identify the nerve most commonly injured in a mid-shaft humeral fracture.",
    track: "FMGE",
    subject: "Anatomy",
    topic: "Upper Limb",
    difficulty: "Medium",
    type: "Single Choice",
    updatedAt: "Phase 1 Placeholder",
  },
  {
    id: "placeholder-q-2",
    stem: "[Placeholder] Calculate the de Broglie wavelength of an electron accelerated through a potential difference V.",
    track: "JEE",
    subject: "Physics",
    topic: "Modern Physics",
    difficulty: "Easy",
    type: "Single Choice",
    updatedAt: "Phase 1 Placeholder",
  },
  {
    id: "placeholder-q-3",
    stem: "[Placeholder] Which enzyme catalyzes the rate-limiting step of glycolysis?",
    track: "NEET",
    subject: "Biology",
    topic: "Plant Physiology",
    difficulty: "Medium",
    type: "Single Choice",
    updatedAt: "Phase 1 Placeholder",
  },
];

export const placeholderStudents: StudentSummary[] = [
  {
    id: "placeholder-stu-1",
    name: "[Placeholder] Aspirant Account A",
    email: "aspirant-a@example.com",
    targetTrack: "FMGE",
    cohort: "Cohort 2026-A",
    attemptsCount: 4,
    averageAccuracy: 76.5,
    status: "Active",
  },
  {
    id: "placeholder-stu-2",
    name: "[Placeholder] Aspirant Account B",
    email: "aspirant-b@example.com",
    targetTrack: "NEET",
    cohort: "Cohort 2026-B",
    attemptsCount: 2,
    averageAccuracy: 81.0,
    status: "Invited",
  },
];
