import type { SavedReport } from '@/core/analytics/saved-reports';
import type { Reading } from '@/core/battery/reading';
import { createReport, reportStatus, type ReportInput } from '@/core/report/create-report';
import { isKept, keepReport, parseHistory, pdfName } from '@/core/report/report-history';
import { reportHtml } from '@/core/report/report-html';
import { en } from '@/i18n/en';
import { fr } from '@/i18n/fr';

/** Every number below is invented. */
const file = (declared: number, cycles: number, recordedAt: string): SavedReport => ({
  importedAt: 1,
  recordedAt,
  iosVersion: '26.1',
  values: {
    last_value_MaximumCapacityPercent: declared,
    last_value_NominalChargeCapacity: 3000,
    last_value_NCCMax: 4000,
    last_value_NCCMin: 3000,
    last_value_AppleRawMaxCapacity: 2950,
    last_value_DesignCapacity: 'missing',
    last_value_CycleCount: cycles,
  },
});
const MINUTE = 60_000;
const readings: Reading[] = Array.from({ length: 161 }, (_, minute) => ({
  at: minute * MINUTE,
  level: 80 - 5 * Math.floor((minute + 30) / 60),
  state: 'unplugged',
  lowPower: false,
}));
const FULL: ReportInput = {
  files: [file(88, 530, '2026-03-15T10:00:00.000Z'), file(89, 500, '2026-01-01T10:00:00.000Z')],
  tests: [{ kind: 'mixed', startedAt: 0, endedAt: 160 * MINUTE, endReason: 'complete', readings }],
  reportedHealth: { percent: 88, enteredAt: '2026-03-16T10:00:00.000Z' },
  modelName: 'iPhone 13',
  appVersion: '0.1.0',
  now: Date.parse('2026-03-20T10:00:00.000Z'),
};
const EMPTY: ReportInput = { ...FULL, files: [], tests: [], reportedHealth: null };
const formatDate = (at: number | string) => new Date(at).toISOString().slice(0, 10);
const make = (input: ReportInput, t = en, language = 'en') =>
  createReport(input, { t, language, formatDate });
const titles = (input: ReportInput) => make(input).sections.map(({ title }) => title);

describe('createReport', () => {
  it('brings all the evidence together', () => {
    const report = make(FULL);
    expect(report.status).toMatchObject({ title: 'Needs further investigation', tone: 'danger' });
    expect(report.status.confidence).toMatch(/low/);
    expect(report.sections[0].rows).toEqual([
      { label: 'Shown by the iPhone', value: '88%' },
      { label: 'Our estimate', detail: 'about 75%', value: '70–79%' },
      { label: 'Difference', value: '−13 points', tone: 'danger' },
      { label: 'Reported health', detail: 'Entered by you, 2026-03-16', value: '88%' },
    ]);
    expect(titles(FULL)).toEqual([
      'Battery capacity',
      'Values in the file',
      'Changes from 2026-01-01 to 2026-03-15',
      'Tests',
      'What this report cannot tell',
      'What to do next',
      'How we got these results',
      'Can this prove manipulation?',
    ]);
  });

  it('shows the calculation with its numbers', () =>
    expect(JSON.stringify(make(FULL))).toContain('3,000 mAh ÷ 4,000 mAh × 100 = 75%'));

  it('always says what it cannot tell, even without data', () => {
    expect(make(EMPTY).status).toMatchObject({ title: 'Insufficient data', tone: undefined });
    expect(titles(EMPTY)).toContain('What this report cannot tell');
    expect(titles(EMPTY)).not.toContain('Values in the file');
    expect(titles(EMPTY)).not.toContain('How we got these results');
  });

  it('warns when the cycle count goes down', () => {
    const [newer, older] = [file(77, 20, '2026-03-15'), file(77, 500, '2026-01-01')];
    const report = make({ ...FULL, files: [newer, older] });
    expect(report.status.title).toBe('Needs further investigation');
    expect(JSON.stringify(report)).toContain('The cycle count went down');
  });
});

it.each([
  [88, false, 'investigate'],
  [82, false, 'attention'],
  [76, false, 'normal'],
  [60, false, 'insufficient'],
  [76, true, 'investigate'],
])('a shown %p with fewer cycles %p gives %p', (declared, fewer, status) => {
  const difference = 75 - declared;
  const level =
    difference <= -10 ? 'big' : difference <= -5 ? 'some' : difference >= 5 ? 'higher' : 'small';
  const gap = { declared, estimated: 75, range: { low: 70, high: 79 }, difference, level } as const;
  expect(reportStatus(gap, fewer)).toBe(status);
});

describe('reportHtml', () => {
  it.each([
    ['en', en],
    ['fr', fr],
  ] as const)('writes a complete page in %s, with nothing undefined', (language, t) => {
    const html = reportHtml(make(FULL, t as typeof en, language), language);
    expect(html).toContain(`<html lang="${language}">`);
    expect(html).toContain('last_value_NCCMax');
    expect(html).not.toMatch(/undefined|null|NaN|\[object/);
    expect(html).not.toMatch(/src=|<script|<link/);
  });

  it('escapes text', () => {
    const html = reportHtml(make({ ...FULL, modelName: '<b>"A&B"</b>' }), 'en');
    expect(html).toContain('&lt;b&gt;&quot;A&amp;B&quot;&lt;/b&gt;');
  });
});

describe('report history', () => {
  const kept = (savedAt: number, input = FULL) => ({ savedAt, language: 'en', report: make(input) });

  it('keeps the newest first and survives storage unchanged', () => {
    const history = [kept(1), kept(3), kept(2)].reduce(keepReport, [] as ReturnType<typeof kept>[]);
    expect(history.map(({ savedAt }) => savedAt)).toEqual([3, 2, 1]);
    expect(parseHistory(JSON.stringify(history))).toEqual(history);
  });

  it('notices a report that is already kept, until something in it changes', () => {
    const history = parseHistory(JSON.stringify([kept(1)]));
    expect(isKept(history, make(FULL))).toBe(true);
    expect(isKept(history, make({ ...FULL, tests: [] }))).toBe(false);
    expect(isKept(history, make({ ...FULL, now: FULL.now + 86_400_000 }))).toBe(false);
  });

  it('drops damaged entries', () => {
    const { status, ...withoutStatus } = make(FULL);
    expect(status).toBeDefined();
    const damaged = [null, {}, { savedAt: 2, language: 'en', report: withoutStatus }];
    expect(parseHistory(JSON.stringify([kept(1), ...damaged]))).toEqual([kept(1)]);
    expect(parseHistory('oops')).toEqual([]);
    expect(parseHistory(null)).toEqual([]);
  });

  it('gives the estimate for the list, or nothing', () => {
    expect(make(FULL).estimate).toBe('70–79%');
    expect(make(EMPTY).estimate).toBeNull();
  });

  it('names the PDF after the local day', () =>
    expect(pdfName(new Date(2026, 2, 5, 0, 10).getTime())).toBe('Battspan-2026-03-05.pdf'));
});

describe('a reported shutdown (AN-3)', () => {
  const test = {
    ...FULL.tests[0],
    endReason: 'interrupted' as const,
    reopenedAt: 200 * MINUTE,
    cause: 'shutdown' as const,
  };

  it('needs attention, even without a file', () => {
    const report = make({ ...EMPTY, tests: [test] });
    expect(report.status).toMatchObject({ title: 'Needs attention', tone: 'warning' });
    expect(report.status.body).toMatch(/You reported/);
    expect(report.status.confidence).toMatch(/your answer/);
    const section = report.sections.find(({ title }) => title === 'Shutdowns you reported');
    expect(section?.rows).toHaveLength(1);
    expect(section?.notes?.[0]).toMatch(/may have been lower/);
  });

  it('does not hide a conflict between values', () => {
    const report = make({ ...FULL, tests: [test] });
    expect(report.status.title).toBe('Needs further investigation');
    expect(report.sections.map(({ title }) => title)).toContain('Shutdowns you reported');
  });

  it.each(['switchedOff', 'leftApp', 'unsure', undefined] as const)('is not assumed from %p', (cause) => {
    const report = make({ ...EMPTY, tests: [{ ...test, cause }] });
    expect(report.status.title).toBe('Insufficient data');
    expect(report.sections.map(({ title }) => title)).not.toContain('Shutdowns you reported');
  });
});

it('explains a charging test as a charging test', () => {
  const rising = Array.from({ length: 61 }, (_, minute) => ({
    at: minute * MINUTE,
    level: 20 + 5 * Math.floor(minute / 20),
    state: 'charging' as const,
    lowPower: false,
  }));
  const test = {
    kind: 'charging' as const,
    startedAt: 0,
    endedAt: 60 * MINUTE,
    endReason: 'complete' as const,
    readings: rising,
  };
  const text = JSON.stringify(make({ ...EMPTY, tests: [test] }));
  expect(text).toContain('14–16% per hour');
  expect(text).toMatch(/level rises were timed/);
  expect(text).toMatch(/little about battery health/);
  expect(text).not.toMatch(/level drops/);
  // A charging test does not show how fast the battery drains.
  expect(text).toMatch(/How fast it drains/);
});
