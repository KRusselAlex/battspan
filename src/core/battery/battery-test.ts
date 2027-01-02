import { levelRate, type Direction, type RateResult } from './level-rate';
import { isPluggedIn, READING_INTERVAL, type Reading } from './reading';

export const TEST_KINDS = ['mixed', 'idle', 'browsing', 'video', 'graphics', 'charging'] as const;
export type TestKind = (typeof TEST_KINDS)[number];

const END_REASONS = [
  'complete',
  'lowBattery',
  'pluggedIn',
  'charged',
  'unplugged',
  'stopped',
  'interrupted',
] as const;
export type EndReason = (typeof END_REASONS)[number];

/** What the user says happened. The app cannot see a shutdown by itself. */
export const INTERRUPTION_CAUSES = ['shutdown', 'switchedOff', 'leftApp', 'unsure'] as const;
export type InterruptionCause = (typeof INTERRUPTION_CAUSES)[number];

export interface ActiveTest {
  kind: TestKind;
  /** Also identifies the test: two tests cannot start at the same moment. */
  startedAt: number;
}

export interface FinishedTest extends ActiveTest {
  endedAt: number;
  endReason: EndReason;
  /** Interrupted tests only: when the app started again. */
  reopenedAt?: number;
  /** Interrupted tests only. Missing until the user answers. */
  cause?: InterruptionCause;
}

export const CHANGES_NEEDED = 3;
/** iPhones are more likely to switch off below this level. */
export const LOWEST_LEVEL = 20;
/** Below this, three 5% changes no longer fit before the test must stop. */
export const LOWEST_START = 40;
/** iPhones charge fast up to this level, then more slowly [A14]. */
export const HIGHEST_LEVEL = 80;
/** Above this, a fast charger reaches 80% too soon to time it well. */
export const HIGHEST_START = 50;
/** A fast charger can add 5% in three minutes. Timing it for longer narrows the range. */
export const CHARGE_TIME_NEEDED = 30 * 60_000;
const PHASE_LENGTH = 5 * 60_000;

export function testDirection(kind: TestKind): Direction {
  return kind === 'charging' ? 'charge' : 'drain';
}

export function testRate(kind: TestKind, readings: Reading[]): RateResult {
  return levelRate(readings, testDirection(kind));
}

export function testEndReason(kind: TestKind, readings: Reading[]): EndReason | null {
  const last = readings[readings.length - 1];
  if (!last) return null;
  const { changes, time } = testRate(kind, readings);
  if (testDirection(kind) === 'charge') {
    if (last.state === 'unplugged') return 'unplugged';
    if (last.level >= HIGHEST_LEVEL) return 'charged';
    return changes >= CHANGES_NEEDED && time >= CHARGE_TIME_NEEDED ? 'complete' : null;
  }
  if (isPluggedIn(last)) return 'pluggedIn';
  if (changes >= CHANGES_NEEDED) return 'complete';
  return last.level <= LOWEST_LEVEL ? 'lowBattery' : null;
}

/**
 * Call this when the app starts, with the test that was still running. iOS resumes a paused app
 * where it was, so starting from zero means that the app was closed or the iPhone was off.
 * Returns the test, ended at its last reading, or null when the pause was too short to matter.
 */
export function interruptedTest(
  test: ActiveTest,
  readings: Reading[],
  now: number,
): FinishedTest | null {
  const endedAt = readings[readings.length - 1]?.at ?? test.startedAt;
  if (now - endedAt <= READING_INTERVAL) return null;
  return { ...test, endedAt, endReason: 'interrupted', reopenedAt: now };
}

export function needsAnswer(test: FinishedTest): boolean {
  return test.endReason === 'interrupted' && test.cause === undefined;
}

export type Phase = 'still' | 'moving' | 'heavy' | 'video' | 'browsing';

/** What the test screen does at this moment. */
export function testPhase(kind: TestKind, elapsed: number): Phase {
  if (kind === 'graphics') return 'heavy';
  if (kind === 'video' || kind === 'browsing') return kind;
  return kind === 'mixed' && Math.floor(elapsed / PHASE_LENGTH) % 2 === 1 ? 'moving' : 'still';
}

export function isTestKind(value: unknown): value is TestKind {
  return TEST_KINDS.includes(value as TestKind);
}

function parse(stored: string | null): unknown {
  try {
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function isActiveTest(value: unknown): value is ActiveTest {
  const test = value as ActiveTest | null;
  return isTestKind(test?.kind) && Number.isFinite(test?.startedAt);
}

export function parseActiveTest(stored: string | null): ActiveTest | null {
  const value = parse(stored);
  return isActiveTest(value) ? value : null;
}

export function parseTests(stored: string | null): FinishedTest[] {
  const value = parse(stored);
  if (!Array.isArray(value)) return [];
  return value
    .filter(
      (test): test is FinishedTest =>
        isActiveTest(test) &&
        Number.isFinite((test as FinishedTest).endedAt) &&
        END_REASONS.includes((test as FinishedTest).endReason),
    )
    .map((test) =>
      // An unreadable answer is asked again.
      test.cause && !INTERRUPTION_CAUSES.includes(test.cause) ? { ...test, cause: undefined } : test,
    );
}
