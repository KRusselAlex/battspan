import Storage from 'expo-sqlite/kv-store';

import { STORAGE_KEYS, type StorageKey } from '@/services/settings/storage-keys';

export const settingsStorage = {
  get: (key: StorageKey): string | null => Storage.getItemSync(key),
  set: (key: StorageKey, value: string): void => Storage.setItemSync(key, value),
  remove: (key: StorageKey): void => void Storage.removeItemSync(key),
  removeAll: (): void => STORAGE_KEYS.forEach((key) => Storage.removeItemSync(key)),
};
