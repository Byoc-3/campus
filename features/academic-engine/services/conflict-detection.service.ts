import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { ClassEntry } from "@/features/timetable/types";
import type { WorkloadConflict } from "../types";
import { getToday, timeToMinutes, generateId } from "../utils";

function groupByDate(items: { dueDate: string; courseCode: string; title: string }[]): Record<string, string[]> {
  return items.reduce<Record<string, string[]>>((acc, item) => {
    if (!acc[item.dueDate]) acc[item.dueDate] = [];
    acc[item.dueDate].push(`${item.courseCode}: ${item.title}`);
    return acc;
  }, {});
}

function getCurrentDay(): number {
  return new Date().getDay();
}

export function detectConflicts(
  assignments: Assignment[],
  exams: ExamEntry[],
  classes: ClassEntry[],
): WorkloadConflict[] {
  const today = getToday();
  const conflicts: WorkloadConflict[] = [];

  const pendingAssignments = assignments.filter((a) => a.status !== "completed");
  const upcomingExams = exams.filter((e) => e.date >= today);

  for (const exam of upcomingExams) {
    const sameDayAssignments = pendingAssignments.filter((a) => a.dueDate === exam.date);
    if (sameDayAssignments.length > 0) {
      conflicts.push({
        id: generateId(),
        type: "assignment_exam_overlap",
        severity: "critical",
        date: exam.date,
        description: `Assignment due on exam day for ${exam.courseCode}. You have ${sameDayAssignments.length} assignment${sameDayAssignments.length === 1 ? "" : "s"} due the same day as your exam.`,
        items: [`${exam.courseCode} exam`, ...sameDayAssignments.map((a) => `${a.courseCode}: ${a.title}`)],
      });
    }
  }

  const sameDayExams = upcomingExams.reduce<Record<string, ExamEntry[]>>((acc, e) => {
    if (!acc[e.date]) acc[e.date] = [];
    acc[e.date].push(e);
    return acc;
  }, {});

  for (const [date, dayExams] of Object.entries(sameDayExams)) {
    for (let i = 0; i < dayExams.length; i++) {
      for (let j = i + 1; j < dayExams.length; j++) {
        const a = dayExams[i];
        const b = dayExams[j];
        const aStart = timeToMinutes(a.startTime);
        const aEnd = timeToMinutes(a.endTime);
        const bStart = timeToMinutes(b.startTime);
        const bEnd = timeToMinutes(b.endTime);
        if (aStart < bEnd && bStart < aEnd) {
          conflicts.push({
            id: generateId(),
            type: "exam_overlap",
            severity: "critical",
            date,
            description: `${a.courseCode} and ${b.courseCode} exams overlap on ${date}.`,
            items: [`${a.courseCode} (${a.startTime}–${a.endTime})`, `${b.courseCode} (${b.startTime}–${b.endTime})`],
          });
        }
      }
    }
  }

  const deadlinesByDate = groupByDate(pendingAssignments);

  for (const [date, items] of Object.entries(deadlinesByDate)) {
    if (items.length >= 3) {
      conflicts.push({
        id: generateId(),
        type: "high_workload_day",
        severity: "warning",
        date,
        description: `Heavy workload on ${date}. You have ${items.length} assignments due.`,
        items,
      });
    }
  }

  const todayClasses = classes.filter((c) => c.day === getCurrentDay());
  const sortedClasses = [...todayClasses].sort(
    (a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime),
  );

  for (let i = 1; i < sortedClasses.length; i++) {
    const prev = sortedClasses[i - 1];
    const curr = sortedClasses[i];
    const gap = timeToMinutes(curr.startTime) - timeToMinutes(prev.endTime);
    if (gap >= 180) {
      const hours = Math.floor(gap / 60);
      conflicts.push({
        id: generateId(),
        type: "large_gap",
        severity: "info",
        date: getToday(),
        description: `Large ${hours}-hour gap between ${prev.courseCode} and ${curr.courseCode}. Consider using this time for study.`,
        items: [`${prev.courseCode} ends at ${prev.endTime}`, `${curr.courseCode} starts at ${curr.startTime}`],
      });
    }
  }

  const groupedByDate = groupByDate(pendingAssignments);

  for (const [date, items] of Object.entries(groupedByDate)) {
    if (items.length >= 2) {
      conflicts.push({
        id: generateId(),
        type: "deadline_cluster",
        severity: "warning",
        date,
        description: `${items.length} assignments due on ${date}. Plan your time carefully.`,
        items,
      });
    }
  }

  return conflicts;
}
