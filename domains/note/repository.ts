import type { Note } from "./types";
import type { CreateNoteSchema } from "./validation";

export interface NoteRepository {
  findAll(): Promise<Note[]>;
  findById(id: string): Promise<Note | null>;
  findByCourse(courseId: string): Promise<Note[]>;
  findByUser(userId: string): Promise<Note[]>;
  findByTag(tag: string): Promise<Note[]>;
  search(query: string): Promise<Note[]>;
  create(data: CreateNoteSchema & { userId: string }): Promise<Note>;
  update(id: string, data: Partial<Note>): Promise<Note>;
  delete(id: string): Promise<void>;
  archive(id: string): Promise<void>;
}
