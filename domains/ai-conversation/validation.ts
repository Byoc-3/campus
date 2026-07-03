import { z } from "zod";
import { nonEmptyStringSchema } from "../shared/validation";

export const aiMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: nonEmptyStringSchema.max(10000),
  timestamp: z.string(),
});

export const aiConversationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: nonEmptyStringSchema.max(200),
  type: z.enum(["study_help", "explain", "quiz", "summarize", "general"]),
  courseId: z.string().nullable(),
  messages: z.array(aiMessageSchema).default([]),
  isArchived: z.boolean().default(false),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createAIConversationSchema = z.object({
  title: nonEmptyStringSchema.max(200),
  type: z
    .enum(["study_help", "explain", "quiz", "summarize", "general"])
    .default("general"),
  courseId: z.string().nullable().optional(),
});

export type AIConversationSchema = z.infer<typeof aiConversationSchema>;
export type CreateAIConversationSchema = z.infer<typeof createAIConversationSchema>;
export type AIMessageSchema = z.infer<typeof aiMessageSchema>;
