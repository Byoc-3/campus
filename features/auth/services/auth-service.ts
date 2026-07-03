import { createClient } from "@/lib/supabase/browser";
import type { SignUpParams, SignInParams } from "../types/auth-types";

export const authService = {
  signUp({ email, password, fullName }: SignUpParams) {
    const supabase = createClient();
    return supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
      },
    });
  },

  signIn({ email, password }: SignInParams) {
    const supabase = createClient();
    return supabase.auth.signInWithPassword({ email, password });
  },

  signOut() {
    const supabase = createClient();
    return supabase.auth.signOut();
  },

  resetPasswordForEmail(email: string) {
    const supabase = createClient();
    return supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?next=/reset-password`,
    });
  },

  updatePassword(password: string) {
    const supabase = createClient();
    return supabase.auth.updateUser({ password });
  },

  getCurrentUser() {
    const supabase = createClient();
    return supabase.auth.getUser();
  },

  getSession() {
    const supabase = createClient();
    return supabase.auth.getSession();
  },

  refreshSession() {
    const supabase = createClient();
    return supabase.auth.refreshSession();
  },

  subscribeToAuthChanges(callback: (event: string, session: import("@supabase/supabase-js").Session | null) => void) {
    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange(callback);
    return data;
  },
};
