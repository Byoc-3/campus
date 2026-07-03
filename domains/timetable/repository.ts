import type { ClassSession } from "./types";
import type { CreateClassSessionSchema } from "./validation";

export interface TimetableRepository {
  findAll(): Promise<ClassSession[]>;
  findById(id: string): Promise<ClassSession | null>;
  findByCourse(courseId: string): Promise<ClassSession[]>;
  findByUser(userId: string): Promise<ClassSession[]>;
  findBySemester(semesterId: string): Promise<ClassSession[]>;
  findByDay(day: number): Promise<ClassSession[]>;
  findCurrent(): Promise<ClassSession[]>;
  create(data: CreateClassSessionSchema & { userId: string; semesterId: string; courseCode: string; courseName: string }): Promise<ClassSession>;
  update(id: string, data: Partial<ClassSession>): Promise<ClassSession>;
  delete(id: string): Promise<void>;
}
