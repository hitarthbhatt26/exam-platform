import type { ExamAttemptSummary, ExamSummary } from "@/types/domain";

/**
 * TEMPORARY PHASE 1 UI PLACEHOLDERS
 * Replace with Supabase queries in the Student Portal & Exam Engine phases.
 */
export const placeholderAvailableExams: ExamSummary[] = [
  {
    id: "placeholder-exam-fmge-1",
    title: "[Placeholder] FMGE Grand Mock Test #01",
    track: "FMGE",
    subject: "Clinical & Pre-Clinical Integrated",
    durationMinutes: 150,
    totalQuestions: 150,
    totalMarks: 150,
    negativeMarking: "No Negative Marking",
    status: "Published",
  },
  {
    id: "placeholder-exam-neet-1",
    title: "[Placeholder] NEET-UG Full Syllabus Test",
    track: "NEET",
    subject: "Physics, Chemistry & Biology",
    durationMinutes: 200,
    totalQuestions: 180,
    totalMarks: 720,
    negativeMarking: "+4 / -1",
    status: "Published",
  },
  {
    id: "placeholder-exam-jee-1",
    title: "[Placeholder] JEE Main Paper 1 Mock",
    track: "JEE",
    subject: "Physics, Chemistry & Mathematics",
    durationMinutes: 180,
    totalQuestions: 75,
    totalMarks: 300,
    negativeMarking: "+4 / -1",
    status: "Scheduled",
    scheduledAt: "Upcoming Session",
  },
];

export const placeholderStudentHistory: ExamAttemptSummary[] = [
  {
    id: "placeholder-attempt-1",
    examTitle: "[Placeholder] FMGE Anatomy & Physiology Drill",
    track: "FMGE",
    attemptedAt: "Pending Live Sync",
    score: 112,
    totalMarks: 150,
    accuracyPercent: 74.7,
    percentile: 86,
    status: "Evaluated",
  },
  {
    id: "placeholder-attempt-2",
    examTitle: "[Placeholder] NEET Organic Chemistry Sprint",
    track: "NEET",
    attemptedAt: "Pending Live Sync",
    score: 148,
    totalMarks: 180,
    accuracyPercent: 82.2,
    percentile: 91,
    status: "Evaluated",
  },
];
