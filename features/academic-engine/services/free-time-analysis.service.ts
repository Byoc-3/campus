import type { ClassEntry } from "@/features/timetable/types";
import type { FreeTimeAnalysis, FreeTimeBlock } from "../types";
import { getCurrentDayOfWeek, timeToMinutes, getCurrentMinutes } from "../utils";

export function computeFreeTimeAnalysis(classes: ClassEntry[]): FreeTimeAnalysis {
  const todayDay = getCurrentDayOfWeek();
  const nowMinutes = getCurrentMinutes();
  const DAY_START = 8 * 60;
  const DAY_END = 22 * 60;

  const todayClasses = classes
    .filter((c) => c.day === todayDay)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  const blocks: FreeTimeBlock[] = [];

  if (todayClasses.length === 0) {
    const duration = DAY_END - Math.max(nowMinutes, DAY_START);
    blocks.push({
      start: formatMinutes(Math.max(nowMinutes, DAY_START)),
      end: formatMinutes(DAY_END),
      durationMinutes: Math.max(0, duration),
    });
  } else {
    const firstStart = timeToMinutes(todayClasses[0].startTime);
    const beforeFirst = firstStart - Math.max(nowMinutes, DAY_START);
    if (beforeFirst > 15) {
      blocks.push({
        start: formatMinutes(Math.max(nowMinutes, DAY_START)),
        end: formatMinutes(firstStart),
        durationMinutes: beforeFirst,
      });
    }

    for (let i = 1; i < todayClasses.length; i++) {
      const prevEnd = timeToMinutes(todayClasses[i - 1].endTime);
      const currStart = timeToMinutes(todayClasses[i].startTime);
      const gap = currStart - Math.max(prevEnd, nowMinutes);
      if (gap > 15) {
        blocks.push({
          start: formatMinutes(Math.max(prevEnd, nowMinutes)),
          end: formatMinutes(currStart),
          durationMinutes: gap,
        });
      }
    }

    const lastEnd = timeToMinutes(todayClasses[todayClasses.length - 1].endTime);
    const afterLast = DAY_END - Math.max(lastEnd, nowMinutes);
    if (afterLast > 15) {
      blocks.push({
        start: formatMinutes(Math.max(lastEnd, nowMinutes)),
        end: formatMinutes(DAY_END),
        durationMinutes: afterLast,
      });
    }
  }

  const totalFreeMinutes = blocks.reduce((sum, b) => sum + b.durationMinutes, 0);
  const longestBlockMinutes = blocks.length > 0 ? Math.max(...blocks.map((b) => b.durationMinutes)) : 0;

  const availableWindows = blocks
    .filter((b) => b.durationMinutes >= 30)
    .map((b) => ({
      start: b.start,
      end: b.end,
      durationMinutes: b.durationMinutes,
    }));

  return { totalFreeMinutes, longestBlockMinutes, blocks, availableWindows };
}

function formatMinutes(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}
