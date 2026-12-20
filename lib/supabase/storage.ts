import type { SupportedStorage } from '@supabase/supabase-js';

/**
 * SSR-safe in-memory fallback used during static web rendering
 * when `window` / `localStorage` are unavailable.
 */
const memoryStore = new Map<string, string>();

function canUseLocalStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

/**
 * Web auth storage — never touches AsyncStorage.
 * Guards all access so Expo static/SSR builds do not throw.
 */
export const authStorage: SupportedStorage = {
  getItem: (key: string) => {
    if (canUseLocalStorage()) {
      return Promise.resolve(window.localStorage.getItem(key));
    }
    return Promise.resolve(memoryStore.get(key) ?? null);
  },
  setItem: (key: string, value: string) => {
    if (canUseLocalStorage()) {
      window.localStorage.setItem(key, value);
    } else {
      memoryStore.set(key, value);
    }
    return Promise.resolve();
  },
  removeItem: (key: string) => {
    if (canUseLocalStorage()) {
      window.localStorage.removeItem(key);
    } else {
      memoryStore.delete(key);
    }
    return Promise.resolve();
  },
};
