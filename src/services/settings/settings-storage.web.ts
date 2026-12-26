import { STORAGE_KEYS, type StorageKey } from '@/services/settings/storage-keys';

/** The web build is only a development preview, so browser storage is enough. */
export const settingsStorage = {
  get: (key: StorageKey): string | null => localStorage.getItem(key),
  set: (key: StorageKey, value: string): void => localStorage.setItem(key, value),
  remove: (key: StorageKey): void => localStorage.removeItem(key),
  removeAll: (): void => STORAGE_KEYS.forEach((key) => localStorage.removeItem(key)),
};
