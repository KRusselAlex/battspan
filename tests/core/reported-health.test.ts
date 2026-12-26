import {
  parseHealthInput,
  parseStoredHealth,
  serializeHealth,
} from '@/core/health/reported-health';
import { healthScale } from '@/core/health/health-scale';

describe('parseHealthInput', () => {
  it.each([
    ['89', 89],
    [' 89 % ', 89],
    ['100', 100],
    ['1', 1],
  ])('accepts %p', (text, expected) => expect(parseHealthInput(text)).toBe(expected));

  it.each(['', '0', '101', '-5', '89.5', '89,5', '8 9', 'abc', '1e2'])('rejects %p', (text) =>
    expect(parseHealthInput(text)).toBeNull(),
  );
});

describe('stored health', () => {
  it('survives a save and a load', () => {
    const health = { percent: 87, enteredAt: '2026-12-26T09:00:00.000Z' };
    expect(parseStoredHealth(serializeHealth(health))).toEqual(health);
  });

  it.each([
    null,
    'not json',
    'null',
    '89',
    '{"percent":140,"enteredAt":"2026-12-26T09:00:00.000Z"}',
    '{"percent":"89","enteredAt":"2026-12-26T09:00:00.000Z"}',
    '{"percent":89,"enteredAt":"yesterday"}',
    '{"percent":89}',
  ])('treats damaged data as missing: %p', (stored) =>
    expect(parseStoredHealth(stored)).toBeNull(),
  );
});

describe('healthScale', () => {
  it.each([
    [100, 70],
    [70, 70],
    [69, 60],
    [62, 60],
    [5, 0],
  ])('with %p%% starts at %p%%', (lowest, start) => expect(healthScale(lowest).start).toBe(start));

  it('starts at 70% when there is no value', () => expect(healthScale(null).start).toBe(70));

  it('labels every 10% and always ends at 100%', () =>
    expect(healthScale(89).labels).toEqual([70, 80, 90, 100]));

  it('uses fewer labels on a long scale, so they do not overlap', () =>
    expect(healthScale(5).labels).toEqual([0, 20, 40, 60, 80, 100]));
});
