import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  ShieldCheck,
  Sparkles,
  BarChart3,
  Stethoscope,
  Atom,
  Calculator,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Clock,
    title: "Authentic CBT Simulation",
    description:
      "Timed sections, question status palette (Answered, Marked for Review, Not Visited), and keyboard-friendly navigation.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Assisted Diagnostics",
    description:
      "Post-exam topic mastery breakdown, negative-marking impact analysis, and targeted revision recommendations.",
  },
  {
    icon: Layers,
    title: "Structured Question Bank",
    description:
      "Organize MCQs and numericals by track, subject, topic, and difficulty with clinical vignettes and formula support.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Track accuracy trends, time-per-question pacing, and cohort benchmarks powered by Recharts visualizations.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Portals",
    description:
      "Dedicated workspaces for aspirants to practice and review, and for administrators to author exams and manage cohorts.",
  },
  {
    icon: FileCheck2,
    title: "Flexible Marking Schemes",
    description:
      "Support zero-negative FMGE patterns alongside +4/-1 NEET and JEE scoring rules with instant evaluation.",
  },
];

const tracks = [
  {
    badge: "Medical Licensing",
    title: "FMGE",
    icon: Stethoscope,
    summary:
      "Built for Foreign Medical Graduate Examination aspirants across all 19 clinical and pre-clinical subjects.",
    points: [
      "Two-part 150-question timed sessions",
      "Clinical vignette & image-based MCQ layout",
      "Zero negative marking evaluation mode",
    ],
  },
  {
    badge: "Medical Entrance",
    title: "NEET-UG",
    icon: Atom,
    summary:
      "Precision testing for Physics, Chemistry, Botany, and Zoology aligned with national medical entrance standards.",
    points: [
      "200-minute full-syllabus mock architecture",
      "+4 / -1 negative marking accuracy tracker",
      "NCERT topic-level error categorization",
    ],
  },
  {
    badge: "Engineering Entrance",
    title: "JEE Main & Adv",
    icon: Calculator,
    summary:
      "Designed for Physics, Chemistry, and Mathematics with single-choice and numerical value question formats.",
    points: [
      "Subject-wise section switching & timer",
      "MCQ + Numerical response type support",
      "Speed vs. accuracy pacing diagnostics",
    ],
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <Badge className="gap-1.5 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" />
                AI-Powered Competitive Examination Platform
              </Badge>

              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Precision CBT testing for{" "}
                <span className="text-primary">FMGE, NEET &amp; JEE</span>
              </h1>

              <p className="max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
                PrepPulse delivers a distraction-free, exam-hall computer-based
                testing environment paired with structured question banks and
                analytical insights for aspirants and academic administrators.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button size="lg" asChild>
                  <Link href="/student/dashboard">
                    Explore Student Portal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/admin/dashboard">Open Admin Console</Link>
                </Button>
                <Button size="lg" variant="ghost" asChild>
                  <Link href="/register">Create Account</Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Exam-hall CBT interface
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Light &amp; Dark theme support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  Supabase-ready architecture
                </span>
              </div>
            </div>

            {/* Clean UI Preview Card */}
            <div className="lg:col-span-5">
              <Card className="border-border/80 bg-background/60 shadow-md">
                <CardHeader className="border-b border-border pb-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-sm">
                        CBT Exam Interface Preview
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Question Palette &amp; Status Indicators
                      </CardDescription>
                    </div>
                    <Badge variant="success">02:29:45</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5 pt-5">
                  <div className="space-y-2 rounded-lg border border-border bg-card p-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Question 14 · Single Choice</span>
                      <span>+4 / -1</span>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      Structured clinical and conceptual question stems with
                      clean typography and zero visual clutter.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      Question Palette States
                    </p>
                    <div className="grid grid-cols-6 gap-2">
                      {[
                        { num: 1, cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30" },
                        { num: 2, cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30" },
                        { num: 3, cls: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30" },
                        { num: 4, cls: "bg-primary text-primary-foreground border-primary" },
                        { num: 5, cls: "bg-secondary text-muted-foreground border-border" },
                        { num: 6, cls: "bg-secondary text-muted-foreground border-border" },
                      ].map((item) => (
                        <div
                          key={item.num}
                          className={`flex h-9 items-center justify-center rounded-md border text-xs font-semibold ${item.cls}`}
                        >
                          {item.num}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-muted-foreground">
                      <span>● Answered</span>
                      <span>● Marked for Review</span>
                      <span>● Current</span>
                      <span>● Not Visited</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Tracks Section */}
      <section id="tracks" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl space-y-2">
          <Badge variant="secondary">Exam Tracks</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            Tailored for India&apos;s premier competitive exams
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Each examination track supports authentic section structures,
            marking schemes, and subject taxonomies.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <Card key={track.title} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge variant="outline">{track.badge}</Badge>
                  </div>
                  <CardTitle className="text-xl">{track.title}</CardTitle>
                  <CardDescription className="pt-1 leading-relaxed">
                    {track.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {track.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="border-y border-border bg-card/60 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <Badge variant="secondary">Platform Capabilities</Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              Everything needed for high-stakes assessment
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Built with modular components for reliability, clarity, and rapid
              navigation.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Examination Experience Section */}
      <section
        id="experience"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <Card className="overflow-hidden border-primary/20 bg-primary/5">
          <div className="grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <Badge>End-to-End Workflow</Badge>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Ready to preview the Student &amp; Admin experiences?
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
                Navigate seamlessly through all Phase 1 routes—including the
                Student Dashboard, Available Exams, Exam History, and the Admin
                Exam &amp; Question Management consoles.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Button size="lg" asChild>
                <Link href="/student/exams">Browse Exams</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/admin/exams/create">Create Exam</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
