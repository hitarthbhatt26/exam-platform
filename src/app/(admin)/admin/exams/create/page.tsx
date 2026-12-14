"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PlaceholderNotice } from "@/components/layout/placeholder-notice";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function CreateExaminationPage() {
  const [track, setTrack] = React.useState("FMGE");
  const [markingRule, setMarkingRule] = React.useState("+4/-1");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        title="Create Examination"
        description="Define blueprint parameters, duration, and marking rules for a new CBT exam."
        actions={
          <Button variant="outline" asChild>
            <Link href="/admin/exams">
              <ArrowLeft className="h-4 w-4" />
              Back to Exams
            </Link>
          </Button>
        }
      />

      <PlaceholderNotice />

      <Card className="max-w-3xl">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Examination Blueprint</CardTitle>
            <CardDescription>
              Form submission will persist to Supabase in a later phase.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Examination Title</Label>
              <Input
                id="title"
                placeholder="e.g., FMGE Grand Mock Test #02"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="track">Exam Track</Label>
                <Select value={track} onValueChange={setTrack}>
                  <SelectTrigger id="track">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FMGE">FMGE</SelectItem>
                    <SelectItem value="NEET">NEET-UG</SelectItem>
                    <SelectItem value="JEE">JEE Main &amp; Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject Scope</Label>
                <Input
                  id="subject"
                  placeholder="e.g., Clinical & Pre-Clinical"
                  required
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (Minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  min={10}
                  defaultValue={150}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="questions">Total Questions</Label>
                <Input
                  id="questions"
                  type="number"
                  min={1}
                  defaultValue={150}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="marking">Marking Scheme</Label>
                <Select value={markingRule} onValueChange={setMarkingRule}>
                  <SelectTrigger id="marking">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No Negative (+1 / 0)</SelectItem>
                    <SelectItem value="+4/-1">Standard (+4 / -1)</SelectItem>
                    <SelectItem value="partial">Partial Marking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">Candidate Instructions</Label>
              <Textarea
                id="instructions"
                placeholder="Enter exam-hall instructions shown before the timer begins..."
              />
            </div>

            {submitted ? (
              <p className="rounded-md border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
                Blueprint validated in UI preview ({track} · {markingRule}).
                Database persistence will be added in the Exam Authoring phase.
              </p>
            ) : null}
          </CardContent>

          <CardFooter className="flex justify-end gap-2 border-t border-border pt-4">
            <Button variant="outline" type="button" asChild>
              <Link href="/admin/exams">Cancel</Link>
            </Button>
            <Button type="submit">Save Blueprint</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
