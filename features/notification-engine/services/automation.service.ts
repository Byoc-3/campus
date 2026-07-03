import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { ClassEntry } from "@/features/timetable/types";
import type { Reminder, ReminderPreferences, AutomationContext } from "../types";
import { getAutomationContext } from "../types";
import {
  generateAssignmentReminders,
  generateExamReminders,
  generateClassReminders,
  generateSystemReminders,
} from "./rules.service";
import type { RuleResult } from "./rules.service";

export interface AutomationOutput {
  reminders: Reminder[];
  staleKeys: Set<string>;
}

export function runAutomation(
  assignments: Assignment[],
  exams: ExamEntry[],
  classes: ClassEntry[],
  preferences: ReminderPreferences,
  existingReminders: Reminder[],
): AutomationOutput {
  const ctx = getAutomationContext(preferences);

  const allRules: RuleResult[] = [
    ...generateAssignmentReminders(assignments, ctx),
    ...generateExamReminders(exams, ctx),
    ...generateClassReminders(classes, ctx),
    ...generateSystemReminders(ctx),
  ];

  const seen = new Set<string>();
  const newReminders: Reminder[] = [];

  for (const result of allRules) {
    if (seen.has(result.dedupKey)) continue;
    seen.add(result.dedupKey);

    const existing = existingReminders.find((r) =>
      r.source === result.reminder.source &&
      r.sourceId === result.reminder.sourceId &&
      r.ruleId === result.reminder.ruleId
    );

    if (existing) {
      if (existing.triggerAt !== result.reminder.triggerAt && existing.status === "pending") {
        newReminders.push({
          ...result.reminder,
          id: existing.id,
          createdAt: existing.createdAt,
          isRead: existing.isRead,
          status: existing.status,
        });
      } else {
        newReminders.push(existing);
      }
    } else {
      newReminders.push(result.reminder);
    }
  }

  const validKeys = new Set(
    allRules.map((r) => r.reminder.source + ":" + r.reminder.sourceId + ":" + r.reminder.ruleId),
  );

  const staleKeys = new Set<string>();
  for (const r of existingReminders) {
    const key = r.source + ":" + r.sourceId + ":" + r.ruleId;
    if (!validKeys.has(key) && r.status === "pending") {
      staleKeys.add(r.id);
    }
  }

  return { reminders: newReminders, staleKeys };
}
