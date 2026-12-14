# PrepPulse — AI-Powered Online Examination Platform

A full-stack AI-powered online examination platform inspired by **FMGE**, **NEET**, and **JEE** computer-based testing systems.

## Technology Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **UI & Styling:** Tailwind CSS v4, Shadcn/UI-style Radix primitives, `next-themes` (Light & Dark themes)
- **Icons:** Lucide React
- **Analytics (Upcoming):** Recharts
- **Backend & Auth (Upcoming):** Supabase

## Phase 1: Project Setup and UI Foundation

### Implemented Routes

- **Public:** `/` (Landing Page), `/login`, `/register`
- **Student Portal:** `/student/dashboard`, `/student/exams`, `/student/history`, `/student/profile`
- **Admin Console:** `/admin/dashboard`, `/admin/exams`, `/admin/exams/create`, `/admin/questions`, `/admin/students`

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
3. Open `http://localhost:3000`.
