export type UserRole = "student" | "admin";

export interface RouteAccessInput {
  pathname: string;
  isAuthenticated: boolean;
  role: UserRole | null;
}

export type RouteAccessDecision =
  | { action: "allow" }
  | { action: "redirect"; destination: string };

const AUTH_ROUTES = ["/login", "/register"];

export function isStudentRoute(pathname: string): boolean {
  return pathname === "/student" || pathname.startsWith("/student/");
}

export function isAdminRoute(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function isProtectedRoute(pathname: string): boolean {
  return isStudentRoute(pathname) || isAdminRoute(pathname);
}

export function getDashboardForRole(role: UserRole): string {
  return role === "admin" ? "/admin/dashboard" : "/student/dashboard";
}

/**
 * Pure server-side route authorization policy used by proxy.ts and unit tests.
 */
export function resolveRouteAccess({
  pathname,
  isAuthenticated,
  role,
}: RouteAccessInput): RouteAccessDecision {
  if (isAdminRoute(pathname)) {
    if (!isAuthenticated) {
      return {
        action: "redirect",
        destination: `/login?next=${encodeURIComponent(pathname)}`,
      };
    }
    if (role !== "admin") {
      return {
        action: "redirect",
        destination: "/student/dashboard?error=unauthorized",
      };
    }
    return { action: "allow" };
  }

  if (isStudentRoute(pathname)) {
    if (!isAuthenticated) {
      return {
        action: "redirect",
        destination: `/login?next=${encodeURIComponent(pathname)}`,
      };
    }
    if (role === "admin") {
      return {
        action: "redirect",
        destination: "/admin/dashboard",
      };
    }
    return { action: "allow" };
  }

  if (AUTH_ROUTES.includes(pathname) && isAuthenticated && role) {
    return {
      action: "redirect",
      destination: getDashboardForRole(role),
    };
  }

  return { action: "allow" };
}
