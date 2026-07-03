import type { Exam } from "./types";
import type { CreateExamSchema } from "./validation";

export interface ExamRepository {
  findAll(): Promise<Exam[]>;
  findById(id: string): Promise<Exam | null>;
  findByCourse(courseId: string): Promise<Exam[]>;
  findByUser(userId: string): Promise<Exam[]>;
  findBySemester(semesterId: string): Promise<Exam[]>;
  findUpcoming(days?: number): Promise<Exam[]>;
  create(data: CreateExamSchema & { userId: string; semesterId: string; courseCode: string; courseName: string }): Promise<Exam>;
  update(id: string, data: Partial<Exam>): Promise<Exam>;
  delete(id: string): Promise<void>;
}
