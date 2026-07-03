import { useMemo } from "react";
import { useAssignmentStore } from "@/store/assignment-store";
import { useTimetableStore } from "@/store/timetable-store";
import { useExamStore } from "@/store/exam-store";
import {
  computeTodayFocus,
  computeAcademicSummary,
  computeUrgencyScores,
  computeStudySuggestions,
  detectConflicts,
  computeFreeTimeAnalysis,
  computeWeeklyProgress,
} from "../services";
import type { TodayFocus, AcademicSummary, UrgencyScore, StudySuggestion, WorkloadConflict, FreeTimeAnalysis, WeeklyProgress } from "../types";

export function useTodayFocus(): TodayFocus {
  const assignments = useAssignmentStore((s) => s.assignments);
  const classes = useTimetableStore((s) => s.classes);
  const exams = useExamStore((s) => s.exams);
  return useMemo(
    () => computeTodayFocus(assignments, exams, classes),
    [assignments, exams, classes],
  );
}

export function useAcademicSummary(): AcademicSummary {
  const assignments = useAssignmentStore((s) => s.assignments);
  const classes = useTimetableStore((s) => s.classes);
  const exams = useExamStore((s) => s.exams);
  return useMemo(
    () => computeAcademicSummary(assignments, exams, classes),
    [assignments, exams, classes],
  );
}

export function useUrgencyScores(): UrgencyScore[] {
  const assignments = useAssignmentStore((s) => s.assignments);
  const exams = useExamStore((s) => s.exams);
  return useMemo(
    () => computeUrgencyScores(assignments, exams),
    [assignments, exams],
  );
}

export function useHighestUrgencyScore(): UrgencyScore | null {
  const scores = useUrgencyScores();
  return useMemo(() => (scores.length > 0 ? scores[0] : null), [scores]);
}

export function useStudySuggestions(): StudySuggestion[] {
  const assignments = useAssignmentStore((s) => s.assignments);
  const classes = useTimetableStore((s) => s.classes);
  const exams = useExamStore((s) => s.exams);
  return useMemo(
    () => computeStudySuggestions(assignments, exams, classes),
    [assignments, exams, classes],
  );
}

export function useConflictDetection(): WorkloadConflict[] {
  const assignments = useAssignmentStore((s) => s.assignments);
  const classes = useTimetableStore((s) => s.classes);
  const exams = useExamStore((s) => s.exams);
  return useMemo(
    () => detectConflicts(assignments, exams, classes),
    [assignments, exams, classes],
  );
}

export function useFreeTimeAnalysis(): FreeTimeAnalysis {
  const classes = useTimetableStore((s) => s.classes);
  return useMemo(
    () => computeFreeTimeAnalysis(classes),
    [classes],
  );
}

export function useWeeklyProgress(): WeeklyProgress {
  const assignments = useAssignmentStore((s) => s.assignments);
  return useMemo(
    () => computeWeeklyProgress(assignments),
    [assignments],
  );
}
