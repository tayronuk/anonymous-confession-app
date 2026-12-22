import { supabase } from './client';

export interface AuthResult {
  error: string | null;
  /** True after sign-up when Supabase wants the email confirmed before the first sign-in. */
  needsConfirmation?: boolean;
}

/** Sign up with email/password. Profile + codename created via DB trigger. */
export async function signUp(email: string, password: string): Promise<AuthResult> {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { error: error?.message ?? null, needsConfirmation: !error && !data.session };
}

/** Sign in with email/password. */
export async function signIn(email: string, password: string): Promise<AuthResult> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return { error: error?.message ?? null };
}

/** Sign out current session. */
export async function signOut(): Promise<AuthResult> {
  const { error } = await supabase.auth.signOut();
  return { error: error?.message ?? null };
}

/** Get current session (null if logged out). */
export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

/** Get current authenticated user id. */
export async function getCurrentUserId(): Promise<string | null> {
  const session = await getSession();
  return session?.user?.id ?? null;
}
