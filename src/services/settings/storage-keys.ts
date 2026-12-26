/**
 * Everything the app stores, except battery readings (see reading-storage.ts).
 * "Delete all data" removes each key in this list.
 */
export const STORAGE_KEYS = [
  'language',
  'reportedHealth',
  'introductionSeen',
  'monitoring',
  'activeTest',
  'tests',
  'analyticsReports',
  'reportHistory',
] as const;

export type StorageKey = (typeof STORAGE_KEYS)[number];
