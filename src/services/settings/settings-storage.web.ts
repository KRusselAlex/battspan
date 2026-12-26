/** The web build is only a development preview, so browser storage is enough. */
export const settingsStorage = {
  get: (key: string): string | null => localStorage.getItem(key),
  set: (key: string, value: string): void => localStorage.setItem(key, value),
};
