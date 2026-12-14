import {
  LayoutDashboard,
  BookOpenCheck,
  History,
  UserCircle,
  ClipboardList,
  PlusCircle,
  HelpCircle,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
}

export const studentNavItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/student/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Available Exams",
    href: "/student/exams",
    icon: BookOpenCheck,
  },
  {
    title: "Exam History",
    href: "/student/history",
    icon: History,
  },
  {
    title: "Profile",
    href: "/student/profile",
    icon: UserCircle,
  },
];

export const adminNavItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Examinations",
    href: "/admin/exams",
    icon: ClipboardList,
  },
  {
    title: "Create Exam",
    href: "/admin/exams/create",
    icon: PlusCircle,
  },
  {
    title: "Question Bank",
    href: "/admin/questions",
    icon: HelpCircle,
  },
  {
    title: "Students",
    href: "/admin/students",
    icon: Users,
  },
];
