import { MAX_SPACING, READING_INTERVAL, splitReadings, type Reading } from './reading';

const HOUR = 3_600_000;
/** How late a change may be noticed. An assumption until measured on a device. */
const TIMING_ERROR = READING_INTERVAL;

/** Which way the level moves. */
export type Direction = 'drain' | 'charge';

export interface RateResult {
  /** Changes of the level that could be timed in one uninterrupted stretch. */
  changes: number;
  /** Milliseconds from the first timed change to the last. */
  time: number;
  /** Percentage points per hour. */
  rate: { low: number; high: number } | null;
  quality: 'low' | 'moderate' | null;
}

/**
 * CALC-E (drain) and CALC-F (charge), version 1. See docs/technical/CALCULATION_REGISTRY.md.
 * It times the moments when the level changes, because a level rounded to 5% is only exact there.
 */
export function levelRate(readings: Reading[], direction: Direction): RateResult {
  const state = direction === 'charge' ? 'charging' : 'unplugged';
  const sign = direction === 'charge' ? 1 : -1;
  const stretches = splitReadings(
    readings,
    (previous, next) =>
      next.at - previous.at > MAX_SPACING ||
      next.state !== state ||
      previous.state !== state ||
      next.lowPower !== previous.lowPower ||
      sign * (next.level - previous.level) < 0,
  );
  return stretches
    .map(measure)
    .reduce((best, result) => (result.changes > best.changes ? result : best), measure([]));
}

function measure(stretch: Reading[]): RateResult {
  const changes = stretch.filter(
    (reading, index) => index > 0 && reading.level !== stretch[index - 1].level,
  );
  const first = changes[0];
  const last = changes[changes.length - 1];
  const time = first ? last.at - first.at : 0;
  const none: RateResult = { changes: changes.length, time, rate: null, quality: null };
  if (changes.length < 2 || time <= 2 * TIMING_ERROR) return none;
  const points = Math.abs(first.level - last.level);
  return {
    changes: changes.length,
    time,
    rate: {
      low: points / ((time + 2 * TIMING_ERROR) / HOUR),
      high: points / ((time - 2 * TIMING_ERROR) / HOUR),
    },
    quality: changes.length >= 3 ? 'moderate' : 'low',
  };
}

/** Rounds outwards to half points, so the display never looks more exact than the data. */
export function displayRate({ low, high }: { low: number; high: number }) {
  return { low: Math.floor(low * 2) / 2, high: Math.ceil(high * 2) / 2 };
}
