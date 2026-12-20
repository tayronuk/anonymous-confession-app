/**
 * Native-only bootstrap: URL polyfill required by Supabase on React Native.
 * Metro bundles this file on iOS/Android instead of client.ts.
 */
import 'react-native-url-polyfill/auto';

export { getSupabase, supabase } from './create-supabase-client';
