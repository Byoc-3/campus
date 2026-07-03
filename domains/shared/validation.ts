import { z } from "zod";

export const idSchema = z.string().uuid("Must be a valid UUID");

export const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Must be YYYY-MM-DD format");

export const timeStringSchema = z
  .string()
  .regex(/^\d{2}:\d{2}$/, "Must be HH:MM format");

export const isoDateTimeSchema = z
  .string()
  .datetime({ message: "Must be a valid ISO datetime" });

export const courseCodeSchema = z
  .string()
  .min(1, "Course code is required")
  .max(20, "Course code must be at most 20 characters");

export const courseNameSchema = z
  .string()
  .min(1, "Course name is required")
  .max(100, "Course name must be at most 100 characters");

export const prioritySchema = z.enum(["low", "medium", "high"]);

export const emailSchema = z.string().email("Must be a valid email");

export const nonEmptyStringSchema = z.string().min(1, "Required");

export const positiveNumberSchema = z.number().positive("Must be positive");

export const creditUnitsSchema = z
  .number()
  .int("Must be an integer")
  .min(1, "Must be at least 1 credit unit")
  .max(30, "Cannot exceed 30 credit units");
