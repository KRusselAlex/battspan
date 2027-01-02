import { levelRate } from '@/core/battery/level-rate';
import { observedPeriods, observedTime } from '@/core/battery/observed-periods';
import { toReading, type Reading } from '@/core/battery/reading';
import {
  interruptedTest,
  needsAnswer,
  parseTests,
  testEndReason,
  testPhase,
} from '@/core/battery/battery-test';
import { calculateFor, LOAD_INTERVAL, LOAD_LENGTH } from '@/core/battery/workload';
import { formatDuration } from '@/core/format-duration';

const MINUTE = 60_000;

/** One reading per minute. `level` gives the battery level at each minute. */
function record(
  minutes: number,
  level: (minute: number) => number,
  change: (minute: number) => Partial<Reading> = () => ({}),
): Reading[] {
  return Array.from({ length: minutes + 1 }, (_, minute) => ({
    at: minute * MINUTE,
    level: level(minute),
    state: 'unplugged' as const,
    lowPower: false,
    ...change(minute),
  }));
}
const drainRate = (readings: Reading[]) => levelRate(readings, 'drain');
const charging = () => ({ state: 'charging' as const });
/** Drops 5% every hour, first at minute 30. */
const hourlyDrop = (minute: number) => 80 - 5 * Math.floor((minute + 30) / 60);

describe('toReading', () => {
  it('turns the iOS fraction into a whole percentage', () =>
    expect(toReading({ level: 0.8500000238, state: 1, lowPower: false }, 5)).toEqual({
      at: 5,
      level: 85,
      state: 'unplugged',
      lowPower: false,
    }));

  it.each([-1, NaN, 1.2])('treats level %p as missing', (level) =>
    expect(toReading({ level, state: 1, lowPower: false }, 5)).toBeNull(),
  );
});

describe('drainRate', () => {
  it('times the changes, as in the CALC-E example', () => {
    const result = drainRate(record(160, hourlyDrop));
    expect(result.changes).toBe(3);
    expect(result.rate?.low).toBeCloseTo(10 / (122 / 60), 3);
    expect(result.rate?.high).toBeCloseTo(10 / (118 / 60), 3);
    expect(result.quality).toBe('moderate');
  });

  it('gives low quality after two changes', () =>
    expect(drainRate(record(100, hourlyDrop)).quality).toBe('low'));

  it('gives no rate after one change, or none', () => {
    expect(drainRate(record(60, hourlyDrop))).toEqual({
      changes: 1,
      time: 0,
      rate: null,
      quality: null,
    });
    expect(drainRate([])).toEqual({ changes: 0, time: 0, rate: null, quality: null });
  });

  it('does not measure across a gap', () => {
    const readings = record(160, hourlyDrop).filter(({ at }) => at < 95 * MINUTE || at > 105 * MINUTE);
    expect(drainRate(readings).changes).toBe(2);
    const gapBetween = record(100, hourlyDrop).filter(
      ({ at }) => at < 50 * MINUTE || at > 60 * MINUTE,
    );
    expect(drainRate(gapBetween).rate).toBeNull();
  });

  it('does not measure across charging or a Low Power Mode change', () => {
    const charged = record(100, hourlyDrop, (m) => (m === 50 ? { state: 'charging' } : {}));
    const saver = record(100, hourlyDrop, (m) => ({ lowPower: m > 50 }));
    expect(drainRate(charged).rate).toBeNull();
    expect(drainRate(saver).rate).toBeNull();
  });

  it('starts again when the level rises while unplugged', () => {
    const readings = record(100, (m) => (m < 30 ? 80 : m < 60 ? 75 : m < 90 ? 80 : 75));
    expect(drainRate(readings).rate).toBeNull();
  });

  it('gives no rate when the changes are too close to time', () =>
    expect(drainRate(record(10, (m) => (m < 3 ? 80 : m < 5 ? 75 : 70))).rate).toBeNull());
});

describe('charge rate (CALC-F)', () => {
  const rise = (every: number, from = 20) => (m: number) => from + 5 * Math.floor(m / every);

  it('times the rises while charging', () => {
    // 5% every 20 minutes. Changes at 20, 40 and 60: 10 points in 40 minutes.
    const result = levelRate(record(60, rise(20), charging), 'charge');
    expect(result.changes).toBe(3);
    expect(result.time).toBe(40 * MINUTE);
    expect(result.rate?.low).toBeCloseTo(10 / (42 / 60), 3);
    expect(result.rate?.high).toBeCloseTo(10 / (38 / 60), 3);
  });

  it('does not mix charging and draining', () => {
    expect(levelRate(record(60, rise(20), charging), 'drain').changes).toBe(0);
    expect(levelRate(record(160, hourlyDrop), 'charge').changes).toBe(0);
    const paused = record(50, rise(20), (m) => ({ state: m === 30 ? 'unplugged' : 'charging' }));
    expect(levelRate(paused, 'charge').rate).toBeNull();
  });

  it('ends after three rises and 30 minutes of timing', () => {
    const end = (minutes: number, every: number) =>
      testEndReason('charging', record(minutes, rise(every), charging));
    expect(end(59, 20)).toBeNull();
    expect(end(60, 20)).toBe('complete');
    // A fast charger: three rises come long before 30 minutes.
    expect(end(9, 3)).toBeNull();
    expect(end(33, 3)).toBe('complete');
  });

  it('ends at 80%, where charging slows down, or when unplugged', () => {
    expect(testEndReason('charging', record(18, rise(3, 50), charging))).toBe('charged');
    expect(testEndReason('charging', record(5, () => 30))).toBe('unplugged');
  });
});

describe('observedPeriods', () => {
  it('splits at gaps and when charging starts', () => {
    const readings = record(60, () => 80, (m) => (m >= 40 ? { state: 'charging' } : {})).filter(
      ({ at }) => at <= 10 * MINUTE || at >= 20 * MINUTE,
    );
    expect(
      observedPeriods(readings).map(({ from, to, isCharging }) => [
        from / MINUTE,
        to / MINUTE,
        isCharging,
      ]),
    ).toEqual([
      [0, 10, false],
      [20, 40, false],
      [40, 60, true],
    ]);
    expect(observedTime(readings)).toBe(50 * MINUTE);
  });

  it('is empty without readings', () => expect(observedPeriods([])).toEqual([]));
});

describe('battery test', () => {
  it('ends after three timed changes', () => {
    expect(testEndReason('mixed', record(100, hourlyDrop))).toBeNull();
    expect(testEndReason('mixed', record(150, hourlyDrop))).toBe('complete');
  });

  it('ends at 20%, or when plugged in', () => {
    expect(testEndReason('mixed', record(5, () => 20))).toBe('lowBattery');
    expect(testEndReason('mixed', record(5, () => 60, (m) => (m === 5 ? { state: 'charging' } : {})))).toBe(
      'pluggedIn',
    );
  });

  it('alternates still and moving every five minutes in mixed use only', () => {
    expect([0, 4, 5, 9, 10].map((m) => testPhase('mixed', m * MINUTE))).toEqual([
      'still',
      'still',
      'moving',
      'moving',
      'still',
    ]);
    expect(testPhase('idle', 5 * MINUTE)).toBe('still');
  });

  it('keeps the load of the Graphics test constant, and ends it like the other drain tests', () => {
    expect([0, 5, 60].map((m) => testPhase('graphics', m * MINUTE))).toEqual(Array(3).fill('heavy'));
    expect(testEndReason('graphics', record(150, hourlyDrop))).toBe('complete');
    expect(testEndReason('graphics', record(5, () => 20))).toBe('lowBattery');
  });

  it.each(['video', 'browsing'] as const)('keeps the same load for the whole %s test', (kind) => {
    expect([0, 5, 60].map((m) => testPhase(kind, m * MINUTE))).toEqual(Array(3).fill(kind));
    expect(testEndReason(kind, record(150, hourlyDrop))).toBe('complete');
  });

  it('calculates for the given time, then stops', () => {
    let time = 0;
    expect(calculateFor(50, () => (time += 10))).toBe(4);
    expect(calculateFor(0, () => 0)).toBe(0);
    expect(LOAD_LENGTH).toBeLessThan(LOAD_INTERVAL);
  });

  it('is interrupted when the app starts again more than a minute after the last reading', () => {
    const test = { kind: 'mixed' as const, startedAt: 0 };
    const readings = record(30, hourlyDrop);
    expect(interruptedTest(test, readings, 31 * MINUTE)).toBeNull();
    // A shutdown and restart can take less than the three minutes that count as a gap.
    const interrupted = interruptedTest(test, readings, 32 * MINUTE);
    expect(interrupted).toEqual({
      ...test,
      endedAt: 30 * MINUTE,
      endReason: 'interrupted',
      reopenedAt: 32 * MINUTE,
    });
    expect(interruptedTest(test, [], 5 * MINUTE)?.endedAt).toBe(0);
    // The clock was set back.
    expect(interruptedTest(test, readings, 10 * MINUTE)).toBeNull();
  });

  it('asks about an interrupted test until there is a valid answer', () => {
    const test = { kind: 'idle' as const, startedAt: 1, endedAt: 2 };
    expect(needsAnswer({ ...test, endReason: 'stopped' })).toBe(false);
    expect(needsAnswer({ ...test, endReason: 'interrupted' })).toBe(true);
    expect(needsAnswer({ ...test, endReason: 'interrupted', cause: 'unsure' })).toBe(false);
    const saved = parseTests(
      JSON.stringify([
        { ...test, endReason: 'interrupted', cause: 'shutdown' },
        { ...test, endReason: 'interrupted', cause: 'oops' },
      ]),
    );
    expect(saved.map((item) => item.cause)).toEqual(['shutdown', undefined]);
  });

  it('ignores damaged saved tests', () => {
    const good = { kind: 'idle', startedAt: 1, endedAt: 2, endReason: 'stopped' };
    expect(parseTests(JSON.stringify([good, { kind: 'x' }, null]))).toEqual([good]);
    expect(parseTests('oops')).toEqual([]);
    expect(parseTests(null)).toEqual([]);
  });
});

it.each([
  [0, '0 min'],
  [59 * MINUTE, '59 min'],
  [60 * MINUTE, '1 h'],
  [84 * MINUTE, '1 h 24 min'],
])('formats %p ms as %p', (ms, text) =>
  expect(formatDuration(ms).replaceAll('\u00a0', ' ')).toBe(text),
);
