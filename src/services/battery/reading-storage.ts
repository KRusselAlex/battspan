import { openDatabaseSync } from 'expo-sqlite';

import type { ChargeState, Reading } from '@/core/battery/reading';

interface Row {
  at: number;
  level: number;
  state: ChargeState;
  low_power: number;
}

const database = openDatabaseSync('battspan.db');
database.execSync(
  `CREATE TABLE IF NOT EXISTS readings (
    at INTEGER PRIMARY KEY NOT NULL,
    level INTEGER NOT NULL,
    state TEXT NOT NULL,
    low_power INTEGER NOT NULL
  )`,
);

export const readingStorage = {
  add({ at, level, state, lowPower }: Reading): void {
    database.runSync(
      'INSERT OR REPLACE INTO readings (at, level, state, low_power) VALUES (?, ?, ?, ?)',
      [at, level, state, lowPower ? 1 : 0],
    );
  },
  between(from: number, to: number): Reading[] {
    return database
      .getAllSync<Row>('SELECT * FROM readings WHERE at BETWEEN ? AND ? ORDER BY at', [from, to])
      .map(({ at, level, state, low_power }) => ({ at, level, state, lowPower: low_power === 1 }));
  },
  isEmpty: (): boolean => database.getFirstSync('SELECT 1 FROM readings LIMIT 1') === null,
  removeAll: (): void => database.execSync('DELETE FROM readings'),
};
