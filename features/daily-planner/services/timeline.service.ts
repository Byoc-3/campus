import type { ClassEntry } from "@/features/timetable/types";
import type { FreeTimeAnalysis } from "@/features/academic-engine/types";
import type { TimelineBlock, StudyBlock } from "../types";
import { timeToMinutes, minutesToTime, generateId } from "../utils";

const DAY_START = 8 * 60;
const DAY_END = 22 * 60;

export function generateTimeline(
  classes: ClassEntry[],
  studyBlocks: StudyBlock[],
  freeTimeAnalysis: FreeTimeAnalysis,
  nowMinutes: number,
  currentDay: number,
): TimelineBlock[] {
  const blocks: TimelineBlock[] = [];

  const todayClassSlots = classes
    .filter((c) => c.day === currentDay)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))
    .map((c) => ({
      start: timeToMinutes(c.startTime),
      end: timeToMinutes(c.endTime),
      entry: c,
    }));

  const freeSlots: { start: number; end: number }[] = [];

  if (todayClassSlots.length === 0) {
    freeSlots.push({ start: Math.max(nowMinutes, DAY_START), end: DAY_END });
  } else {
    const dayStart = Math.max(nowMinutes, DAY_START);
    if (todayClassSlots[0].start - dayStart > 15) {
      freeSlots.push({ start: dayStart, end: todayClassSlots[0].start });
    }
    for (let i = 1; i < todayClassSlots.length; i++) {
      const gapStart = Math.max(todayClassSlots[i - 1].end, nowMinutes);
      const gapEnd = todayClassSlots[i].start;
      if (gapEnd - gapStart > 15) {
        freeSlots.push({ start: gapStart, end: gapEnd });
      }
    }
    const afterLast = DAY_END - Math.max(todayClassSlots[todayClassSlots.length - 1].end, nowMinutes);
    if (afterLast > 15) {
      freeSlots.push({
        start: Math.max(todayClassSlots[todayClassSlots.length - 1].end, nowMinutes),
        end: DAY_END,
      });
    }
  }

  const timeline: { time: number; type: "start" | "end"; payload: any }[] = [];

  for (const slot of todayClassSlots) {
    timeline.push({ time: slot.start, type: "start", payload: slot });
    timeline.push({ time: slot.end, type: "end", payload: slot });
  }

  for (const block of studyBlocks) {
    const s = timeToMinutes(block.suggestedStart);
    const e = timeToMinutes(block.suggestedEnd);
    if (s >= nowMinutes) {
      timeline.push({ time: s, type: "start", payload: block });
      timeline.push({ time: e, type: "end", payload: block });
    }
  }

  timeline.sort((a, b) => a.time - b.time || (a.type === "end" ? -1 : 1));

  let classIdx = 0;
  for (const event of timeline) {
    if (event.type === "start" && "entry" in event.payload) {
      const c = event.payload.entry;
      blocks.push({
        id: generateId(),
        type: "class",
        startTime: c.startTime,
        endTime: c.endTime,
        durationMinutes: timeToMinutes(c.endTime) - timeToMinutes(c.startTime),
        title: c.courseCode,
        description: c.courseName,
        courseCode: c.courseCode,
        courseName: c.courseName,
        sourceId: c.id,
      });
      classIdx++;
    }
    if (event.type === "start" && "suggestedStart" in event.payload) {
      const b = event.payload as StudyBlock;
      blocks.push({
        id: generateId(),
        type: "study",
        startTime: b.suggestedStart,
        endTime: b.suggestedEnd,
        durationMinutes: b.durationMinutes,
        title: `Study: ${b.courseName}`,
        description: b.reason,
        courseCode: b.courseCode,
        courseName: b.courseName,
        priority: b.priority,
        sourceId: b.sourceId,
      });
    }
  }

  buildFreeBlocks(blocks, freeSlots, nowMinutes);
  blocks.sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  return blocks;
}

function buildFreeBlocks(blocks: TimelineBlock[], freeSlots: { start: number; end: number }[], nowMinutes: number): void {
  for (const slot of freeSlots) {
    const occupied = blocks.filter(
      (b) => timeToMinutes(b.startTime) < slot.end && timeToMinutes(b.endTime) > slot.start,
    );
    if (occupied.length === 0 && slot.end - slot.start > 15) {
      blocks.push({
        id: generateId(),
        type: "free",
        startTime: minutesToTime(slot.start),
        endTime: minutesToTime(slot.end),
        durationMinutes: slot.end - slot.start,
        title: "Free Time",
        description: slot.end - slot.start >= 120
          ? "Long free block — good for deep work"
          : slot.end - slot.start >= 60
            ? "Medium free block"
            : "Short break window",
      });
    }
  }
}
