import { capacityGap, compareReports } from '@/core/analytics/compare';
import type { AnalyticsReport } from '@/core/analytics/parse-analytics';
import type { SavedReport } from '@/core/analytics/saved-reports';

/** Every number below is invented. */
const report = (
  values: Partial<AnalyticsReport['values']> = {},
  recordedAt: string | null = '2026-01-01T00:00:00.000Z',
): SavedReport => ({
  importedAt: 1,
  recordedAt,
  iosVersion: '26.1',
  values: {
    last_value_MaximumCapacityPercent: 88,
    last_value_NominalChargeCapacity: 3000,
    last_value_NCCMax: 4000,
    last_value_NCCMin: 3000,
    last_value_AppleRawMaxCapacity: 2950,
    last_value_DesignCapacity: 'missing',
    last_value_CycleCount: 500,
    ...values,
  },
});

describe('capacityGap', () => {
  it('subtracts the figure the phone shows from our estimate', () =>
    expect(capacityGap(report())).toEqual({
      declared: 88,
      estimated: 75,
      // 2950 / 4000 / 1.05 = 70.2 and 3000 / 4000 / 0.95 = 78.9
      range: { low: 70, high: 79 },
      difference: -13,
      level: 'big',
    }));

  it('uses one capacity for the range when the raw one is missing', () =>
    expect(capacityGap(report({ last_value_AppleRawMaxCapacity: 'missing' }))?.range).toEqual({
      low: 71,
      high: 79,
    }));

  it.each([
    [85, 'big'],
    [84, 'some'],
    [80, 'some'],
    [79, 'small'],
    [71, 'small'],
    [70, 'higher'],
  ])('against an estimate of 75, a shown %p is %p', (declared, level) =>
    expect(capacityGap(report({ last_value_MaximumCapacityPercent: declared }))?.level).toBe(level),
  );

  it.each([
    'last_value_MaximumCapacityPercent',
    'last_value_NominalChargeCapacity',
    'last_value_NCCMax',
  ])('gives nothing without %s', (key) => {
    expect(capacityGap(report({ [key]: 'missing' }))).toBeNull();
    expect(capacityGap(report({ [key]: 'unusable' }))).toBeNull();
  });
});

describe('compareReports', () => {
  const later = '2026-03-15T00:00:00.000Z';

  it('gives the change of each value and the days between', () => {
    const result = compareReports(
      report(),
      report({ last_value_NominalChargeCapacity: 2960, last_value_CycleCount: 530 }, later),
    );
    expect(result.days).toBe(73);
    expect(result.cyclesDecreased).toBe(false);
    expect(result.changes).toContainEqual({
      key: 'last_value_NominalChargeCapacity',
      before: 3000,
      after: 2960,
      change: -40,
    });
    expect(result.changes.map(({ key }) => key)).not.toContain('last_value_DesignCapacity');
  });

  it('gives no change when one file lacks the value', () => {
    const { changes } = compareReports(report(), report({ last_value_NCCMax: 'unusable' }, later));
    expect(changes).toContainEqual({
      key: 'last_value_NCCMax',
      before: 4000,
      after: null,
      change: null,
    });
  });

  it('notices a cycle count that goes down, only when both dates are known', () => {
    const fewer = { last_value_CycleCount: 20 };
    expect(compareReports(report(), report(fewer, later)).cyclesDecreased).toBe(true);
    expect(compareReports(report(), report(fewer, null))).toMatchObject({
      days: null,
      cyclesDecreased: false,
    });
  });
});
