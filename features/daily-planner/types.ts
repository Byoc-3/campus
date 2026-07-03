import type { Priority } from "@/domains/shared/types";
export type { Priority };
import type { ClassEntry } from "@/features/timetable/types";
import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";

export type TimelineBlockType = "class" | "study" | "break" | "free" | "exam";

export interface TimelineBlock {
  id: string;
  type: TimelineBlockType;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  title: string;
  description: string;
  courseCode?: string;
  courseName?: string;
  priority?: Priority;
  sourceId?: string;
}

export interface StudyBlock {
  id: string;
  courseCode: string;
  courseName: string;
  durationMinutes: number;
  priority: Priority;
  reason: string;
  type: "exam_revision" | "assignment_work" | "catch_up";
  suggestedStart: string;
  suggestedEnd: string;
  sourceId: string;
  dueDate?: string;
}

export interface WorkloadMetrics {
  estimatedStudyMinutesToday: number;
  totalPendingAssignments: number;
  overdueCount: number;
  upcomingExamsCount: number;
  weeklyDeadlineCount: number;
  weeklyStudyMinutes: number;
  workloadLevel: "light" | "moderate" | "heavy" | "overloaded";
}

export interface TimeAnalysisResult {
  totalFreeMinutes: number;
  longestBlockMinutes: number;
  nextCommitment: string | null;
  hasGaps: boolean;
  blocks: { start: string; end: string; durationMinutes: number }[];
}

export interface Recommendation {
  id: string;
  type:
    | "focus"
    | "deadline_alert"
    | "exam_alert"
    | "free_time_tip"
    | "break_suggestion"
    | "workload_warning"
    | "plan_summary";
  message: string;
  action: string;
  priority: number;
  relatedCourse?: string;
  relatedId?: string;
}

export interface DailyPlan {
  date: string;
  generatedAt: string;
  timeline: TimelineBlock[];
  studyBlocks: StudyBlock[];
  workload: WorkloadMetrics;
  timeAnalysis: TimeAnalysisResult;
  recommendations: Recommendation[];
  metadata: {
    source: "engine";
    computationTimeMs: number;
  };
}

export interface DailyPlanInput {
  classes: ClassEntry[];
  assignments: Assignment[];
  exams: ExamEntry[];
  goals: string[];
  level: string;
  currentSemester: string;
}
