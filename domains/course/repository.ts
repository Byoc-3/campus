import type { Course } from "./types";
import type { CreateCourseSchema } from "./validation";

export interface CourseRepository {
  findAll(): Promise<Course[]>;
  findById(id: string): Promise<Course | null>;
  findBySemester(semesterId: string): Promise<Course[]>;
  findByUser(userId: string): Promise<Course[]>;
  findByCode(code: string): Promise<Course | null>;
  create(data: CreateCourseSchema): Promise<Course>;
  update(id: string, data: Partial<Course>): Promise<Course>;
  delete(id: string): Promise<void>;
}
