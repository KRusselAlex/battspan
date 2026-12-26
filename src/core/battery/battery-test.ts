import { drainRate } from './drain-rate';
import { isPluggedIn, type Reading } from './reading';

export const TEST_KINDS = ['mixed', 'idle'] as const;
export type TestKind = (typeof TEST_KINDS)[number];

const END_REASONS = ['complete', 'lowBattery', 'pluggedIn', 'stopped'] as const;
export type EndReason = (typeof END_REASONS)[number];

export interface ActiveTest {
  kind: TestKind;
  /** Also identifies the test: two tests cannot start at the same moment. */
  startedAt: number;
}

export interface FinishedTest extends ActiveTest {
  endedAt: number;
  endReason: EndReason;
}

export const CHANGES_NEEDED = 3;
/** iPhones are more likely to switch off below this level. */
export const LOWEST_LEVEL = 20;
/** Below this, three 5% changes no longer fit before the test must stop. */
export const LOWEST_START = 40;
const PHASE_LENGTH = 5 * 60_000;

export function testEndReason(readings: Reading[]): EndReason | null {
  const last = readings[readings.length - 1];
  if (!last) return null;
  if (isPluggedIn(last)) return 'pluggedIn';
  if (drainRate(readings).changes >= CHANGES_NEEDED) return 'complete';
  return last.level <= LOWEST_LEVEL ? 'lowBattery' : null;
}

export function testPhase(kind: TestKind, elapsed: number): 'still' | 'moving' {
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
  return value.filter(
    (test): test is FinishedTest =>
      isActiveTest(test) &&
      Number.isFinite((test as FinishedTest).endedAt) &&
      END_REASONS.includes((test as FinishedTest).endReason),
  );
}
