import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveRouteAccess,
  getDashboardForRole,
  isAdminRoute,
  isStudentRoute,
  isProtectedRoute,
} from "../src/lib/auth/roles.ts";

test("route matchers classify public, student, and admin paths accurately", () => {
  assert.equal(isStudentRoute("/student/dashboard"), true);
  assert.equal(isStudentRoute("/student"), true);
  assert.equal(isStudentRoute("/admin/dashboard"), false);

  assert.equal(isAdminRoute("/admin/dashboard"), true);
  assert.equal(isAdminRoute("/admin/exams/create"), true);
  assert.equal(isAdminRoute("/student/exams"), false);

  assert.equal(isProtectedRoute("/student/profile"), true);
  assert.equal(isProtectedRoute("/admin/questions"), true);
  assert.equal(isProtectedRoute("/"), false);
  assert.equal(isProtectedRoute("/login"), false);
});

test("unauthenticated users are redirected to /login with next parameter", () => {
  const studentDecision = resolveRouteAccess({
    pathname: "/student/dashboard",
    isAuthenticated: false,
    role: null,
  });
  assert.deepEqual(studentDecision, {
    action: "redirect",
    destination: "/login?next=%2Fstudent%2Fdashboard",
  });

  const adminDecision = resolveRouteAccess({
    pathname: "/admin/exams/create",
    isAuthenticated: false,
    role: null,
  });
  assert.deepEqual(adminDecision, {
    action: "redirect",
    destination: "/login?next=%2Fadmin%2Fexams%2Fcreate",
  });
});

test("students are blocked from admin routes and allowed on student routes", () => {
  const blocked = resolveRouteAccess({
    pathname: "/admin/dashboard",
    isAuthenticated: true,
    role: "student",
  });
  assert.deepEqual(blocked, {
    action: "redirect",
    destination: "/student/dashboard?error=unauthorized",
  });

  const allowed = resolveRouteAccess({
    pathname: "/student/exams",
    isAuthenticated: true,
    role: "student",
  });
  assert.deepEqual(allowed, { action: "allow" });
});

test("admins are allowed on admin routes and separated from student routes", () => {
  const allowed = resolveRouteAccess({
    pathname: "/admin/students",
    isAuthenticated: true,
    role: "admin",
  });
  assert.deepEqual(allowed, { action: "allow" });

  const separated = resolveRouteAccess({
    pathname: "/student/dashboard",
    isAuthenticated: true,
    role: "admin",
  });
  assert.deepEqual(separated, {
    action: "redirect",
    destination: "/admin/dashboard",
  });
});

test("authenticated users visiting /login or /register are redirected to their dashboard", () => {
  assert.deepEqual(
    resolveRouteAccess({
      pathname: "/login",
      isAuthenticated: true,
      role: "student",
    }),
    { action: "redirect", destination: "/student/dashboard" }
  );

  assert.deepEqual(
    resolveRouteAccess({
      pathname: "/register",
      isAuthenticated: true,
      role: "admin",
    }),
    { action: "redirect", destination: "/admin/dashboard" }
  );
});

test("public routes allow unauthenticated access", () => {
  assert.deepEqual(
    resolveRouteAccess({
      pathname: "/",
      isAuthenticated: false,
      role: null,
    }),
    { action: "allow" }
  );
  assert.equal(getDashboardForRole("student"), "/student/dashboard");
  assert.equal(getDashboardForRole("admin"), "/admin/dashboard");
});
