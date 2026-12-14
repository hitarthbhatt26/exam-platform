"use client";

import * as React from "react";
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

export default function StudentProfilePage() {
  const [targetTrack, setTargetTrack] = React.useState("FMGE");
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavedNotice(true);
  };

  return (
    <div>
      <PageHeader
        title="Student Profile"
        description="Manage your aspirant profile, target examination track, and preferences."
      />

      <PlaceholderNotice />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <form onSubmit={handleSave}>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Profile changes will persist to Supabase in the authentication
                &amp; database phase.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    defaultValue="[Placeholder] Aspirant Profile"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="aspirant@example.com"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="track">Target Examination</Label>
                  <Select value={targetTrack} onValueChange={setTargetTrack}>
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
                  <Label htmlFor="cohort">Batch / Cohort</Label>
                  <Input id="cohort" defaultValue="2026 Target Batch" />
                </div>
              </div>

              {savedNotice ? (
                <p className="rounded-md border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
                  UI preview state updated ({targetTrack}). Database persistence
                  will be enabled with Supabase.
                </p>
              ) : null}
            </CardContent>
            <CardFooter className="border-t border-border pt-4">
              <Button type="submit">Save Preferences</Button>
            </CardFooter>
          </form>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account Status</CardTitle>
            <CardDescription>Current session &amp; track summary</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Role</span>
              <span className="font-medium text-foreground">Student</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Selected Track</span>
              <span className="font-medium text-foreground">{targetTrack}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Auth Provider</span>
              <span className="font-medium text-muted-foreground">
                Supabase (Pending)
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
