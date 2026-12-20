import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { SUPABASE_CONFIG } from './config';
import { authStorage } from './storage';

let supabaseInstance: SupabaseClient | null = null;

/**
 * Lazily create the Supabase client.
 * Deferred init avoids touching auth storage during SSR/static web renders.
 */
export function getSupabase(): SupabaseClient {
  if (!supabaseInstance) {
    supabaseInstance = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, {
      auth: {
        storage: authStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        flowType: 'pkce',
      },
    });
  }
  return supabaseInstance;
}

/**
 * Shared singleton — proxies to lazy client so importing this module
 * does not initialize Supabase until the first method/property access.
 */
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabase();
    const value = client[prop as keyof SupabaseClient];
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
