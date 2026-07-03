export interface TodayFocus {
  type: "exam" | "assignment" | "class" | "review" | "free";
  title: string;
  description: string;
  action: string;
  priority: "critical" | "high" | "medium" | "low";
  relatedCourse?: string;
  relatedId?: string;
}

export interface AcademicSummary {
  pendingAssignments: number;
  completedAssignments: number;
  upcomingExams: number;
  classesToday: number;
  overdueWork: number;
  weeklyWorkloadScore: number;
  totalAssignments: number;
  completionRate: number;
}

export interface UrgencyScore {
  id: string;
  type: "assignment" | "exam";
  label: string;
  courseCode: string;
  score: number;
  factors: {
    daysRemaining: number;
    baseScore: number;
    dueDateContribution: number;
    priorityContribution: number;
    overdueContribution: number;
  };
}

export interface StudySuggestion {
  id: string;
  type: "exam_revision" | "assignment_work" | "catch_up" | "gap_utilization" | "relax";
  message: string;
  action: string;
  priority: number;
  relatedCourse?: string;
}

export interface WorkloadConflict {
  id: string;
  type: "assignment_exam_overlap" | "exam_overlap" | "high_workload_day" | "large_gap" | "deadline_cluster";
  severity: "critical" | "warning" | "info";
  date: string;
  description: string;
  items: string[];
}

export interface FreeTimeBlock {
  start: string;
  end: string;
  durationMinutes: number;
}

export interface FreeTimeAnalysis {
  totalFreeMinutes: number;
  longestBlockMinutes: number;
  blocks: FreeTimeBlock[];
  availableWindows: { start: string; end: string; durationMinutes: number }[];
}

export interface WeeklyProgress {
  completionPercentage: number;
  assignmentTrend: "improving" | "stable" | "declining";
  upcomingDeadlines: number;
  studyConsistencyScore: number;
  totalCompletedThisWeek: number;
  totalPending: number;
}
