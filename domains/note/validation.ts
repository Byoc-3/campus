import { z } from "zod";
import { nonEmptyStringSchema } from "../shared/validation";

export const noteSchema = z.object({
  id: z.string(),
  userId: z.string(),
  courseId: z.string().nullable(),
  semesterId: z.string().nullable(),
  title: nonEmptyStringSchema.max(200),
  content: z.string().max(50000).default(""),
  fileType: z.enum(["PDF", "MD", "DOCX", "TXT", "IMAGE", "OTHER"]),
  tags: z.array(z.string().max(50)).default([]),
  isArchived: z.boolean().default(false),
  lastOpened: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createNoteSchema = z.object({
  courseId: z.string().nullable().optional(),
  title: nonEmptyStringSchema.max(200),
  content: z.string().max(50000).default(""),
  fileType: z.enum(["PDF", "MD", "DOCX", "TXT", "IMAGE", "OTHER"]).default("MD"),
  tags: z.array(z.string().max(50)).default([]),
});

export type NoteSchema = z.infer<typeof noteSchema>;
export type CreateNoteSchema = z.infer<typeof createNoteSchema>;
