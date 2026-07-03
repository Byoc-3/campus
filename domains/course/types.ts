import type { Entity, Timestamps } from "../shared/types";

export interface Course extends Entity, Timestamps {
  semesterId: string;
  userId: string;
  code: string;
  name: string;
  creditUnits: number;
  lecturer: string | null;
  venue: string | null;
  color: string;
  syllabus: string | null;
  faculty: string | null;
  department: string | null;
}
