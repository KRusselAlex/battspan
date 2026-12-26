import { ANALYTICS_KEYS, type AnalyticsKey, type AnalyticsReport } from './parse-analytics';
import { shareOfHighest, type SavedReport } from './saved-reports';

/** Our own limits, in percentage points. An assumption, not a validated threshold. */
export const SOME_GAP = 5;
export const BIG_GAP = 10;

/** How far the highest recorded capacity may be from the original one. Also an assumption. */
const REFERENCE_MARGIN = 0.05;

export type GapLevel = 'small' | 'some' | 'big' | 'higher';

export interface CapacityGap {
  /** The percentage the phone shows. */
  declared: number;
  /** CALC-I, rounded, so that the figures on the screen add up. */
  estimated: number;
  /** CALC-K: where the estimate may really lie, rounded outwards. */
  range: { low: number; high: number };
  /** `estimated - declared`: negative when the phone shows more than we estimate. */
  difference: number;
  level: GapLevel;
}

/** CALC-J, version 1. See docs/technical/CALCULATION_REGISTRY.md. */
export function capacityGap(report: AnalyticsReport): CapacityGap | null {
  const declared = report.values.last_value_MaximumCapacityPercent;
  const share = shareOfHighest(report);
  if (typeof declared !== 'number' || share === null) return null;
  const estimated = Math.round(share);
  const difference = estimated - declared;
  const range = estimateRange(report, share);
  return { declared, estimated, range, difference, level: gapLevel(difference) };
}

/** CALC-K, version 1: both present capacities in the file, against a reference 5% higher or lower. */
function estimateRange({ values }: AnalyticsReport, share: number): CapacityGap['range'] {
  const nominal = Number(values.last_value_NominalChargeCapacity);
  const raw = asNumber(values.last_value_AppleRawMaxCapacity) ?? nominal;
  const rawShare = share * (raw / nominal);
  return {
    low: Math.floor(Math.min(share, rawShare) / (1 + REFERENCE_MARGIN)),
    high: Math.ceil(Math.max(share, rawShare) / (1 - REFERENCE_MARGIN)),
  };
}

function gapLevel(difference: number): GapLevel {
  if (difference <= -BIG_GAP) return 'big';
  if (difference <= -SOME_GAP) return 'some';
  return difference >= SOME_GAP ? 'higher' : 'small';
}

export interface ValueChange {
  key: AnalyticsKey;
  before: number | null;
  after: number | null;
  /** Null when one of the two is missing. */
  change: number | null;
}

export interface ReportComparison {
  /** Whole days between the files. Null when a date is missing. */
  days: number | null;
  changes: ValueChange[];
  /** Rule AN-1, version 1: a cycle count can only go up. Needs two dated files. */
  cyclesDecreased: boolean;
}

/** CALC-D, version 1: the same field in two files, never judged by size. */
export function compareReports(older: SavedReport, newer: SavedReport): ReportComparison {
  const changes = ANALYTICS_KEYS.map((key) => {
    const before = asNumber(older.values[key]);
    const after = asNumber(newer.values[key]);
    return { key, before, after, change: before !== null && after !== null ? after - before : null };
  }).filter(({ before, after }) => before !== null || after !== null);

  const days =
    older.recordedAt && newer.recordedAt
      ? Math.round((Date.parse(newer.recordedAt) - Date.parse(older.recordedAt)) / 86_400_000)
      : null;
  const cycles = changes.find(({ key }) => key === 'last_value_CycleCount')?.change ?? 0;
  return { days, changes, cyclesDecreased: days !== null && cycles < 0 };
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' ? value : null;
}
