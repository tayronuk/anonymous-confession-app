import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SupportedStorage } from '@supabase/supabase-js';

/**
 * Native auth storage — AsyncStorage only (iOS / Android).
 * This file is bundled exclusively on native via the `.native.ts` extension.
 */
export const authStorage: SupportedStorage = AsyncStorage;
