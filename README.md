# PrepPulse — AI-Powered Online Examination Platform

A full-stack AI-powered online examination platform inspired by **FMGE**, **NEET**, and **JEE** computer-based testing systems.

## Technology Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **UI & Styling:** Tailwind CSS v4, Shadcn/UI-style Radix primitives, `next-themes` (Light & Dark themes)
- **Icons:** Lucide React
- **Analytics (Upcoming):** Recharts
- **Backend & Auth:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`) with Row Level Security (RLS)

## Phase 1 & Phase 2: UI Foundation, Supabase Auth & Database Architecture

### Implemented Routes

- **Public:** `/` (Landing Page), `/login`, `/register`, `/forgot-password`, `/reset-password`
- **Auth Callbacks:** `/auth/callback`, `/auth/confirm`
- **Student Portal (Protected — Student role):** `/student/dashboard`, `/student/exams`, `/student/history`, `/student/profile`
- **Admin Console (Protected — Admin role):** `/admin/dashboard`, `/admin/exams`, `/admin/exams/create`, `/admin/questions`, `/admin/students`

### Database Migrations (`supabase/migrations/`)

- `0001_initial_schema.sql` — Tables (`profiles`, `examinations`, `exam_sections`, `questions`, `question_options`, `question_images`, `answer_keys`, `exam_attempts`, `student_responses`, `question_activity`, `exam_results`, `performance_reports`), enums, indexes, and `handle_new_user()` signup trigger.
- `0002_rls_policies.sql` — Row Level Security policies and `is_admin()` helper enforcing strict Student vs. Admin separation.
- `0003_storage_buckets.sql` — Private `exam-pdfs` and `question-images` storage buckets and access policies.

### Folder Structure

```text
src/
├── app/
│   ├── (public)/        # Landing, login, and registration routes
│   ├── (student)/       # Student portal layout and pages
│   ├── (admin)/         # Admin console layout and pages
│   ├── globals.css      # Design system CSS variables & Tailwind theme tokens
│   └── layout.tsx       # Root layout with ThemeProvider & fonts
├── components/
│   ├── layout/          # AppShell, PublicNavbar, PublicFooter, ThemeToggle, BrandLogo
│   ├── providers/       # ThemeProvider
│   └── ui/              # Reusable UI primitives (Button, Card, Input, Dialog, Table, etc.)
├── config/
│   └── navigation.ts    # Navigation items for Student & Admin portals
├── lib/
│   ├── placeholders/    # Temporary Phase 1 UI placeholder datasets
│   ├── supabase/        # Supabase configuration placeholder
│   └── utils.ts         # Classname merge helper
└── types/
    └── domain.ts        # Shared TypeScript domain interfaces
```

## Getting Started

1. Copy `.env.example` to `.env.local` (values will be populated in the Supabase integration phase):
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
3. Apply the SQL migrations in `supabase/migrations/` to your Supabase project (via Supabase SQL Editor or `supabase db push`).
4. Open `http://localhost:3000` and run tests with `npm test`.
