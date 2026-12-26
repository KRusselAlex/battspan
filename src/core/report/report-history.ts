import type { BatteryReport } from './create-report';

/**
 * A report the user kept. It stores the finished text, not the data behind it, so it never changes:
 * not when data is deleted, a calculation is corrected, or the language is switched.
 */
export interface KeptReport {
  /** Milliseconds since 1970. Also identifies the report. */
  savedAt: number;
  /** The language it was written in. */
  language: string;
  report: BatteryReport;
}

/** Newest first. */
export function keepReport(history: KeptReport[], added: KeptReport): KeptReport[] {
  return [added, ...history].sort((a, b) => b.savedAt - a.savedAt);
}

/** True when the same report, made on the same day, is already kept. */
export function isKept(history: KeptReport[], report: BatteryReport): boolean {
  const text = JSON.stringify(report);
  return history.some((kept) => JSON.stringify(kept.report) === text);
}

/** Damaged entries are dropped, so that they cannot stop the app from opening. */
export function parseHistory(stored: string | null): KeptReport[] {
  try {
    const data: unknown = JSON.parse(stored ?? '[]');
    return Array.isArray(data) ? data.filter(isKeptReport) : [];
  } catch {
    return [];
  }
}

function isKeptReport(value: unknown): value is KeptReport {
  const kept = value as KeptReport | null;
  const report = kept?.report;
  return (
    Number.isFinite(kept?.savedAt) &&
    typeof kept?.language === 'string' &&
    typeof report?.title === 'string' &&
    typeof report.subtitle === 'string' &&
    typeof report.status?.title === 'string' &&
    typeof report.status.body === 'string' &&
    typeof report.status.confidence === 'string' &&
    Array.isArray(report.sections) &&
    report.sections.every((section) => typeof section?.title === 'string') &&
    Array.isArray(report.footer)
  );
}

/** "Battspan-2026-03-20.pdf", in the phone's own time zone. */
export function pdfName(at: number): string {
  const date = new Date(at);
  const two = (value: number) => String(value).padStart(2, '0');
  return `Battspan-${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}.pdf`;
}
