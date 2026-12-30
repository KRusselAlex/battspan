import { capacityGap, compareReports, type CapacityGap } from '@/core/analytics/compare';
import { ANALYTICS_FIELDS, ANALYTICS_KEYS } from '@/core/analytics/parse-analytics';
import type { SavedReport } from '@/core/analytics/saved-reports';
import { testDirection, testRate, type FinishedTest } from '@/core/battery/battery-test';
import { observedTime } from '@/core/battery/observed-periods';
import { MAX_SPACING, type Reading } from '@/core/battery/reading';
import { formatDuration } from '@/core/format-duration';
import type { ReportedHealth } from '@/core/health/reported-health';
import type { Translations } from '@/i18n/en';

export type Tone = 'danger' | 'warning';
export type ReportStatus = 'investigate' | 'attention' | 'normal' | 'insufficient';

export interface ReportRow {
  label: string;
  detail?: string;
  value: string;
  tone?: Tone;
}

export interface ReportSection {
  title: string;
  rows?: ReportRow[];
  /** Paragraphs. */
  notes?: string[];
  /** A bulleted list. */
  items?: string[];
}

/** The whole report as text. The screen and the PDF both draw this, so they cannot disagree. */
export interface BatteryReport {
  title: string;
  subtitle: string;
  /** The estimated range, for lists. Null without an estimate. */
  estimate: string | null;
  status: { title: string; body: string; confidence: string; tone?: Tone };
  sections: ReportSection[];
  footer: string[];
}

export interface ReportInput {
  /** Newest first. */
  files: SavedReport[];
  /** Newest first. */
  tests: (FinishedTest & { readings: Reading[] })[];
  reportedHealth: ReportedHealth | null;
  /** The iPhone running the app, which may not be the one the file came from. */
  modelName: string | null;
  appVersion: string | null;
  now: number;
}

export interface ReportTexts {
  t: Translations;
  language: string;
  formatDate: (at: number | string) => string;
}

const TESTS_SHOWN = 5;

/** Raise a version here and in docs/technical/CALCULATION_REGISTRY.md when a calculation changes. */
const METHODS = 'CALC-D v1, CALC-E v1, CALC-F v1, CALC-I v1, CALC-J v1, CALC-K v1, AN-1 v1, AN-3 v1';

const TONES: Partial<Record<ReportStatus | CapacityGap['level'], Tone>> = {
  investigate: 'danger',
  attention: 'warning',
  big: 'danger',
  some: 'warning',
};

export function reportStatus(
  gap: CapacityGap | null,
  cyclesDecreased: boolean,
  reportedShutdown = false,
): ReportStatus {
  if (cyclesDecreased || gap?.level === 'big') return 'investigate';
  // AN-3. An ordinary weak battery explains it, so it is not a conflict between values.
  if (reportedShutdown) return 'attention';
  // An estimate above the shown figure means that our reference is wrong.
  if (!gap || gap.level === 'higher') return 'insufficient';
  return gap.level === 'some' ? 'attention' : 'normal';
}

export function createReport(input: ReportInput, texts: ReportTexts): BatteryReport {
  const { t, formatDate } = texts;
  const { report } = t;
  const [file, previous] = input.files;
  const gap = file ? capacityGap(file) : null;
  const comparison = previous ? compareReports(previous, file) : null;
  const shutdowns = input.tests.filter((test) => test.cause === 'shutdown');
  const status = reportStatus(gap, comparison?.cyclesDecreased ?? false, shutdowns.length > 0);
  const directions = (['drain', 'charge'] as const).filter((direction) =>
    input.tests.some((test) => testDirection(test.kind) === direction),
  );
  const isAboutShutdown = status === 'attention' && shutdowns.length > 0;
  const dateOf = ({ recordedAt }: SavedReport) =>
    recordedAt ? formatDate(recordedAt) : t.analytics.unknownDate;

  const sections: (ReportSection | null)[] = [
    {
      title: t.gap.title,
      rows: [
        ...(gap ? gapRows(gap, t) : []),
        ...(input.reportedHealth
          ? [
              {
                label: t.dashboard.reported,
                detail: `${t.health.enteredByYou}, ${formatDate(input.reportedHealth.enteredAt)}`,
                value: t.percent(input.reportedHealth.percent),
              },
            ]
          : []),
      ],
      notes: [gap ? t.gap.levels[gap.level].body : report.noCapacity],
    },
    file
      ? {
          title: t.analytics.values,
          rows: valueRows(file, texts),
          notes: [
            [t.analytics.title, dateOf(file), file.iosVersion && `iOS ${file.iosVersion}`]
              .filter(Boolean)
              .join(', '),
          ],
        }
      : null,
    comparison
      ? {
          title: report.changes(dateOf(previous), dateOf(file)),
          rows: comparisonRows(previous, file, texts),
          notes: comparison.cyclesDecreased
            ? [`${t.compare.cyclesTitle}. ${t.compare.cycles}`, t.compare.note]
            : [t.compare.note],
        }
      : null,
    shutdowns.length > 0
      ? {
          title: report.shutdown.title,
          rows: shutdowns.map((test) => shutdownRow(test, texts)),
          notes: [report.shutdown.note, t.interrupted.shutdownMeaning],
        }
      : null,
    input.tests.length > 0
      ? {
          title: t.tabs.tests,
          rows: input.tests.slice(0, TESTS_SHOWN).map((test) => testRow(test, texts)),
          notes: directions.map((direction) => t.result[direction].meaning),
        }
      : null,
    {
      title: report.unknownTitle,
      items: [...report.unknown, ...(directions.includes('drain') ? [] : [report.noTest])],
    },
    {
      title: report.nextTitle,
      items: [...(shutdowns.length > 0 ? report.shutdown.next : []), ...report.next[status]],
    },
    {
      title: report.methodTitle,
      notes: [
        ...(file && gap ? [report.shareFormula, shareCalculation(file, texts), t.gap.note] : []),
        ...directions.map((direction) => t.result[direction].method),
        ...(file ? [t.analytics.limits] : []),
      ],
    },
    { title: report.proofTitle, notes: [report.proof] },
  ];

  return {
    title: report.title,
    subtitle: formatDate(input.now),
    estimate: gap ? t.gap.range(gap.range) : null,
    status: {
      title: report.status[status].title,
      body: isAboutShutdown
        ? [report.shutdown.body, gap?.level === 'some' && report.status.attention.body]
            .filter(Boolean)
            .join(' ')
        : report.status[status].body,
      confidence: isAboutShutdown
        ? report.shutdown.confidence
        : status === 'insufficient'
          ? report.confidence.notAssessable
          : report.confidence.low,
      tone: TONES[status],
    },
    sections: sections.filter(
      (section): section is ReportSection =>
        section !== null && Boolean(section.rows?.length || section.notes?.length || section.items),
    ),
    footer: [
      report.madeOn(input.modelName ?? t.battery.unknown, input.appVersion ?? '?'),
      report.methods(METHODS),
      report.otherPhone,
      ...t.disclaimer.items.slice(0, 3).map(({ title, body }) => `${title}. ${body}`),
    ],
  };
}

function gapRows(gap: CapacityGap, t: Translations): ReportRow[] {
  return [
    { label: t.gap.declared, value: t.percent(gap.declared) },
    { label: t.gap.estimated, detail: t.gap.about(gap.estimated), value: t.gap.range(gap.range) },
    {
      label: t.gap.difference,
      value: `${t.signed(gap.difference)} ${t.gap.points(gap.difference)}`,
      tone: TONES[gap.level],
    },
  ];
}

function valueRows(file: SavedReport, { t, language }: ReportTexts): ReportRow[] {
  return ANALYTICS_KEYS.map((key) => {
    const value = file.values[key];
    const text =
      typeof value === 'number'
        ? t.analytics.units[ANALYTICS_FIELDS[key].unit](value.toLocaleString(language))
        : value === 'missing'
          ? t.common.missing
          : t.analytics.unusable;
    return { label: t.analytics.fields[key], detail: key, value: text };
  });
}

/** One row per value that at least one of the two files has. */
export function comparisonRows(
  older: SavedReport,
  newer: SavedReport,
  { t, language }: Pick<ReportTexts, 't' | 'language'>,
): ReportRow[] {
  const before = capacityGap(older);
  const after = capacityGap(newer);
  const change = before && after ? after.estimated - before.estimated : 0;
  const rows = compareReports(older, newer).changes.map((item) => {
    const { unit } = ANALYTICS_FIELDS[item.key];
    const show = (value: number | null) =>
      value === null
        ? t.common.missing
        : t.analytics.units[unit](value.toLocaleString(language));
    return {
      label: t.analytics.fields[item.key],
      detail:
        item.change === null
          ? undefined
          : t.compare.change(item.change, unit === 'percent' ? t.gap.points(item.change) : ''),
      value: `${show(item.before)} → ${show(item.after)}`,
    };
  });
  if (!before || !after) return rows;
  return [
    {
      label: t.gap.estimated,
      detail: t.compare.change(change, t.gap.points(change)),
      value: `${t.percent(before.estimated)} → ${t.percent(after.estimated)}`,
    },
    ...rows,
  ];
}

function testRow(
  test: ReportInput['tests'][number],
  { t, formatDate }: ReportTexts,
): ReportRow {
  const { rate, quality } = testRate(test.kind, test.readings);
  const length = test.endedAt - test.startedAt;
  const away = length - observedTime(test.readings);
  return {
    label: t.tests.kinds[test.kind].name,
    detail: [
      `${formatDate(test.startedAt)}, ${formatDuration(length)}.`,
      quality && t.result[testDirection(test.kind)].quality[quality],
      away > MAX_SPACING && t.report.away(formatDuration(away)),
    ]
      .filter(Boolean)
      .join(' '),
    value: rate ? t.battery.rate(rate) : t.result.noRate,
  };
}

function shutdownRow(
  test: ReportInput['tests'][number],
  { t, formatDate }: ReportTexts,
): ReportRow {
  const last = test.readings[test.readings.length - 1];
  return {
    label: formatDate(test.endedAt),
    detail: t.interrupted.lastReading,
    value: last ? t.percent(last.level) : t.battery.unknown,
    tone: 'warning',
  };
}

/** Shows the numbers behind the estimate, so that anyone can redo it. */
function shareCalculation(file: SavedReport, { t, language }: ReportTexts): string {
  const now = Number(file.values.last_value_NominalChargeCapacity);
  const highest = Number(file.values.last_value_NCCMax);
  const share = ((now / highest) * 100).toLocaleString(language, { maximumFractionDigits: 1 });
  const show = (value: number) => t.analytics.units.capacity(value.toLocaleString(language));
  return `${show(now)} ÷ ${show(highest)} × 100 = ${t.analytics.units.percent(share)}`;
}
