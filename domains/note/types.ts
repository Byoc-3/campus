import type { Entity, Timestamps } from "../shared/types";

export type NoteFileType = "PDF" | "MD" | "DOCX" | "TXT" | "IMAGE" | "OTHER";

export interface Note extends Entity, Timestamps {
  userId: string;
  courseId: string | null;
  semesterId: string | null;
  title: string;
  content: string;
  fileType: NoteFileType;
  tags: string[];
  isArchived: boolean;
  lastOpened: string;
}
