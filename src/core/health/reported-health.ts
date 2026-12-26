/** The "Maximum Capacity" figure the user copied from iPhone Settings. */
export interface ReportedHealth {
  percent: number;
  /** ISO 8601 date and time. */
  enteredAt: string;
}

function isHealthPercent(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 100;
}

/** iOS shows whole numbers, so anything else is a typing mistake. */
export function parseHealthInput(text: string): number | null {
  const match = /^(\d{1,3})\s*%?$/.exec(text.trim());
  const percent = match ? Number(match[1]) : null;
  return isHealthPercent(percent) ? percent : null;
}

export function serializeHealth(health: ReportedHealth): string {
  return JSON.stringify(health);
}

/** Damaged data counts as missing: a wrong figure is worse than none. */
export function parseStoredHealth(stored: string | null): ReportedHealth | null {
  if (!stored) return null;
  try {
    const data: Partial<ReportedHealth> | null = JSON.parse(stored);
    if (!data || !isHealthPercent(data.percent)) return null;
    if (typeof data.enteredAt !== 'string' || Number.isNaN(Date.parse(data.enteredAt))) return null;
    return { percent: data.percent, enteredAt: data.enteredAt };
  } catch {
    return null;
  }
}
