import { parseAnalytics } from '@/core/analytics/parse-analytics';
import {
  addReport,
  parseReports,
  shareOfHighest,
  type SavedReport,
} from '@/core/analytics/saved-reports';

/** Every number and identifier below is invented. */
const HEADER =
  '{"bug_type":"211","timestamp":"2026-01-31 00:30:00.00 +0100","os_version":"iPhone OS 26.1 (23B00)","incident_id":"PRIVATE-ID"}';
const VALUES = {
  last_value_MaximumCapacityPercent: 88,
  last_value_NominalChargeCapacity: 3000,
  last_value_NCCMax: 4000,
  last_value_NCCMin: 3000,
  last_value_AppleRawMaxCapacity: 2950,
  last_value_CycleCount: 500,
};
const event = (message: object) =>
  JSON.stringify({ deviceId: 'PRIVATE-ID', message, name: 'BatteryConfigValueHistogramFinal_V2' });
const file = (...messages: object[]) =>
  [HEADER, '{"message":{"app":"PRIVATE-APP"},"name":"Other"}', ...messages.map(event), ''].join('\n');

describe('parseAnalytics', () => {
  it('reads the battery values, date and iOS version, and nothing private', () => {
    const report = parseAnalytics(file({ ...VALUES, BatteryPackID: 12345 }));
    expect(report).toEqual({
      recordedAt: '2026-01-30T23:30:00.000Z',
      iosVersion: '26.1',
      values: { ...VALUES, last_value_DesignCapacity: 'missing' },
    });
    expect(JSON.stringify(report)).not.toMatch(/PRIVATE|12345/);
  });

  it('counts a repeated event once, and refuses values that disagree', () => {
    expect(parseAnalytics(file(VALUES, VALUES))?.values.last_value_CycleCount).toBe(500);
    const report = parseAnalytics(file(VALUES, { ...VALUES, last_value_CycleCount: 7 }));
    expect(report?.values.last_value_CycleCount).toBe('unusable');
    expect(report?.values.last_value_NCCMax).toBe(4000);
  });

  it.each([0, -5, 101, 88.5, '88', true])('refuses %p as a percentage', (value) => {
    const report = parseAnalytics(file({ ...VALUES, last_value_MaximumCapacityPercent: value }));
    expect(report?.values.last_value_MaximumCapacityPercent).toBe('unusable');
  });

  it('treats null as missing and accepts zero cycles', () => {
    const report = parseAnalytics(
      file({ ...VALUES, last_value_NCCMax: null, last_value_CycleCount: 0 }),
    );
    expect(report?.values).toMatchObject({ last_value_NCCMax: 'missing', last_value_CycleCount: 0 });
  });

  it('accepts Windows line ends and a file without a readable header', () => {
    expect(parseAnalytics(file(VALUES).replaceAll('\n', '\r\n'))?.iosVersion).toBe('26.1');
    expect(parseAnalytics(event(VALUES))).toMatchObject({ recordedAt: null, iosVersion: null });
  });

  it.each([
    ['empty', ''],
    ['not JSON', 'hello\nworld'],
    ['without a battery event', file()],
    ['cut off in the battery event', file(VALUES).slice(0, -40)],
    ['with only impossible values', file({ last_value_CycleCount: -1 })],
    ['with a message that is null', `${HEADER}\n{"message":null,"x":"last_value_CycleCount"}`],
  ])('gives nothing for a file %s', (_, text) => expect(parseAnalytics(text)).toBeNull());
});

describe('saved reports', () => {
  const saved = (importedAt: number, recordedAt: string | null): SavedReport => ({
    ...parseAnalytics(file(VALUES))!,
    importedAt,
    recordedAt,
  });
  const january = saved(5, '2026-01-01T00:00:00.000Z');
  const march = saved(4, '2026-03-01T00:00:00.000Z');

  it('sorts by the date in the file and replaces a repeated import', () => {
    const reports = [march, january].reduce(addReport, []);
    expect(reports).toEqual([march, january]);
    expect(addReport(reports, { ...march, importedAt: 9 })).toHaveLength(2);
  });

  it('survives storage and drops damaged entries', () => {
    expect(parseReports(JSON.stringify([march, null, { importedAt: 1 }]))).toEqual([march]);
    expect(parseReports('oops')).toEqual([]);
    expect(parseReports(null)).toEqual([]);
  });

  it('compares the present capacity with the highest recorded', () => {
    expect(shareOfHighest(march)).toBe(75);
    const values = { ...march.values, last_value_NCCMax: 'missing' as const };
    expect(shareOfHighest({ ...march, values })).toBeNull();
  });
});
