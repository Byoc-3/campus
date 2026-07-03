import type { Entity, Timestamps, Priority, AssignmentStatus } from "../shared/types";

export interface Assignment extends Entity, Timestamps {
  userId: string;
  courseId: string;
  semesterId: string;
  title: string;
  description: string;
  courseCode: string;
  courseName: string;
  dueDate: string;
  priority: Priority;
  status: AssignmentStatus;
  progress: number;
  estimatedHours: number;
}
