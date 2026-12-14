"use client";

import * as React from "react";
import Link from "next/link";
import { PlusCircle, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { PlaceholderNotice } from "@/components/layout/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { placeholderAdminExams } from "@/lib/placeholders/admin-data";

export default function AdminExamsPage() {
  const [track, setTrack] = React.useState("ALL");
  const [query, setQuery] = React.useState("");

  const filtered = placeholderAdminExams.filter((exam) => {
    const matchesTrack = track === "ALL" || exam.track === track;
    const matchesQuery =
      exam.title.toLowerCase().includes(query.toLowerCase()) ||
      exam.subject.toLowerCase().includes(query.toLowerCase());
    return matchesTrack && matchesQuery;
  });

  return (
    <div>
      <PageHeader
        title="Examination Management"
        description="Configure, publish, and organize mock examinations."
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

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={track} onValueChange={setTrack}>
          <TabsList>
            <TabsTrigger value="ALL">All</TabsTrigger>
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
            placeholder="Filter examinations..."
            className="pl-9"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Examinations Directory</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Track</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Questions</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell>
                    <div className="font-medium text-foreground">
                      {exam.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {exam.subject}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{exam.track}</Badge>
                  </TableCell>
                  <TableCell>{exam.durationMinutes} mins</TableCell>
                  <TableCell>
                    {exam.totalQuestions} Qs ({exam.totalMarks} marks)
                  </TableCell>
                  <TableCell>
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
