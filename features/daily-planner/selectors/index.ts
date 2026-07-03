import { useMemo } from "react";
import { useAssignmentStore } from "@/store/assignment-store";
import { useTimetableStore } from "@/store/timetable-store";
import { useExamStore } from "@/store/exam-store";
import { useUrgencyScores, useFreeTimeAnalysis } from "@/features/academic-engine/selectors";
import {
  generateTimeline,
  generateStudyBlocks,
  estimateWorkload,
  analyzeTime,
  generateRecommendations,
} from "../services";
import type { DailyPlan } from "../types";
import { getToday, getCurrentMinutes } from "../utils";

export function useDailyPlan(): DailyPlan {
  const nowMinutes = useMemo(() => getCurrentMinutes(), []);
  const currentDay = new Date().getDay();

  const assignments = useAssignmentStore((s) => s.assignments);
  const classes = useTimetableStore((s) => s.classes);
  const exams = useExamStore((s) => s.exams);

  const urgencyScores = useUrgencyScores();
  const freeTimeAnalysis = useFreeTimeAnalysis();

  return useMemo(() => {
    const freeWindows = freeTimeAnalysis.availableWindows.map((w) => ({
      start: w.start,
      end: w.end,
      durationMinutes: w.durationMinutes,
    }));

    const studyBlocks = generateStudyBlocks(urgencyScores, assignments, exams, freeWindows);

    const timeline = generateTimeline(classes, studyBlocks, freeTimeAnalysis, nowMinutes, currentDay);

    const workload = estimateWorkload(assignments, exams);

    const timeAnalysis = analyzeTime(freeTimeAnalysis, nowMinutes);

    const plan: DailyPlan = {
      date: getToday(),
      generatedAt: new Date().toISOString(),
      timeline,
      studyBlocks,
      workload,
      timeAnalysis,
      recommendations: [],
      metadata: {
        source: "engine",
        computationTimeMs: 0,
      },
    };

    plan.recommendations = generateRecommendations(plan);

    return plan;
  }, [assignments, classes, exams, urgencyScores, freeTimeAnalysis]);
}
