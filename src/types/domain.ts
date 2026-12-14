export type ExamTrack = "FMGE" | "NEET" | "JEE";

export type ExamStatus = "Published" | "Draft" | "Scheduled" | "Archived";

export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export interface ExamSummary {
  id: string;
  title: string;
  track: ExamTrack;
  subject: string;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  negativeMarking: string;
  status: ExamStatus;
  scheduledAt?: string;
}

export interface ExamAttemptSummary {
  id: string;
  examTitle: string;
  track: ExamTrack;
  attemptedAt: string;
  score: number;
  totalMarks: number;
  accuracyPercent: number;
  percentile?: number;
  status: "Evaluated" | "Pending Review";
}

export interface QuestionSummary {
  id: string;
  stem: string;
  track: ExamTrack;
  subject: string;
  topic: string;
  difficulty: DifficultyLevel;
  type: "Single Choice" | "Multiple Choice" | "Numerical";
  updatedAt: string;
}

export interface StudentSummary {
  id: string;
  name: string;
  email: string;
  targetTrack: ExamTrack;
  cohort: string;
  attemptsCount: number;
  averageAccuracy: number;
  status: "Active" | "Invited" | "Suspended";
}
