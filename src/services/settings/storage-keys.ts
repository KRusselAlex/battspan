/** Everything the app stores. "Delete all data" removes each key in this list. */
export const STORAGE_KEYS = ['language', 'reportedHealth', 'introductionSeen'] as const;

export type StorageKey = (typeof STORAGE_KEYS)[number];
