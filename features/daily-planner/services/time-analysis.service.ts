import type { FreeTimeAnalysis } from "@/features/academic-engine/types";
import type { TimeAnalysisResult } from "../types";
import { timeToMinutes } from "../utils";

export function analyzeTime(freeTimeAnalysis: FreeTimeAnalysis, nowMinutes: number): TimeAnalysisResult {

  const futureBlocks = freeTimeAnalysis.blocks.filter(
    (b) => timeToMinutes(b.end) > nowMinutes,
  );

  const nextCommitment = futureBlocks.length > 0
    ? futureBlocks[futureBlocks.length - 1].start
    : null;

  return {
    totalFreeMinutes: freeTimeAnalysis.totalFreeMinutes,
    longestBlockMinutes: freeTimeAnalysis.longestBlockMinutes,
    nextCommitment,
    hasGaps: futureBlocks.length > 1,
    blocks: futureBlocks.map((b) => ({
      start: b.start,
      end: b.end,
      durationMinutes: b.durationMinutes,
    })),
  };
}
