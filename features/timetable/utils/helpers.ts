import type { ClassEntry, DayOfWeek, FilterValues, ViewMode } from "../types";
import { DAY_ORDER } from "../types";

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function formatTime12h(time24: string): string {
  const [h, m] = time24.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}

export function formatClassTime(start: string, end: string): string {
  return `${formatTime12h(start)} — ${formatTime12h(end)}`;
}

export function getTodayDayOfWeek(): DayOfWeek {
  const jsDay = new Date().getDay();
  return jsDay as DayOfWeek;
}

export function getDayName(day: DayOfWeek): string {
  const names = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday",
  ];
  return names[day];
}

export function getDayAbbreviation(day: DayOfWeek): string {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return names[day];
}

export function sortClassesByTime(classes: ClassEntry[]): ClassEntry[] {
  return [...classes].sort(
    (a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime),
  );
}

export function getClassesByDay(
  classes: ClassEntry[],
  day: DayOfWeek,
): ClassEntry[] {
  return sortClassesByTime(classes.filter((c) => c.day === day));
}

export function getTodayClasses(classes: ClassEntry[]): ClassEntry[] {
  return getClassesByDay(classes, getTodayDayOfWeek());
}

export function getCurrentClass(classes: ClassEntry[]): ClassEntry | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todayClasses = getTodayClasses(classes);

  return (
    todayClasses.find((c) => {
      const start = timeToMinutes(c.startTime);
      const end = timeToMinutes(c.endTime);
      return currentMinutes >= start && currentMinutes < end;
    }) ?? null
  );
}

export function getNextClass(classes: ClassEntry[]): ClassEntry | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todayClasses = getTodayClasses(classes);

  return (
    todayClasses.find((c) => timeToMinutes(c.startTime) > currentMinutes) ??
    null
  );
}

export function getRemainingClassesToday(classes: ClassEntry[]): ClassEntry[] {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return getTodayClasses(classes).filter(
    (c) => timeToMinutes(c.endTime) > currentMinutes,
  );
}

export function getUpcomingClasses(
  classes: ClassEntry[],
  limit = 5,
): ClassEntry[] {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const today = getTodayDayOfWeek();

  const futureClasses = classes
    .filter((c) => {
      if (c.day > today) return true;
      if (c.day === today) return timeToMinutes(c.startTime) > currentMinutes;
      return false;
    })
    .sort((a, b) => {
      if (a.day !== b.day) return a.day - b.day;
      return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
    });

  return futureClasses.slice(0, limit);
}

export function searchClasses(
  classes: ClassEntry[],
  query: string,
): ClassEntry[] {
  if (!query.trim()) return classes;
  const q = query.toLowerCase();
  return classes.filter(
    (c) =>
      c.courseCode.toLowerCase().includes(q) ||
      c.courseName.toLowerCase().includes(q) ||
      c.lecturer.toLowerCase().includes(q) ||
      c.venue.toLowerCase().includes(q),
  );
}

export function filterClasses(
  classes: ClassEntry[],
  filters: FilterValues,
): ClassEntry[] {
  let result = classes;

  if (filters.day !== null) {
    result = result.filter((c) => c.day === filters.day);
  }
  if (filters.semester) {
    result = result.filter((c) => c.semester === filters.semester);
  }
  if (filters.faculty) {
    result = result.filter((c) => c.faculty === filters.faculty);
  }

  return result;
}

export function getAllSemesters(classes: ClassEntry[]): string[] {
  return [...new Set(classes.map((c) => c.semester))].sort();
}

export function getAllFaculties(classes: ClassEntry[]): string[] {
  return [...new Set(classes.map((c) => c.faculty).filter((f): f is string => !!f))].sort();
}

export function getColorClasses(
  color: string,
): { bg: string; border: string } {
  const colorMap: Record<string, { bg: string; border: string }> = {
    blue: {
      bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      border: "border-l-blue-500",
    },
    amber: {
      bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      border: "border-l-amber-500",
    },
    rose: {
      bg: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      border: "border-l-rose-500",
    },
    emerald: {
      bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      border: "border-l-emerald-500",
    },
    purple: {
      bg: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      border: "border-l-purple-500",
    },
    cyan: {
      bg: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
      border: "border-l-cyan-500",
    },
    orange: {
      bg: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
      border: "border-l-orange-500",
    },
    pink: {
      bg: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
      border: "border-l-pink-500",
    },
  };
  return colorMap[color] ?? colorMap.blue;
}

export function generateId(): string {
  return crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}
