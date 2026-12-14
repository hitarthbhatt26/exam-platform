import Link from "next/link";
import {
  ClipboardList,
  HelpCircle,
  Users,
  PlusCircle,
  TrendingUp,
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
  placeholderAdminExams,
  placeholderQuestions,
  placeholderStudents,
} from "@/lib/placeholders/admin-data";

const adminStats = [
  {
    label: "Total Examinations",
    value: String(placeholderAdminExams.length),
    note: "Placeholder count",
    icon: ClipboardList,
  },
  {
    label: "Question Bank",
    value: String(placeholderQuestions.length),
    note: "Placeholder items",
    icon: HelpCircle,
  },
  {
    label: "Registered Students",
    value: String(placeholderStudents.length),
    note: "Placeholder accounts",
    icon: Users,
  },
  {
    label: "Avg. Cohort Accuracy",
    value: "78.8%",
    note: "Placeholder metric",
    icon: TrendingUp,
  },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="Manage examinations, question banks, and student cohorts across FMGE, NEET, and JEE."
        actions={
          <Button asChild>
            <Link href="/admin/exams/create">
              <PlusCircle className="h-4 w-4" />
              Create Examination
            </Link>
          </Button>
        }
      />

      <PlaceholderNotice />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {adminStats.map((stat) => {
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
              <CardTitle>Recent Examinations</CardTitle>
              <CardDescription>
                Placeholder examination blueprints across tracks.
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/exams">Manage all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {placeholderAdminExams.map((exam) => (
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
                    {exam.totalQuestions} Qs · {exam.durationMinutes} mins ·{" "}
                    {exam.subject}
                  </p>
                </div>
                <Badge
                  variant={
                    exam.status === "Published"
                      ? "success"
                      : exam.status === "Draft"
                        ? "secondary"
                        : "warning"
                  }
                >
                  {exam.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Quick Administration</CardTitle>
            <CardDescription>
              Jump directly to core authoring and management workflows.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/admin/exams/create">
                <PlusCircle className="h-4 w-4 text-primary" />
                Author New Examination
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/admin/questions">
                <HelpCircle className="h-4 w-4 text-primary" />
                Manage Question Bank
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/admin/students">
                <Users className="h-4 w-4 text-primary" />
                Review Student Cohorts
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
