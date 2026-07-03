import type { Entity, Timestamps } from "../shared/types";

export interface User extends Entity, Timestamps {
  email: string;
  name: string;
}

export interface Profile extends Entity, Timestamps {
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  department: string | null;
  faculty: string | null;
  matricNumber: string | null;
  yearOfStudy: number | null;
}

export type ProfileUpdateData = Partial<
  Omit<Profile, keyof Entity | keyof Timestamps | "userId">
>;
