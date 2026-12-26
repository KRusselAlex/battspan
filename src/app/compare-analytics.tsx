import { Redirect } from 'expo-router';
import { useState } from 'react';

import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { RadioRow } from '@/components/radio-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { capacityGap, compareReports } from '@/core/analytics/compare';
import { ANALYTICS_FIELDS } from '@/core/analytics/parse-analytics';
import type { SavedReport } from '@/core/analytics/saved-reports';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate } from '@/i18n/use-format-time';
import { useAppData } from '@/state/app-data-context';

/** Compares the newest file with an older one. */
export default function CompareAnalyticsScreen() {
  const { t, language } = useLanguage();
  const formatDate = useFormatDate();
  const { analyticsReports } = useAppData();
  const [newer, ...others] = analyticsReports;
  const [olderId, setOlderId] = useState(others[0]?.importedAt);
  const older = others.find((report) => report.importedAt === olderId) ?? others[0];
  if (!older) return <Redirect href="/reports" />;

  const { compare } = t;
  const { days, changes, cyclesDecreased } = compareReports(older, newer);
  const gapBefore = capacityGap(older);
  const gapAfter = capacityGap(newer);
  const estimateChange = gapBefore && gapAfter ? gapAfter.estimated - gapBefore.estimated : 0;
  const dateOf = ({ recordedAt }: SavedReport) =>
    recordedAt ? formatDate(recordedAt) : t.analytics.unknownDate;
  const show = (value: number | null, unit: (text: string) => string) =>
    value === null ? t.common.missing : unit(value.toLocaleString(language));

  return (
    <Screen
      title={compare.title}
      subtitle={
        `${dateOf(older)} → ${dateOf(newer)}` + (days === null ? '' : ` · ${compare.days(days)}`)
      }>
      {others.length > 1 ? (
        <>
          <ThemedText variant="heading">{compare.choose}</ThemedText>
          <ListCard>
            {others.map((report, index) => (
              <RadioRow
                key={report.importedAt}
                isFirst={index === 0}
                label={dateOf(report)}
                isSelected={report === older}
                onPress={() => setOlderId(report.importedAt)}
              />
            ))}
          </ListCard>
        </>
      ) : null}

      {cyclesDecreased ? (
        <Card background="warningBackground" border="warningBackground">
          <IconLine
            icon="warning"
            color="warning"
            title={compare.cyclesTitle}
            body={compare.cycles}
          />
        </Card>
      ) : null}

      <ListCard>
        {gapBefore && gapAfter ? (
          <ListRow
            isFirst
            title={t.gap.estimated}
            detail={compare.change(estimateChange, t.gap.points(estimateChange))}
            value={`${t.percent(gapBefore.estimated)} → ${t.percent(gapAfter.estimated)}`}
          />
        ) : null}
        {changes.map(({ key, before, after, change }, index) => {
          const { unit } = ANALYTICS_FIELDS[key];
          const format = t.analytics.units[unit];
          return (
            <ListRow
              key={key}
              isFirst={index === 0 && !(gapBefore && gapAfter)}
              title={t.analytics.fields[key]}
              detail={
                change === null
                  ? undefined
                  : compare.change(change, unit === 'percent' ? t.gap.points(change) : '')
              }
              value={`${show(before, format)} → ${show(after, format)}`}
            />
          );
        })}
      </ListCard>

      {older.iosVersion !== newer.iosVersion ? (
        <IconLine
          icon="info"
          color="textSecondary"
          body={compare.iosChanged(
            older.iosVersion ?? t.common.missing,
            newer.iosVersion ?? t.common.missing,
          )}
        />
      ) : null}
      <IconLine icon="info" color="textSecondary" body={compare.note} />
    </Screen>
  );
}
