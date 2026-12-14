import { PageHeader } from "@/components/layout/page-header";
import { PlaceholderNotice } from "@/components/layout/placeholder-notice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { placeholderStudentHistory } from "@/lib/placeholders/student-data";

export default function ExamHistoryPage() {
  return (
    <div>
      <PageHeader
        title="Examination History"
        description="Review your past examination attempts, scores, and accuracy metrics."
      />

      <PlaceholderNotice />

      <Card>
        <CardHeader>
          <CardTitle>Attempt Log</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Examination</TableHead>
                <TableHead>Track</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {placeholderStudentHistory.map((attempt) => (
                <TableRow key={attempt.id}>
                  <TableCell className="font-medium text-foreground">
                    {attempt.examTitle}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{attempt.track}</Badge>
                  </TableCell>
                  <TableCell>
                    {attempt.score} / {attempt.totalMarks}
                  </TableCell>
                  <TableCell>{attempt.accuracyPercent}%</TableCell>
                  <TableCell>
                    <Badge variant="success">{attempt.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" disabled>
                      Analytics (Upcoming)
                    </Button>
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
