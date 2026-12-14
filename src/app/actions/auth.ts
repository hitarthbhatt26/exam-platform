"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabasePublicEnv } from "@/lib/supabase/config";
import { getDashboardForRole, type UserRole } from "@/lib/auth/roles";

export interface AuthActionState {
  error?: string;
  success?: string;
}

function getAppBaseUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000";
}

function checkConfigured(): AuthActionState | null {
  if (!getSupabasePublicEnv().isConfigured) {
    return {
      error:
        "Supabase environment variables are not configured. Copy .env.example to .env.local and add your project URL and anon key.",
    };
  }
  return null;
}

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const unconfigured = checkConfigured();
  if (unconfigured) return unconfigured;

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const portal = String(formData.get("portal") ?? "student") as UserRole;
  const nextPath = String(formData.get("next") ?? "").trim();

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: error?.message ?? "Invalid email or password." };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", data.user.id)
    .single();

  if (profileError || !profile) {
    await supabase.auth.signOut();
    return { error: "User profile not found. Contact support." };
  }

  if (!profile.is_active) {
    await supabase.auth.signOut();
    return { error: "Your account is inactive. Contact an administrator." };
  }

  const userRole = profile.role as UserRole;

  if (portal === "admin" && userRole !== "admin") {
    await supabase.auth.signOut();
    return {
      error: "Access denied. This account does not have administrator privileges.",
    };
  }

  if (portal === "student" && userRole === "admin") {
    await supabase.auth.signOut();
    return {
      error: "Administrator accounts must sign in using the Administrator tab.",
    };
  }

  if (
    nextPath &&
    nextPath.startsWith("/") &&
    !nextPath.startsWith("//") &&
    ((userRole === "admin" && nextPath.startsWith("/admin")) ||
      (userRole === "student" && nextPath.startsWith("/student")))
  ) {
    redirect(nextPath);
  }

  redirect(getDashboardForRole(userRole));
}

export async function registerStudentAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const unconfigured = checkConfigured();
  if (unconfigured) return unconfigured;

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const targetTrack = String(formData.get("targetTrack") ?? "FMGE").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!fullName || !email || !password) {
    return { error: "Full name, email, and password are required." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const validTrack = ["FMGE", "NEET", "JEE"].includes(targetTrack)
    ? targetTrack
    : "FMGE";

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${getAppBaseUrl()}/auth/callback?next=/student/dashboard`,
      data: {
        full_name: fullName,
        target_track: validTrack,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  if (data.session) {
    redirect("/student/dashboard");
  }

  return {
    success:
      "Registration successful! Please check your email inbox to verify your account before signing in.",
  };
}

export async function logoutAction(): Promise<void> {
  if (getSupabasePublicEnv().isConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}

export async function requestPasswordResetAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const unconfigured = checkConfigured();
  if (unconfigured) return unconfigured;

  const email = String(formData.get("email") ?? "").trim();
  if (!email) {
    return { error: "Please enter your email address." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${getAppBaseUrl()}/auth/callback?next=/reset-password`,
  });

  if (error) {
    return { error: error.message };
  }

  return {
    success:
      "If an account exists for that email, a password reset link has been sent.",
  };
}

export async function updatePasswordAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const unconfigured = checkConfigured();
  if (unconfigured) return unconfigured;

  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    return { error: error.message };
  }

  return {
    success: "Your password has been updated. You can now access your portal.",
  };
}
