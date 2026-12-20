import type { Profile, UpdateProfileInput } from '@/lib/types/database';

import { supabase } from './client';

export async function fetchProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('[fetchProfile]', error.message);
    return null;
  }

  return data as Profile;
}

export async function updateProfile(
  userId: string,
  input: UpdateProfileInput,
): Promise<{ profile: Profile | null; error: string | null }> {
  const { data, error } = await supabase
    .from('profiles')
    .update(input)
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    return { profile: null, error: error.message };
  }

  return { profile: data as Profile, error: null };
}
