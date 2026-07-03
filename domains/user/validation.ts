import { z } from "zod";
import { emailSchema, nonEmptyStringSchema } from "../shared/validation";

export const userSchema = z.object({
  id: z.string(),
  email: emailSchema,
  name: nonEmptyStringSchema.max(100),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const profileSchema = z.object({
  id: z.string(),
  userId: z.string(),
  displayName: nonEmptyStringSchema.max(100),
  avatarUrl: z.string().nullable(),
  bio: z.string().max(500).nullable(),
  department: z.string().max(100).nullable(),
  faculty: z.string().max(100).nullable(),
  matricNumber: z.string().max(50).nullable(),
  yearOfStudy: z.number().int().min(1).max(10).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const profileUpdateSchema = z.object({
  displayName: nonEmptyStringSchema.max(100).optional(),
  avatarUrl: z.string().nullable().optional(),
  bio: z.string().max(500).nullable().optional(),
  department: z.string().max(100).nullable().optional(),
  faculty: z.string().max(100).nullable().optional(),
  matricNumber: z.string().max(50).nullable().optional(),
  yearOfStudy: z.number().int().min(1).max(10).nullable().optional(),
});

export type UserSchema = z.infer<typeof userSchema>;
export type ProfileSchema = z.infer<typeof profileSchema>;
export type ProfileUpdateSchema = z.infer<typeof profileUpdateSchema>;
