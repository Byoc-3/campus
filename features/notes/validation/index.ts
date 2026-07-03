import { z } from "zod";

export const noteFormSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title too long"),
  content: z
    .string()
    .min(1, "Content is required")
    .max(10000, "Content too long"),
  fileType: z.string().min(1, "File type is required"),
});

export type NoteFormValues = z.infer<typeof noteFormSchema>;
