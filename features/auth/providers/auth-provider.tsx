"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User, Session, AuthError } from "@supabase/supabase-js";
import { authService } from "../services/auth-service";
import type { SignUpParams, SignInParams } from "../types/auth-types";

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  isInitializing: boolean;
  isAuthenticated: boolean;
  error: AuthError | null;
  signUp: (params: SignUpParams) => Promise<{ error: AuthError | null }>;
  signIn: (params: SignInParams) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
  updatePassword: (password: string) => Promise<{ error: AuthError | null }>;
  clearError: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [error, setError] = useState<AuthError | null>(null);

  const clearError = useCallback(() => setError(null), []);

  useEffect(() => {
    let cancelled = false;
    let subscription: { unsubscribe: () => void } | null = null;

    const isSupabaseConfigured =
      !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!isSupabaseConfigured) {
      setIsInitializing(false);
      return;
    }

    async function initialize() {
      try {
        const { data } = await authService.getSession();
        if (cancelled) return;

        if (data.session) {
          setSession(data.session);

          try {
            const { data: userData } = await authService.getCurrentUser();
            if (cancelled) return;

            if (userData.user) {
              setUser(userData.user);
            } else {
              setSession(null);
              setUser(null);
            }
          } catch {
            setUser(data.session.user ?? null);
          }
        }
      } catch {
        // Supabase unavailable — skip auth
      }

      if (!cancelled) {
        setIsInitializing(false);
      }
    }

    initialize();

    const { subscription: sub } = authService.subscribeToAuthChanges(
      (event, newSession) => {
        if (cancelled) return;

        setSession(newSession);

        if (event === "SIGNED_OUT") {
          setUser(null);
        } else if (newSession) {
          setUser(newSession.user ?? null);
        }

        if (event === "INITIAL_SESSION") {
          // No-op: initialize() owns isInitializing and includes getUser() validation.
        }
      },
    );

    subscription = sub;

    return () => {
      cancelled = true;
      subscription?.unsubscribe();
    };
  }, []);

  const signUp = useCallback(async (params: SignUpParams) => {
    setError(null);
    const { data, error } = await authService.signUp(params);
    if (error) {
      setError(error);
      return { error };
    }
    if (data.session) {
      setSession(data.session);
      setUser(data.user);
    }
    return { error: null };
  }, []);

  const signIn = useCallback(async (params: SignInParams) => {
    setError(null);
    const { data, error } = await authService.signIn(params);
    if (error) {
      setError(error);
      return { error };
    }
    setSession(data.session);
    setUser(data.user);
    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    setError(null);
    await authService.signOut();
    setUser(null);
    setSession(null);
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    setError(null);
    const { error } = await authService.resetPasswordForEmail(email);
    if (error) {
      setError(error);
      return { error };
    }
    return { error: null };
  }, []);

  const updatePassword = useCallback(async (password: string) => {
    setError(null);
    const { error } = await authService.updatePassword(password);
    if (error) {
      setError(error);
      return { error };
    }
    return { error: null };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      isInitializing,
      isAuthenticated: !!user && !!session,
      error,
      signUp,
      signIn,
      signOut,
      resetPassword,
      updatePassword,
      clearError,
    }),
    [user, session, isInitializing, error, signUp, signIn, signOut, resetPassword, updatePassword, clearError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
