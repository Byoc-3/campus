import type { Assignment } from "./types";
import type { CreateAssignmentSchema } from "./validation";

export interface AssignmentRepository {
  findAll(): Promise<Assignment[]>;
  findById(id: string): Promise<Assignment | null>;
  findByCourse(courseId: string): Promise<Assignment[]>;
  findByUser(userId: string): Promise<Assignment[]>;
  findBySemester(semesterId: string): Promise<Assignment[]>;
  findOverdue(): Promise<Assignment[]>;
  findDueSoon(days: number): Promise<Assignment[]>;
  create(data: CreateAssignmentSchema & { userId: string; semesterId: string; courseCode: string; courseName: string }): Promise<Assignment>;
  update(id: string, data: Partial<Assignment>): Promise<Assignment>;
  delete(id: string): Promise<void>;
}
