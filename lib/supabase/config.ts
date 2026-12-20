const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error('Supabase settings are missing. Copy .env.example to .env and fill it in.');
}

export const SUPABASE_CONFIG = { url, anonKey };
