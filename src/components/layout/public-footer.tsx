import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <BrandLogo />
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered online examination platform engineered for FMGE, NEET,
              and JEE computer-based testing.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Platform</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#features" className="hover:text-foreground">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#tracks" className="hover:text-foreground">
                  Exam Tracks
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-foreground">
                  CBT Simulator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Portals</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/student/dashboard" className="hover:text-foreground">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link href="/student/exams" className="hover:text-foreground">
                  Available Exams
                </Link>
              </li>
              <li>
                <Link href="/admin/dashboard" className="hover:text-foreground">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Account</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="hover:text-foreground">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-foreground">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 PrepPulse Exam Platform. Phase 1 UI Foundation.</p>
          <p>Built for FMGE · NEET · JEE Aspirants</p>
        </div>
      </div>
    </footer>
  );
}
