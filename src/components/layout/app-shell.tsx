"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowLeftRight,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  studentNavItems,
  adminNavItems,
} from "@/config/navigation";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AppShellProps {
  role: "student" | "admin";
  children: React.ReactNode;
}

export function AppShell({ role, children }: AppShellProps) {
  const navItems = role === "student" ? studentNavItems : adminNavItems;
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const isStudent = role === "student";
  const portalLabel = isStudent ? "Student Portal" : "Admin Console";
  const switchHref = isStudent ? "/admin/dashboard" : "/student/dashboard";
  const switchLabel = isStudent ? "Switch to Admin" : "Switch to Student";
  const userInitials = isStudent ? "AS" : "AD";
  const userDisplay = isStudent ? "Aspirant Preview" : "Administrator";

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="flex-1 space-y-1 px-3 py-4">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/admin/exams" && pathname.startsWith(`${item.href}/`));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0" />
              {item.title}
            </span>
            {isActive ? <ChevronRight className="h-3.5 w-3.5 opacity-70" /> : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-card">
        <div className="flex h-16 items-center border-b border-border px-5">
          <BrandLogo href="/" subtitle={portalLabel} />
        </div>

        {renderNavLinks()}

        <div className="border-t border-border p-4 space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start" asChild>
            <Link href={switchHref}>
              <ArrowLeftRight className="h-3.5 w-3.5" />
              {switchLabel}
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" asChild>
            <Link href="/">
              <LogOut className="h-3.5 w-3.5" />
              Back to Public Site
            </Link>
          </Button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-border bg-card">
            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <BrandLogo href="/" subtitle={portalLabel} />
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            {renderNavLinks(() => setSidebarOpen(false))}
            <div className="border-t border-border p-4 space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                <Link href={switchHref} onClick={() => setSidebarOpen(false)}>
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  {switchLabel}
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Badge variant={isStudent ? "default" : "secondary"}>
              {portalLabel}
            </Badge>
            <span className="hidden sm:inline text-xs text-muted-foreground">
              UI Preview · Supabase Auth pending
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                    {userInitials}
                  </span>
                  <span className="hidden sm:inline">{userDisplay}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={isStudent ? "/student/profile" : "/admin/dashboard"}>
                    {isStudent ? "Student Profile" : "Admin Overview"}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={switchHref}>{switchLabel}</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/login">Sign In Page</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
