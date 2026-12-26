import type { Reading } from '@/core/battery/reading';

const KEY = 'readings';
const load = (): Reading[] => JSON.parse(localStorage.getItem(KEY) ?? '[]');

/** The web build is only a development preview, so browser storage is enough. */
export const readingStorage = {
  add: (reading: Reading): void => localStorage.setItem(KEY, JSON.stringify([...load(), reading])),
  between: (from: number, to: number): Reading[] =>
    load().filter(({ at }) => at >= from && at <= to),
  isEmpty: (): boolean => load().length === 0,
  removeAll: (): void => localStorage.removeItem(KEY),
};
