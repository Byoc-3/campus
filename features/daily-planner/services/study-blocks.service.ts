import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { UrgencyScore, FreeTimeBlock } from "@/features/academic-engine/types";
import type { StudyBlock } from "../types";
import { generateId, timeToMinutes, minutesToTime, getDaysBetween, getToday } from "../utils";

interface UrgencyStudyMap {
  assignment: { label: string; courseCode: string } & Pick<Assignment, "title" | "courseName" | "dueDate">;
  exam: { label: string; courseCode: string } & Pick<ExamEntry, "courseName" | "date">;
}

export function generateStudyBlocks(
  urgencyScores: UrgencyScore[],
  assignments: Assignment[],
  exams: ExamEntry[],
  freeWindows: FreeTimeBlock[],
): StudyBlock[] {
  const critical = urgencyScores.filter((u) => u.score >= 60);
  const moderate = urgencyScores.filter((u) => u.score >= 40 && u.score < 60);

  const studyBlocks: StudyBlock[] = [];
  const assignMap = new Map(assignments.map((a) => [a.id, a]));
  const examMap = new Map(exams.map((e) => [e.id, e]));

  const windows = freeWindows.map((w) => ({ ...w }));
  let windowIdx = 0;

  function assignBlock(
    score: UrgencyScore,
    minMinutes: number,
    maxMinutes: number,
  ): void {
    if (windowIdx >= windows.length) return;

    const win = windows[windowIdx];
    const winDur = timeToMinutes(win.end) - timeToMinutes(win.start);
    const duration = Math.min(maxMinutes, Math.max(minMinutes, winDur));

    if (duration < minMinutes) return;

    const assignment = score.type === "assignment" ? assignMap.get(score.id) : null;
    const exam = score.type === "exam" ? examMap.get(score.id) : null;
    const courseName = assignment?.courseName ?? exam?.courseName ?? score.courseCode;
    const dueDate = assignment?.dueDate;

    const startMin = timeToMinutes(win.start);
    const studyEndMin = startMin + duration;

    studyBlocks.push({
      id: generateId(),
      courseCode: score.courseCode,
      courseName,
      durationMinutes: duration,
      priority: score.score >= 80 ? "high" : score.score >= 60 ? "medium" : "low",
      reason: score.score >= 80
        ? "Critical urgency — act now"
        : score.score >= 60
          ? "High urgency — plan today"
          : "Moderate urgency — good to make progress",
      type: score.type === "exam" ? "exam_revision" : score.type === "assignment" ? "assignment_work" : "catch_up",
      suggestedStart: minutesToTime(startMin),
      suggestedEnd: minutesToTime(studyEndMin),
      sourceId: score.id,
      dueDate,
    });

    windows[windowIdx] = {
      start: minutesToTime(studyEndMin),
      end: win.end,
      durationMinutes: timeToMinutes(win.end) - studyEndMin,
    };
  }

  for (const score of critical) {
    const assignment = assignMap.get(score.id);
    const dur = assignment?.estimatedHours
      ? Math.min(120, assignment.estimatedHours * 60)
      : 60;
    assignBlock(score, 25, dur);
  }

  for (const score of moderate) {
    assignBlock(score, 20, 45);
  }

  return studyBlocks;
}
