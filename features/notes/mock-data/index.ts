import type { NoteEntry } from "../types";

function ago(minutes: number): string {
  return new Date(Date.now() - minutes * 60000).toISOString();
}

export const mockNotes: NoteEntry[] = [
  {
    id: "note-1",
    title: "Data Structures Notes",
    content: "Binary trees, hash maps, and graph traversal algorithms covered in COS 201.",
    fileType: "PDF",
    createdAt: ago(10080),
    updatedAt: ago(120),
    lastOpened: ago(120),
  },
  {
    id: "note-2",
    title: "Linear Algebra Cheat Sheet",
    content: "Vector spaces, matrix operations, eigenvalues, and eigenvectors.",
    fileType: "MD",
    createdAt: ago(20160),
    updatedAt: ago(1440),
    lastOpened: ago(1440),
  },
  {
    id: "note-3",
    title: "Physics Lab Report Template",
    content: "Standard template for PHY 101 lab reports including abstract, method, results, and discussion sections.",
    fileType: "DOCX",
    createdAt: ago(43200),
    updatedAt: ago(2880),
    lastOpened: ago(2880),
  },
  {
    id: "note-4",
    title: "English Essay Draft",
    content: "Argumentative essay on the impact of technology on modern education.",
    fileType: "DOCX",
    createdAt: ago(7200),
    updatedAt: ago(3600),
    lastOpened: ago(3600),
  },
  {
    id: "note-5",
    title: "Database Normalization Notes",
    content: "1NF, 2NF, 3NF, BCNF explained with examples from CSC 301.",
    fileType: "MD",
    createdAt: ago(14400),
    updatedAt: ago(4320),
    lastOpened: ago(4320),
  },
];
