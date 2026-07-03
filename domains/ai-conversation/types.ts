import type { Entity, Timestamps } from "../shared/types";

export type AIConversationType = "study_help" | "explain" | "quiz" | "summarize" | "general";

export type MessageRole = "user" | "assistant";

export interface AIMessage {
  role: MessageRole;
  content: string;
  timestamp: string;
}

export interface AIConversation extends Entity, Timestamps {
  userId: string;
  title: string;
  type: AIConversationType;
  courseId: string | null;
  messages: AIMessage[];
  isArchived: boolean;
}
