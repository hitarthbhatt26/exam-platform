import Link from "next/link";
import {
  BookOpenCheck,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PlaceholderNotice } from "@/components/layout/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  placeholderAvailableExams,
  placeholderStudentHistory,
} from "@/lib/placeholders/student-data";

const statCards = [
  {
    label: "Exams Completed",
    value: "2",
    note: "Placeholder count",
    icon: CheckCircle2,
  },
  {
    label: "Average Accuracy",
    value: "78.5%",
    note: "Placeholder metric",
    icon: TrendingUp,
  },
  {
    label: "Available Mock Tests",
    value: String(placeholderAvailableExams.length),
    note: "Across FMGE, NEET & JEE",
    icon: BookOpenCheck,
  },
  {
    label: "Study Time Logged",
    value: "4h 15m",
    note: "Placeholder duration",
    icon: Clock,
  },
];

export default function StudentDashboardPage() {
  return (
    <div>
      <PageHeader
        title="Student Dashboard"
        description="Track your mock examination readiness, upcoming tests, and recent performance."
        actions={
          <Button asChild>
            <Link href="/student/exams">
              Browse Examinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <PlaceholderNotice />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-foreground">
                  {stat.value}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recommended Examinations</CardTitle>
              <CardDescription>
                Placeholder mock tests structured for your target track.
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/exams">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {placeholderAvailableExams.map((exam) => (
              <div
                key={exam.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{exam.track}</Badge>
                    <span className="text-sm font-medium text-foreground">
                      {exam.title}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {exam.totalQuestions} Questions · {exam.durationMinutes} mins ·{" "}
                    {exam.negativeMarking}
                  </p>
                </div>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/student/exams">Details</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Attempts</CardTitle>
              <CardDescription>
                Latest evaluated placeholder submissions.
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/student/history">History</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {placeholderStudentHistory.map((attempt) => (
              <div
                key={attempt.id}
                className="rounded-lg border border-border p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{attempt.track}</Badge>
                  <Badge variant="success">{attempt.accuracyPercent}% Accuracy</Badge>
                </div>
                <p className="text-sm font-medium text-foreground">
                  {attempt.examTitle}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    Score: {attempt.score} / {attempt.totalMarks}
                  </span>
                  <span>{attempt.attemptedAt}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
