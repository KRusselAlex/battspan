export type ChargeState = 'unknown' | 'unplugged' | 'charging' | 'full';

/** One look at the battery. */
export interface Reading {
  /** Milliseconds since 1970. */
  at: number;
  /** Whole percentage. iOS 17 and later rounds it to 5% steps. */
  level: number;
  state: ChargeState;
  lowPower: boolean;
}

/** Readings are taken every minute. A longer silence means the app was not watching. */
export const READING_INTERVAL = 60_000;
export const MAX_SPACING = 3 * READING_INTERVAL;

/** Same order as `BatteryState` in expo-battery. */
const STATES: ChargeState[] = ['unknown', 'unplugged', 'charging', 'full'];

export function toReading(
  power: { level: number; state: number; lowPower: boolean },
  at: number,
): Reading | null {
  // iOS reports -1 when it does not know the level.
  if (!(power.level >= 0 && power.level <= 1)) return null;
  return {
    at,
    level: Math.round(power.level * 100),
    state: STATES[power.state] ?? 'unknown',
    lowPower: power.lowPower,
  };
}

export function isPluggedIn({ state }: Reading): boolean {
  return state === 'charging' || state === 'full';
}

/** Cuts the readings wherever two neighbours should not be joined. */
export function splitReadings(
  readings: Reading[],
  isBreak: (previous: Reading, next: Reading) => boolean,
): Reading[][] {
  const parts: Reading[][] = [];
  readings.forEach((reading, index) => {
    const previous = readings[index - 1];
    if (!previous || isBreak(previous, reading)) parts.push([reading]);
    else parts[parts.length - 1].push(reading);
  });
  return parts;
}
