"use client";

import * as React from "react";
import { Search, UserPlus } from "lucide-react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { placeholderStudents } from "@/lib/placeholders/admin-data";

export default function StudentManagementPage() {
  const [query, setQuery] = React.useState("");

  const filtered = placeholderStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.email.toLowerCase().includes(query.toLowerCase()) ||
      s.cohort.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Student Management"
        description="View enrolled aspirants, track assignments, and cohort participation."
        actions={
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4" />
                Invite Student
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite Student (UI Preview)</DialogTitle>
                <DialogDescription>
                  Student invitations will send via Supabase Auth in a later
                  phase.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="inviteEmail">Student Email</Label>
                  <Input
                    id="inviteEmail"
                    type="email"
                    placeholder="aspirant@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inviteCohort">Cohort</Label>
                  <Input id="inviteCohort" defaultValue="Cohort 2026-A" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" disabled>
                  Send Invite (Upcoming Phase)
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <PlaceholderNotice />

      <div className="mb-6 flex justify-end">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or cohort..."
            className="pl-9"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Enrolled Students</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Target Track</TableHead>
                <TableHead>Cohort</TableHead>
                <TableHead>Attempts</TableHead>
                <TableHead>Avg. Accuracy</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="font-medium text-foreground">
                      {student.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {student.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.targetTrack}</Badge>
                  </TableCell>
                  <TableCell>{student.cohort}</TableCell>
                  <TableCell>{student.attemptsCount}</TableCell>
                  <TableCell>{student.averageAccuracy}%</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        student.status === "Active" ? "success" : "warning"
                      }
                    >
                      {student.status}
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
