export interface ExamFormData {
  courseCode: string;
  courseName: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  semester: string;
  creditUnits: number;
  instructor: string;
  color: string;
  notes: string;
}

export interface ExamEntry extends ExamFormData {
  id: string;
}

export interface ExamStore {
  exams: ExamEntry[];
  addExam: (data: ExamFormData) => void;
  updateExam: (id: string, data: ExamFormData) => void;
  deleteExam: (id: string) => void;
}

export const EXAM_COLORS = [
  { value: "rose", label: "Rose", bg: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  { value: "red", label: "Red", bg: "bg-red-500/10 text-red-600 dark:text-red-400" },
  { value: "orange", label: "Orange", bg: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
  { value: "amber", label: "Amber", bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { value: "purple", label: "Purple", bg: "bg-purple-500/10 text-purple-600 dark:text-purple-400" },
  { value: "emerald", label: "Emerald", bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
] as const;

export type SortType = "date" | "course" | "creditUnits" | "nearest";

export type FilterType = "all" | "upcoming" | "completed" | "thisWeek" | "thisMonth" | "semester";

export type ExamStatus = "upcoming" | "ongoing" | "completed";
