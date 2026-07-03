export interface OnboardingClass {
  id: string;
  courseCode: string;
  courseName: string;
  day: string;
  startTime: string;
  endTime: string;
  venue: string;
  color: string;
}

export interface OnboardingCourse {
  id: string;
  courseCode: string;
  courseName: string;
  creditUnits: number;
  lecturer: string;
  color: string;
}

export interface AcademicInfo {
  university: string;
  faculty: string;
  department: string;
  level: string;
  semester: string;
  academicSession: string;
}

export type Goal =
  | "improve_gpa"
  | "never_miss_deadlines"
  | "better_organization"
  | "exam_preparation"
  | "balanced_schedule";

export const GOAL_LABELS: Record<Goal, string> = {
  improve_gpa: "Improve my GPA",
  never_miss_deadlines: "Never miss deadlines",
  better_organization: "Stay better organized",
  exam_preparation: "Prepare for exams",
  balanced_schedule: "Maintain a balanced schedule",
};

export const DAY_OPTIONS = [
  { value: "0", label: "Sunday" },
  { value: "1", label: "Monday" },
  { value: "2", label: "Tuesday" },
  { value: "3", label: "Wednesday" },
  { value: "4", label: "Thursday" },
  { value: "5", label: "Friday" },
  { value: "6", label: "Saturday" },
];

export const LEVEL_OPTIONS = [
  { value: "100", label: "100 Level" },
  { value: "200", label: "200 Level" },
  { value: "300", label: "300 Level" },
  { value: "400", label: "400 Level" },
  { value: "500", label: "500 Level" },
  { value: "600", label: "600 Level" },
];

export const SEMESTER_OPTIONS = [
  { value: "First", label: "First Semester" },
  { value: "Second", label: "Second Semester" },
  { value: "Summer", label: "Summer Semester" },
];

export const COURSE_COLORS = [
  { value: "blue", label: "Blue", bg: "bg-blue-500" },
  { value: "amber", label: "Amber", bg: "bg-amber-500" },
  { value: "rose", label: "Rose", bg: "bg-rose-500" },
  { value: "emerald", label: "Emerald", bg: "bg-emerald-500" },
  { value: "purple", label: "Purple", bg: "bg-purple-500" },
  { value: "cyan", label: "Cyan", bg: "bg-cyan-500" },
  { value: "orange", label: "Orange", bg: "bg-orange-500" },
  { value: "pink", label: "Pink", bg: "bg-pink-500" },
];

export const STEP_LABELS = [
  "Welcome",
  "Academic Info",
  "Schedule",
  "Courses",
  "Goals",
  "Permissions",
  "Ready",
];
