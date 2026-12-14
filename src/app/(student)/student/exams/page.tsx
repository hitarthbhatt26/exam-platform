"use client";

import * as React from "react";
import { Clock, FileText, Search, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PlaceholderNotice } from "@/components/layout/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { placeholderAvailableExams } from "@/lib/placeholders/student-data";
import type { ExamSummary } from "@/types/domain";

export default function AvailableExaminationsPage() {
  const [selectedTrack, setSelectedTrack] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState("");

  const filteredExams = placeholderAvailableExams.filter((exam) => {
    const matchesTrack =
      selectedTrack === "ALL" || exam.track === selectedTrack;
    const matchesQuery =
      exam.title.toLowerCase().includes(query.toLowerCase()) ||
      exam.subject.toLowerCase().includes(query.toLowerCase());
    return matchesTrack && matchesQuery;
  });

  return (
    <div>
      <PageHeader
        title="Available Examinations"
        description="Browse published and scheduled computer-based mock examinations."
      />

      <PlaceholderNotice />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={selectedTrack} onValueChange={setSelectedTrack}>
          <TabsList>
            <TabsTrigger value="ALL">All Tracks</TabsTrigger>
            <TabsTrigger value="FMGE">FMGE</TabsTrigger>
            <TabsTrigger value="NEET">NEET</TabsTrigger>
            <TabsTrigger value="JEE">JEE</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exams or subjects..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredExams.map((exam) => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
      </div>

      {filteredExams.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No placeholder examinations match your current filter.
          </p>
        </Card>
      ) : null}
    </div>
  );
}

function ExamCard({ exam }: { exam: ExamSummary }) {
  return (
    <Card className="flex flex-col justify-between">
      <CardHeader>
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="outline">{exam.track}</Badge>
          <Badge
            variant={exam.status === "Published" ? "success" : "warning"}
          >
            {exam.status}
          </Badge>
        </div>
        <CardTitle className="text-base leading-snug">{exam.title}</CardTitle>
        <CardDescription>{exam.subject}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Duration
          </span>
          <span className="font-medium text-foreground">
            {exam.durationMinutes} mins
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" />
            Questions / Marks
          </span>
          <span className="font-medium text-foreground">
            {exam.totalQuestions} Qs · {exam.totalMarks} Marks
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5" />
            Marking Scheme
          </span>
          <span className="font-medium text-foreground">
            {exam.negativeMarking}
          </span>
        </div>
      </CardContent>

      <CardFooter className="border-t border-border pt-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full" variant="default">
              View Instructions
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{exam.title}</DialogTitle>
              <DialogDescription>
                {exam.track} · {exam.subject}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                • Total duration:{" "}
                <strong className="text-foreground">
                  {exam.durationMinutes} minutes
                </strong>
              </p>
              <p>
                • Total questions:{" "}
                <strong className="text-foreground">
                  {exam.totalQuestions}
                </strong>{" "}
                ({exam.totalMarks} maximum marks)
              </p>
              <p>
                • Marking rule:{" "}
                <strong className="text-foreground">
                  {exam.negativeMarking}
                </strong>
              </p>
              <p className="rounded-md border border-primary/20 bg-primary/5 p-3 text-xs">
                The live CBT Exam Runner will be implemented in a subsequent
                phase.
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" disabled>
                Launch CBT Runner (Upcoming Phase)
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
