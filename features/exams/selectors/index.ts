import { useExamStore } from "@/store/exam-store";
import { useTimetableStore } from "@/store/timetable-store";
import {
  computeCountdown,
  getExamStatus,
  isExamUpcoming,
  isExamToday,
  isThisWeek,
  isThisMonth,
  filterExams,
  sortExams,
  searchExams,
  extractSemesters,
  formatExamDate,
  computeDaysRemaining,
} from "../utils/helpers";
import type { SortType, FilterType, ExamEntry } from "../types";

export function useAllExams() {
  return useExamStore((s) => s.exams);
}

export function useUpcomingExams() {
  const exams = useExamStore((s) => s.exams);
  return exams
    .filter((e) => isExamUpcoming(e.date, e.startTime))
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
}

export function useTodayExams() {
  const exams = useExamStore((s) => s.exams);
  return exams.filter((e) => isExamToday(e.date));
}

export function useCompletedExams() {
  const exams = useExamStore((s) => s.exams);
  return exams.filter((e) => getExamStatus(e.date, e.startTime, e.endTime) === "completed");
}

export function useExamCount() {
  const exams = useExamStore((s) => s.exams);
  return exams.filter((e) => isExamUpcoming(e.date, e.startTime)).length;
}

export function useNearestExam() {
  const exams = useExamStore((s) => s.exams);
  const upcoming = exams
    .filter((e) => isExamUpcoming(e.date, e.startTime))
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
  return upcoming[0] ?? null;
}

export function useAvgCountdown() {
  const exams = useExamStore((s) => s.exams);
  const upcoming = exams.filter((e) => isExamUpcoming(e.date, e.startTime));
  if (upcoming.length === 0) return 0;
  const totalDays = upcoming.reduce((sum, e) => sum + computeDaysRemaining(e.date), 0);
  return Math.round(totalDays / upcoming.length);
}

export function useExamOverview() {
  const exams = useExamStore((s) => s.exams);
  const upcoming = exams.filter((e) => isExamUpcoming(e.date, e.startTime));
  const today = exams.filter((e) => isExamToday(e.date));
  const completed = exams.filter((e) => getExamStatus(e.date, e.startTime, e.endTime) === "completed");
  const nearest = upcoming.length > 0
    ? upcoming.reduce((a, b) => (a.date < b.date || (a.date === b.date && a.startTime < b.startTime) ? a : b))
    : null;
  const avgDays = upcoming.length > 0
    ? Math.round(upcoming.reduce((s, e) => s + computeDaysRemaining(e.date), 0) / upcoming.length)
    : 0;
  return { total: exams.length, upcoming: upcoming.length, today: today.length, completed: completed.length, nearest, avgDays };
}

export function useFilteredExams(searchQuery: string, sort: SortType, filter: FilterType, semester?: string) {
  const exams = useExamStore((s) => s.exams);
  const filtered = filterExams(exams, filter, semester);
  const searched = searchExams(filtered, searchQuery);
  return sortExams(searched, sort);
}

export function useSemesters() {
  const exams = useExamStore((s) => s.exams);
  return extractSemesters(exams);
}

export function useCoursesMissingInTimetable() {
  const exams = useExamStore((s) => s.exams);
  const classes = useTimetableStore((s) => s.classes);
  const timetableCodes = new Set(classes.map((c) => c.courseCode));
  return exams
    .filter((e) => isExamUpcoming(e.date, e.startTime))
    .filter((e) => !timetableCodes.has(e.courseCode))
    .map((e) => ({ courseCode: e.courseCode, courseName: e.courseName }));
}
