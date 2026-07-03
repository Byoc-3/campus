import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  FileText,
  TrendingUp,
  BookOpen,
  Sparkles,
  User,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

export const sidebarNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Assignments", href: "/assignments", icon: ClipboardList },
  { label: "Timetable", href: "/timetable", icon: Calendar },
  { label: "Exams", href: "/exams", icon: FileText },
  { label: "CGPA", href: "/cgpa", icon: TrendingUp },
  { label: "Notes", href: "/notes", icon: BookOpen },
  { label: "AI Study", href: "/ai-study", icon: Sparkles },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
];

export const bottomNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Assignments", href: "/assignments", icon: ClipboardList },
  { label: "Timetable", href: "/timetable", icon: Calendar },
  { label: "Exams", href: "/exams", icon: FileText },
  { label: "More", href: "#", icon: Sparkles },
];
