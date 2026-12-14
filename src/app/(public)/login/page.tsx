"use client";

import * as React from "react";
import Link from "next/link";
import { LogIn, ArrowRight } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage(
      "Authentication is not connected yet. Supabase Auth will be integrated in a later phase—use the portal preview links below to explore."
    );
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-md items-center px-4 py-12">
      <Card className="w-full">
        <CardHeader className="space-y-1">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <LogIn className="h-5 w-5" />
          </div>
          <CardTitle className="text-xl">Sign in to PrepPulse</CardTitle>
          <CardDescription>
            Enter your credentials to access your examination portal.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="aspirant@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <span className="text-xs text-muted-foreground">
                  Reset via Supabase later
                </span>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
              />
            </div>

            {statusMessage ? (
              <p className="rounded-md border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
                {statusMessage}
              </p>
            ) : null}

            <Button type="submit" className="w-full">
              Sign in
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <Separator className="my-6" />

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              Phase 1 Portal Previews
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/student/dashboard">Student Portal</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/admin/dashboard">Admin Console</Link>
              </Button>
            </div>
          </div>
        </CardContent>

        <CardFooter className="justify-center border-t border-border pt-4 text-sm text-muted-foreground">
          New to PrepPulse?{" "}
          <Link
            href="/register"
            className="ml-1 font-medium text-primary hover:underline"
          >
            Create an account
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
