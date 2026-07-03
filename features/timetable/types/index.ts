export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export const DAY_LABELS: Record<DayOfWeek, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

export const DAY_ABBREVIATIONS: Record<DayOfWeek, string> = {
  0: "Sun",
  1: "Mon",
  2: "Tue",
  3: "Wed",
  4: "Thu",
  5: "Fri",
  6: "Sat",
};

export const DAY_ORDER: DayOfWeek[] = [0, 1, 2, 3, 4, 5, 6];

export const CLASS_COLORS = [
  { value: "blue", label: "Blue", bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400", border: "border-l-blue-500" },
  { value: "amber", label: "Amber", bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400", border: "border-l-amber-500" },
  { value: "rose", label: "Rose", bg: "bg-rose-500/10 text-rose-600 dark:text-rose-400", border: "border-l-rose-500" },
  { value: "emerald", label: "Emerald", bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", border: "border-l-emerald-500" },
  { value: "purple", label: "Purple", bg: "bg-purple-500/10 text-purple-600 dark:text-purple-400", border: "border-l-purple-500" },
  { value: "cyan", label: "Cyan", bg: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400", border: "border-l-cyan-500" },
  { value: "orange", label: "Orange", bg: "bg-orange-500/10 text-orange-600 dark:text-orange-400", border: "border-l-orange-500" },
  { value: "pink", label: "Pink", bg: "bg-pink-500/10 text-pink-600 dark:text-pink-400", border: "border-l-pink-500" },
] as const;

export interface ClassFormData {
  courseCode: string;
  courseName: string;
  lecturer: string;
  venue: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  color: string;
  faculty?: string;
  semester: string;
}

export interface ClassEntry extends ClassFormData {
  id: string;
}

export interface TimetableState {
  classes: ClassEntry[];
}

export interface TimetableStore extends TimetableState {
  addClass: (data: ClassFormData) => void;
  updateClass: (id: string, data: ClassFormData) => void;
  deleteClass: (id: string) => void;
}

export type ViewMode = "week" | "day";

export interface FilterValues {
  day: DayOfWeek | null;
  semester: string | null;
  faculty: string | null;
}
