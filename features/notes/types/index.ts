export interface NoteFormData {
  title: string;
  content: string;
  fileType: string;
}

export interface NoteEntry extends NoteFormData {
  id: string;
  createdAt: string;
  updatedAt: string;
  lastOpened: string;
}

export interface NoteStore {
  notes: NoteEntry[];
  addNote: (data: NoteFormData) => void;
  updateNote: (id: string, data: Partial<NoteFormData>) => void;
  deleteNote: (id: string) => void;
  openNote: (id: string) => void;
}

export const FILE_TYPES = [
  { value: "PDF", label: "PDF" },
  { value: "MD", label: "Markdown" },
  { value: "DOCX", label: "Document" },
  { value: "TXT", label: "Text" },
  { value: "OTHER", label: "Other" },
] as const;

export type SortType = "title" | "updated" | "created";
