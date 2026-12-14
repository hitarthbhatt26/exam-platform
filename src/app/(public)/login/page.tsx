"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LogIn, ArrowRight, Loader2 } from "lucide-react";
import { loginAction, type AuthActionState } from "@/app/actions/auth";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialState: AuthActionState = {};

function LoginFormContent() {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") ?? "";
  const urlError = searchParams.get("error");

  const defaultPortal = nextPath.startsWith("/admin") ? "admin" : "student";
  const [portal, setPortal] = React.useState<"student" | "admin">(
    defaultPortal
  );
  const [state, formAction, isPending] = React.useActionState(
    loginAction,
    initialState
  );

  const urlErrorMessage =
    urlError === "supabase_unconfigured"
      ? "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      : urlError === "auth_callback_failed"
        ? "Email verification failed or expired. Please try signing in again."
        : urlError === "invalid_token"
          ? "Verification link is invalid or expired."
          : null;

  const displayError = state.error ?? urlErrorMessage;

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <LogIn className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl">Sign in to PrepPulse</CardTitle>
        <CardDescription>
          Select your portal and enter your credentials to continue.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs
          value={portal}
          onValueChange={(value) => setPortal(value as "student" | "admin")}
          className="mb-5"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="student">Student</TabsTrigger>
            <TabsTrigger value="admin">Administrator</TabsTrigger>
          </TabsList>
        </Tabs>

        <form action={formAction} className="space-y-4">
          <input type="hidden" name="portal" value={portal} />
          <input type="hidden" name="next" value={nextPath} />

          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder={
                portal === "admin"
                  ? "admin@institution.edu"
                  : "aspirant@example.com"
              }
              autoComplete="email"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>

          {displayError ? (
            <p
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive"
            >
              {displayError}
            </p>
          ) : null}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in as {portal === "admin" ? "Administrator" : "Student"}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t border-border pt-4 text-sm text-muted-foreground">
        New student to PrepPulse?{" "}
        <Link
          href="/register"
          className="ml-1 font-medium text-primary hover:underline"
        >
          Create an account
        </Link>
      </CardFooter>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-md items-center px-4 py-12">
      <React.Suspense
        fallback={
          <Card className="w-full p-8 text-center text-sm text-muted-foreground">
            Loading sign-in form...
          </Card>
        }
      >
        <LoginFormContent />
      </React.Suspense>
    </div>
  );
}
