"use client";

import * as React from "react";
import { PlusCircle, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PlaceholderNotice } from "@/components/layout/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { placeholderQuestions } from "@/lib/placeholders/admin-data";

export default function QuestionManagementPage() {
  const [query, setQuery] = React.useState("");
  const [trackFilter, setTrackFilter] = React.useState("ALL");

  const filtered = placeholderQuestions.filter((q) => {
    const matchesTrack = trackFilter === "ALL" || q.track === trackFilter;
    const matchesQuery =
      q.stem.toLowerCase().includes(query.toLowerCase()) ||
      q.subject.toLowerCase().includes(query.toLowerCase()) ||
      q.topic.toLowerCase().includes(query.toLowerCase());
    return matchesTrack && matchesQuery;
  });

  return (
    <div>
      <PageHeader
        title="Question Management"
        description="Author, tag, and organize questions by exam track, subject, and difficulty."
        actions={
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="h-4 w-4" />
                Add Question
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Question (UI Preview)</DialogTitle>
                <DialogDescription>
                  Question authoring will persist to Supabase in a later phase.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Track</Label>
                    <Select defaultValue="FMGE">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="FMGE">FMGE</SelectItem>
                        <SelectItem value="NEET">NEET</SelectItem>
                        <SelectItem value="JEE">JEE</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Difficulty</Label>
                    <Select defaultValue="Medium">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stem">Question Stem</Label>
                  <Textarea
                    id="stem"
                    placeholder="Enter the clinical vignette or problem statement..."
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" disabled>
                  Save to Bank (Upcoming Phase)
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <PlaceholderNotice />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:w-48">
          <Select value={trackFilter} onValueChange={setTrackFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by track" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Tracks</SelectItem>
              <SelectItem value="FMGE">FMGE</SelectItem>
              <SelectItem value="NEET">NEET</SelectItem>
              <SelectItem value="JEE">JEE</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stem, subject, or topic..."
            className="pl-9"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Question Bank</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Question Stem</TableHead>
                <TableHead>Track</TableHead>
                <TableHead>Subject / Topic</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((q) => (
                <TableRow key={q.id}>
                  <TableCell className="max-w-md font-medium text-foreground">
                    {q.stem}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{q.track}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-foreground">{q.subject}</div>
                    <div className="text-xs text-muted-foreground">
                      {q.topic}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        q.difficulty === "Easy"
                          ? "success"
                          : q.difficulty === "Medium"
                            ? "warning"
                            : "destructive"
                      }
                    >
                      {q.difficulty}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {q.type}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
