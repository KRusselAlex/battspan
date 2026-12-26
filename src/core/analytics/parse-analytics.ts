/** Exact names in the file, each with the range outside which a value is certainly wrong. */
export const ANALYTICS_FIELDS = {
  last_value_MaximumCapacityPercent: { unit: 'percent', max: 100 },
  last_value_NominalChargeCapacity: { unit: 'capacity', max: 20_000 },
  last_value_NCCMax: { unit: 'capacity', max: 20_000 },
  last_value_NCCMin: { unit: 'capacity', max: 20_000 },
  last_value_AppleRawMaxCapacity: { unit: 'capacity', max: 20_000 },
  last_value_DesignCapacity: { unit: 'capacity', max: 20_000 },
  last_value_CycleCount: { unit: 'cycles', max: 20_000 },
} as const;

export type AnalyticsKey = keyof typeof ANALYTICS_FIELDS;
export const ANALYTICS_KEYS = Object.keys(ANALYTICS_FIELDS) as AnalyticsKey[];

/** `unusable`: the file has the field, but its value is impossible or contradictory. */
export type AnalyticsValue = number | 'missing' | 'unusable';

export interface AnalyticsReport {
  /** ISO 8601. Null when the file does not say. */
  recordedAt: string | null;
  iosVersion: string | null;
  values: Record<AnalyticsKey, AnalyticsValue>;
}

/**
 * Reads the battery values and nothing else: these files also hold identifiers and app names.
 * Every line is one JSON object. Returns null if there is no usable battery value.
 */
export function parseAnalytics(text: string): AnalyticsReport | null {
  const lines = text.split('\n');
  const events = lines
    .filter((line) => ANALYTICS_KEYS.some((key) => line.includes(`"${key}"`)))
    .map((line) => asObject(asObject(parseJson(line)).message));

  const values = Object.fromEntries(
    ANALYTICS_KEYS.map((key) => [key, readValue(events, key)]),
  ) as AnalyticsReport['values'];
  if (!Object.values(values).some(Number.isFinite)) return null;

  const header = asObject(parseJson(lines[0].replace(/^\uFEFF/, '')));
  return {
    recordedAt: parseTimestamp(header.timestamp),
    iosVersion: /\d+(\.\d+)+/.exec(String(header.os_version ?? ''))?.[0] ?? null,
    values,
  };
}

/** The same event can appear twice. Copies that disagree give no value rather than a guess. */
function readValue(events: Record<string, unknown>[], key: AnalyticsKey): AnalyticsValue {
  const found = new Set(events.map((event) => event[key]).filter((value) => value != null));
  if (found.size === 0) return 'missing';
  const [value] = found;
  return found.size === 1 && isValid(key, value) ? value : 'unusable';
}

function isValid(key: AnalyticsKey, value: unknown): value is number {
  const min = ANALYTICS_FIELDS[key].unit === 'cycles' ? 0 : 1;
  return Number.isInteger(value) && Number(value) >= min && Number(value) <= ANALYTICS_FIELDS[key].max;
}

/** "2026-01-31 01:02:03.00 +0100" is not a format every JavaScript engine can read. */
function parseTimestamp(value: unknown): string | null {
  const match = /^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d)(?:\.\d+)? ([+-]\d\d):?(\d\d)$/.exec(
    String(value),
  );
  if (!match) return null;
  const date = new Date(`${match[1]}T${match[2]}${match[3]}:${match[4]}`);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function asObject(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
}
