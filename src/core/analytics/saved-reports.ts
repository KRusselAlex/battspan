import { ANALYTICS_KEYS, type AnalyticsReport } from './parse-analytics';

export interface SavedReport extends AnalyticsReport {
  /** Milliseconds since 1970. Also identifies the report. */
  importedAt: number;
}

const time = (report: SavedReport) =>
  report.recordedAt ? Date.parse(report.recordedAt) : report.importedAt;

/** Newest first. Importing the same file again replaces it. */
export function addReport(reports: SavedReport[], added: SavedReport): SavedReport[] {
  const isSameFile = (report: SavedReport) =>
    report.recordedAt === added.recordedAt &&
    ANALYTICS_KEYS.every((key) => report.values[key] === added.values[key]);
  return [...reports.filter((report) => !isSameFile(report)), added].sort(
    (a, b) => time(b) - time(a),
  );
}

/** Damaged entries are dropped: a wrong figure is worse than none. */
export function parseReports(stored: string | null): SavedReport[] {
  try {
    const data: unknown = JSON.parse(stored ?? '[]');
    return Array.isArray(data) ? data.filter(isReport) : [];
  } catch {
    return [];
  }
}

function isReport(value: unknown): value is SavedReport {
  const report = value as SavedReport | null;
  return (
    Number.isFinite(report?.importedAt) &&
    ANALYTICS_KEYS.every((key) => {
      const saved = report?.values?.[key];
      return saved === 'missing' || saved === 'unusable' || Number.isFinite(saved);
    })
  );
}

/**
 * CALC-I, version 1: present nominal capacity as a share of the highest the battery recorded.
 * Shown, never judged. See docs/technical/CALCULATION_REGISTRY.md.
 */
export function shareOfHighest({ values }: AnalyticsReport): number | null {
  const now = values.last_value_NominalChargeCapacity;
  const highest = values.last_value_NCCMax;
  return typeof now === 'number' && typeof highest === 'number' ? (now / highest) * 100 : null;
}
