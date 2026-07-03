import type { ExamEntry, SortType, FilterType, ExamStatus } from "../types";

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  total: number;
}

export function computeCountdown(dateStr: string, startTime: string): Countdown {
  const now = new Date().getTime();
  const examStart = new Date(`${dateStr}T${startTime}:00`).getTime();
  const diff = examStart - now;
  const total = Math.max(0, diff);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  return { days, hours, minutes, total };
}

export function computeDaysRemaining(dateStr: string): number {
  const now = new Date();
  const examDate = new Date(dateStr + "T23:59:59");
  const diff = examDate.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function getExamStatus(dateStr: string, startTime: string, endTime: string): ExamStatus {
  const now = new Date();
  const start = new Date(`${dateStr}T${startTime}:00`);
  const end = new Date(`${dateStr}T${endTime}:00`);
  if (now < start) return "upcoming";
  if (now > end) return "completed";
  return "ongoing";
}

export function isExamUpcoming(dateStr: string, startTime: string): boolean {
  const now = new Date();
  const examStart = new Date(`${dateStr}T${startTime}:00`);
  return examStart >= now;
}

export function isExamToday(dateStr: string): boolean {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return dateStr === `${yyyy}-${mm}-${dd}`;
}

export function isThisWeek(dateStr: string): boolean {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  const d = new Date(dateStr + "T00:00:00");
  return d >= startOfWeek && d <= endOfWeek;
}

export function isThisMonth(dateStr: string): boolean {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = now.getMonth();
  const d = new Date(dateStr + "T00:00:00");
  return d.getFullYear() === yyyy && d.getMonth() === mm;
}

export function formatExamDate(dateStr: string): string {
  const d = new Date(dateStr + "T23:59:59");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatExamTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}

export function filterExams(exams: ExamEntry[], filter: FilterType, semester?: string): ExamEntry[] {
  switch (filter) {
    case "upcoming":
      return exams.filter((e) => isExamUpcoming(e.date, e.startTime));
    case "completed":
      return exams.filter((e) => getExamStatus(e.date, e.startTime, e.endTime) === "completed");
    case "thisWeek":
      return exams.filter((e) => isThisWeek(e.date));
    case "thisMonth":
      return exams.filter((e) => isThisMonth(e.date));
    case "semester":
      return semester ? exams.filter((e) => e.semester === semester) : exams;
    default:
      return exams;
  }
}

export function sortExams(exams: ExamEntry[], sort: SortType): ExamEntry[] {
  const sorted = [...exams];
  switch (sort) {
    case "date":
      sorted.sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
      break;
    case "course":
      sorted.sort((a, b) => a.courseCode.localeCompare(b.courseCode));
      break;
    case "creditUnits":
      sorted.sort((a, b) => b.creditUnits - a.creditUnits);
      break;
    case "nearest": {
      const now = new Date().getTime();
      sorted.sort((a, b) => {
        const aTime = new Date(`${a.date}T${a.startTime}:00`).getTime() - now;
        const bTime = new Date(`${b.date}T${b.startTime}:00`).getTime() - now;
        return Math.abs(aTime) - Math.abs(bTime);
      });
      break;
    }
  }
  return sorted;
}

export function searchExams(exams: ExamEntry[], query: string): ExamEntry[] {
  if (!query.trim()) return exams;
  const q = query.toLowerCase();
  return exams.filter(
    (e) =>
      e.courseCode.toLowerCase().includes(q) ||
      e.courseName.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.instructor.toLowerCase().includes(q),
  );
}

export function getColorClasses(color: string): string {
  const colorMap: Record<string, string> = {
    rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    red: "bg-red-500/10 text-red-600 dark:text-red-400",
    orange: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    purple: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  };
  return colorMap[color] || colorMap.rose;
}

export function getStatusColor(status: ExamStatus): string {
  switch (status) {
    case "upcoming": return "bg-primary/10 text-primary";
    case "ongoing": return "bg-warning/10 text-warning";
    case "completed": return "bg-muted text-muted-foreground";
  }
}

export function extractSemesters(exams: ExamEntry[]): string[] {
  const set = new Set(exams.map((e) => e.semester));
  return Array.from(set).sort();
}

export function generateId(): string {
  return crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}
