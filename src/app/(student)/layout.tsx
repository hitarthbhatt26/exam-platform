import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { requireRole } from "@/lib/auth/session";

async function AuthenticatedStudentShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireRole("student");
  return (
    <AppShell
      role="student"
      userName={profile.fullName}
      userEmail={profile.email}
    >
      {children}
    </AppShell>
  );
}

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
          Verifying student session...
        </div>
      }
    >
      <AuthenticatedStudentShell>{children}</AuthenticatedStudentShell>
    </React.Suspense>
  );
}
