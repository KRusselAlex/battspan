import { MAX_SPACING, READING_INTERVAL, splitReadings, type Reading } from './reading';

const HOUR = 3_600_000;
/** How late a change may be noticed. An assumption until measured on a device. */
const TIMING_ERROR = READING_INTERVAL;

export interface DrainResult {
  /** Drops of the level that could be timed in one uninterrupted stretch. */
  changes: number;
  /** Percentage points per hour. */
  rate: { low: number; high: number } | null;
  quality: 'low' | 'moderate' | null;
}

/**
 * CALC-E, version 1. See docs/technical/CALCULATION_REGISTRY.md.
 * It times the moments when the level changes, because a level rounded to 5% is only exact there.
 */
export function drainRate(readings: Reading[]): DrainResult {
  const stretches = splitReadings(
    readings,
    (previous, next) =>
      next.at - previous.at > MAX_SPACING ||
      next.state !== 'unplugged' ||
      previous.state !== 'unplugged' ||
      next.lowPower !== previous.lowPower ||
      next.level > previous.level,
  );
  return stretches
    .map(measure)
    .reduce((best, result) => (result.changes > best.changes ? result : best), measure([]));
}

function measure(stretch: Reading[]): DrainResult {
  const drops = stretch.filter((reading, index) => index > 0 && reading.level < stretch[index - 1].level);
  const none: DrainResult = { changes: drops.length, rate: null, quality: null };
  if (drops.length < 2) return none;

  const first = drops[0];
  const last = drops[drops.length - 1];
  const time = last.at - first.at;
  if (time <= 2 * TIMING_ERROR) return none;
  const points = first.level - last.level;
  return {
    changes: drops.length,
    rate: {
      low: points / ((time + 2 * TIMING_ERROR) / HOUR),
      high: points / ((time - 2 * TIMING_ERROR) / HOUR),
    },
    quality: drops.length >= 3 ? 'moderate' : 'low',
  };
}

/** Rounds outwards to half points, so the display never looks more exact than the data. */
export function displayRate({ low, high }: { low: number; high: number }) {
  return { low: Math.floor(low * 2) / 2, high: Math.ceil(high * 2) / 2 };
}
