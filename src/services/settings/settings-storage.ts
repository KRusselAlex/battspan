import Storage from 'expo-sqlite/kv-store';

export const settingsStorage = {
  get: (key: string): string | null => Storage.getItemSync(key),
  set: (key: string, value: string): void => Storage.setItemSync(key, value),
};
