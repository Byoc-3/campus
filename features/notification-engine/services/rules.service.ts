import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { ClassEntry } from "@/features/timetable/types";
import type { Reminder, AutomationContext } from "../types";
import { generateId, getDaysBetween, timeToMinutes, minutesToTime } from "../utils";

function buildTriggerAt(date: string, time: string): string {
  return `${date}T${time}:00.000Z`;
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export interface RuleResult {
  dedupKey: string;
  reminder: Reminder;
}

const baseFields = {
  isRead: false,
  status: "pending" as const,
  snoozedUntil: null,
};

export function generateAssignmentReminders(
  assignments: Assignment[],
  ctx: AutomationContext,
): RuleResult[] {
  const results: RuleResult[] = [];

  for (const a of assignments) {
    if (a.status === "completed") continue;

    const daysUntilDue = getDaysBetween(ctx.today, a.dueDate);
    const effectivePriority = a.status === "overdue"
      ? "critical" as const
      : a.priority === "high"
        ? "high" as const
        : a.priority === "medium"
          ? "medium" as const
          : "low" as const;

    if (a.status === "overdue" || daysUntilDue < 0) {
      const triggerAt = `${ctx.today}T09:00:00.000Z`;
      const now = new Date();
      if (new Date(triggerAt) <= now) {
        results.push({
          dedupKey: `assignment:overdue:${a.id}`,
          reminder: {
            id: generateId(),
            title: `Overdue: ${a.title}`,
            description: `${a.courseCode} — ${a.courseName}. This assignment was due ${Math.abs(daysUntilDue)} day${Math.abs(daysUntilDue) === 1 ? "" : "s"} ago.`,
            triggerAt: now.toISOString(),
            priority: "critical",
            source: "assignment",
            sourceId: a.id,
            ruleId: "assignment_overdue",
            navigationTarget: "/assignments",
            createdAt: `${ctx.today}T00:00:00.000Z`,
            updatedAt: `${ctx.today}T00:00:00.000Z`,
            ...baseFields,
          },
        });
      }
    }

    if (daysUntilDue === 0 && a.status !== "overdue") {
      results.push({
        dedupKey: `assignment:due_today:${a.id}`,
        reminder: {
          id: generateId(),
          title: `Due Today: ${a.title}`,
          description: `${a.courseCode} — ${a.courseName}. Due today!`,
          triggerAt: buildTriggerAt(ctx.today, "08:00"),
          priority: effectivePriority === "critical" ? "high" : effectivePriority,
          source: "assignment",
          sourceId: a.id,
          ruleId: "assignment_due_today",
          navigationTarget: "/assignments",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }

    if (daysUntilDue === 1) {
      results.push({
        dedupKey: `assignment:due_tomorrow:${a.id}`,
        reminder: {
          id: generateId(),
          title: `Due Tomorrow: ${a.title}`,
          description: `${a.courseCode} — ${a.courseName}. Due in 1 day.`,
          triggerAt: buildTriggerAt(addDays(ctx.today, 1), "09:00"),
          priority: effectivePriority === "critical" ? "high" : effectivePriority,
          source: "assignment",
          sourceId: a.id,
          ruleId: "assignment_due_tomorrow",
          navigationTarget: "/assignments",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }

    if (daysUntilDue >= 2 && daysUntilDue <= 7 && a.status !== "overdue") {
      results.push({
        dedupKey: `assignment:due_soon:${a.id}`,
        reminder: {
          id: generateId(),
          title: `Assignment Due Soon: ${a.title}`,
          description: `${a.courseCode} — ${a.courseName}. Due in ${daysUntilDue} days.`,
          triggerAt: buildTriggerAt(ctx.today, "09:00"),
          priority: "medium",
          source: "assignment",
          sourceId: a.id,
          ruleId: "assignment_due_soon",
          navigationTarget: "/assignments",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }
  }

  return results;
}

export function generateExamReminders(
  exams: ExamEntry[],
  ctx: AutomationContext,
): RuleResult[] {
  const results: RuleResult[] = [];
  const offsets = ctx.preferences.reminderOffsets;

  for (const e of exams) {
    const daysUntilExam = getDaysBetween(ctx.today, e.date);
    const examToday = daysUntilExam === 0;
    const examTomorrow = daysUntilExam === 1;
    const examIn3Days = daysUntilExam === 3;
    const examIn7Days = daysUntilExam >= 4 && daysUntilExam <= 7;

    if (daysUntilExam < 0) continue;

    let priority: Reminder["priority"];
    if (daysUntilExam <= 1) priority = "critical";
    else if (daysUntilExam <= 3) priority = "high";
    else priority = "medium";

    if (examToday) {
      const examStartMinutes = timeToMinutes(e.startTime);
      const triggerMinutes = Math.max(0, examStartMinutes - offsets.examToday);
      const triggerTime = minutesToTime(triggerMinutes);
      results.push({
        dedupKey: `exam:today:${e.id}`,
        reminder: {
          id: generateId(),
          title: `Exam Today: ${e.courseCode}`,
          description: `${e.courseName} at ${e.startTime} in ${e.venue}.`,
          triggerAt: buildTriggerAt(ctx.today, triggerTime),
          priority: "critical",
          source: "exam",
          sourceId: e.id,
          ruleId: "exam_today",
          navigationTarget: "/exams",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }

    if (examTomorrow) {
      results.push({
        dedupKey: `exam:tomorrow:${e.id}`,
        reminder: {
          id: generateId(),
          title: `Exam Tomorrow: ${e.courseCode}`,
          description: `${e.courseName} at ${e.startTime}. Final preparation recommended.`,
          triggerAt: buildTriggerAt(addDays(ctx.today, 1), "09:00"),
          priority: "critical",
          source: "exam",
          sourceId: e.id,
          ruleId: "exam_tomorrow",
          navigationTarget: "/exams",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }

    if (examIn3Days) {
      results.push({
        dedupKey: `exam:in_3_days:${e.id}`,
        reminder: {
          id: generateId(),
          title: `Exam in 3 Days: ${e.courseCode}`,
          description: `${e.courseName} on ${e.date}. Start intensive revision.`,
          triggerAt: buildTriggerAt(ctx.today, "09:00"),
          priority: "high",
          source: "exam",
          sourceId: e.id,
          ruleId: "exam_in_3_days",
          navigationTarget: "/exams",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }

    if (examIn7Days) {
      results.push({
        dedupKey: `exam:in_7_days:${e.id}`,
        reminder: {
          id: generateId(),
          title: `Exam in ${daysUntilExam} Days: ${e.courseCode}`,
          description: `${e.courseName} on ${e.date}. Begin revision planning.`,
          triggerAt: buildTriggerAt(ctx.today, "09:00"),
          priority: "medium",
          source: "exam",
          sourceId: e.id,
          ruleId: "exam_in_7_days",
          navigationTarget: "/exams",
          createdAt: `${ctx.today}T00:00:00.000Z`,
          updatedAt: `${ctx.today}T00:00:00.000Z`,
          ...baseFields,
        },
      });
    }
  }

  return results;
}

export function generateClassReminders(
  classes: ClassEntry[],
  ctx: AutomationContext,
): RuleResult[] {
  const results: RuleResult[] = [];
  const offset = ctx.preferences.reminderOffsets.classReminder;

  const todayClasses = classes.filter((c) => c.day === ctx.currentDayOfWeek);

  for (const c of todayClasses) {
    const classStartMinutes = timeToMinutes(c.startTime);
    const triggerMinutes = classStartMinutes - offset;
    const triggerTime = minutesToTime(triggerMinutes);

    if (triggerMinutes <= ctx.nowMinutes) continue;

    results.push({
      dedupKey: `class:starting_soon:${c.id}:${ctx.today}`,
      reminder: {
        id: generateId(),
        title: `Class Soon: ${c.courseCode}`,
        description: `${c.courseName} with ${c.lecturer} at ${c.venue} starting at ${c.startTime}.`,
        triggerAt: buildTriggerAt(ctx.today, triggerTime),
        priority: "medium",
        source: "class",
        sourceId: c.id,
        ruleId: "class_starting_soon",
        navigationTarget: "/timetable",
        createdAt: `${ctx.today}T00:00:00.000Z`,
        updatedAt: `${ctx.today}T00:00:00.000Z`,
        ...baseFields,
      },
    });
  }

  return results;
}

export function generateMorningBriefing(
  ctx: AutomationContext,
): RuleResult[] {
  if (!ctx.preferences.dailyBriefing) return [];

  const briefingTime = ctx.preferences.morningBriefingTime;
  const [h, m] = briefingTime.split(":").map(Number);
  const briefingMinutes = h * 60 + m;

  const triggerDate = `${ctx.today}T${briefingTime}:00.000Z`;

  if (briefingMinutes > ctx.nowMinutes) {
    return [];
  }

  return [{
    dedupKey: `system:morning_briefing:${ctx.today}`,
    reminder: {
      id: generateId(),
      title: "Good Morning! Here's Your Day",
      description: "Review your classes, assignments, and study plan for today.",
      triggerAt: triggerDate,
      priority: "low",
      source: "daily_plan",
      sourceId: ctx.today,
      ruleId: "morning_briefing",
      navigationTarget: "/",
      createdAt: `${ctx.today}T00:00:00.000Z`,
      updatedAt: `${ctx.today}T00:00:00.000Z`,
      ...baseFields,
    },
  }];
}

export function generateWeeklyReview(
  ctx: AutomationContext,
): RuleResult[] {
  if (!ctx.preferences.weeklyReview) return [];

  const reviewDay = ctx.preferences.weeklyReviewDay;
  if (ctx.currentDayOfWeek !== reviewDay) return [];

  const reviewTime = ctx.preferences.weeklyReviewTime;
  const [rh, rm] = reviewTime.split(":").map(Number);
  const reviewMinutes = rh * 60 + rm;

  if (reviewMinutes > ctx.nowMinutes) {
    return [];
  }

  return [{
    dedupKey: `system:weekly_review:${ctx.today}`,
    reminder: {
      id: generateId(),
      title: "Weekly Review",
      description: "Review your progress, pending tasks, and plan the week ahead.",
      triggerAt: buildTriggerAt(ctx.today, reviewTime),
      priority: "low",
      source: "weekly_review",
      sourceId: ctx.today,
      ruleId: "weekly_review",
      navigationTarget: "/",
      createdAt: `${ctx.today}T00:00:00.000Z`,
      updatedAt: `${ctx.today}T00:00:00.000Z`,
      ...baseFields,
    },
  }];
}

export function generateSystemReminders(ctx: AutomationContext): RuleResult[] {
  return [
    ...generateMorningBriefing(ctx),
    ...generateWeeklyReview(ctx),
  ];
}
