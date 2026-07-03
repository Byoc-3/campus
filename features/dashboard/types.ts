import type { Priority } from "@/domains/shared/types";
export { type Priority };

export interface StudentInfo {
  name: string;
}

export interface OverviewData {
  todayClasses: number;
  pendingAssignments: number;
  upcomingExams: number;
  currentCgpa: number;
}

export interface NextAction {
  title: string;
  course: string;
  description: string;
  deadline: string;
}

export interface ClassSchedule {
  id: string;
  courseCode: string;
  courseTitle: string;
  startTime: string;
  endTime: string;
  venue: string;
  lecturer: string;
}

export interface Assignment {
  id: string;
  course: string;
  title: string;
  dueDate: string;
  priority: Priority;
  progress: number;
}

export interface Exam {
  id: string;
  course: string;
  courseCode: string;
  date: string;
  daysRemaining: number;
}

export interface Note {
  id: string;
  title: string;
  lastOpened: string;
  fileType: string;
}

export interface DashboardData {
  student: StudentInfo;
  overview: OverviewData;
  nextAction: NextAction;
  schedule: ClassSchedule[];
  assignments: Assignment[];
  exams: Exam[];
  notes: Note[];
}
