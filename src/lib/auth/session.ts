import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabasePublicEnv } from "@/lib/supabase/config";
import { getDashboardForRole, type UserRole } from "@/lib/auth/roles";

export interface AuthenticatedProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  targetTrack: "FMGE" | "NEET" | "JEE";
  cohort: string | null;
  isActive: boolean;
}

/**
 * Validates the current user against Supabase Auth (never trusts unverified session cookies)
 * and loads their profile & role from public.profiles.
 */
export async function getAuthenticatedProfile(): Promise<AuthenticatedProfile | null> {
  if (!getSupabasePublicEnv().isConfigured) {
    return null;
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, target_track, cohort, is_active")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || !profile.is_active) {
    return null;
  }

  return {
    id: profile.id,
    email: profile.email,
    fullName: profile.full_name,
    role: profile.role as UserRole,
    targetTrack: profile.target_track as "FMGE" | "NEET" | "JEE",
    cohort: profile.cohort,
    isActive: profile.is_active,
  };
}

/**
 * Server-side authorization guard for Server Components and Layouts.
 * Redirects unauthenticated users to /login and mismatched roles to their own dashboard.
 */
export async function requireRole(
  requiredRole: UserRole
): Promise<AuthenticatedProfile> {
  const profile = await getAuthenticatedProfile();

  if (!profile) {
    redirect("/login");
  }

  if (profile.role !== requiredRole) {
    redirect(getDashboardForRole(profile.role));
  }

  return profile;
}
