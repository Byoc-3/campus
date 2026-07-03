import type { User, Session, AuthError } from "@supabase/supabase-js";

export type { User, Session, AuthError };

export interface SignUpParams {
  email: string;
  password: string;
  fullName: string;
}

export interface SignInParams {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  session: Session | null;
  isInitializing: boolean;
  isAuthenticated: boolean;
  error: AuthError | null;
}

export type AuthChangeEvent =
  | "SIGNED_IN"
  | "SIGNED_OUT"
  | "USER_UPDATED"
  | "INITIAL_SESSION"
  | "PASSWORD_RECOVERY"
  | "TOKEN_REFRESHED"
  | "MFA_CHALLENGE_VERIFIED";
