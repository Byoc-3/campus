import type { Entity, Timestamps, SemesterStatus } from "../shared/types";

export interface Semester extends Entity, Timestamps {
  userId: string;
  name: string;
  startDate: string;
  endDate: string;
  status: SemesterStatus;
  academicYear: string;
  term: "First" | "Second" | "Summer";
  isCurrent: boolean;
}
