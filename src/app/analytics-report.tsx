import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { CapacityGapCard } from '@/components/capacity-gap-card';
import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { capacityGap } from '@/core/analytics/compare';
import { ANALYTICS_FIELDS, ANALYTICS_KEYS } from '@/core/analytics/parse-analytics';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate } from '@/i18n/use-format-time';
import { useAppData } from '@/state/app-data-context';

export default function AnalyticsReportScreen() {
  const { importedAt } = useLocalSearchParams<{ importedAt: string }>();
  const { t, language } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const { analyticsReports, removeAnalyticsReport } = useAppData();
  const { analytics } = t;

  const report = analyticsReports.find((item) => String(item.importedAt) === importedAt);
  if (!report) return <Redirect href="/reports" />;

  const found = ANALYTICS_KEYS.filter((key) => typeof report.values[key] === 'number');
  const notFound = ANALYTICS_KEYS.filter((key) => typeof report.values[key] !== 'number');
  const gap = capacityGap(report);

  return (
    <Screen
      title={analytics.title}
      subtitle={[
        report.recordedAt
          ? analytics.recorded(formatDate(report.recordedAt))
          : analytics.unknownDate,
        report.iosVersion && `iOS ${report.iosVersion}`,
      ]
        .filter(Boolean)
        .join(' · ')}>
      {gap ? (
        <>
          <CapacityGapCard gap={gap} />
          <Card>
            <ThemedText variant="heading">{analytics.compareTitle}</ThemedText>
            <ThemedText color="textSecondary">{analytics.compare}</ThemedText>
          </Card>
        </>
      ) : null}

      <ThemedText variant="heading">{analytics.values}</ThemedText>
      <ListCard>
        {found.map((key, index) => (
          <ListRow
            key={key}
            isFirst={index === 0}
            title={analytics.fields[key]}
            detail={key}
            value={analytics.units[ANALYTICS_FIELDS[key].unit](
              report.values[key].toLocaleString(language),
            )}
          />
        ))}
      </ListCard>

      {notFound.length > 0 ? (
        <>
          <ThemedText variant="heading">{analytics.notFound}</ThemedText>
          <ListCard>
            {notFound.map((key, index) => (
              <ListRow
                key={key}
                isFirst={index === 0}
                title={analytics.fields[key]}
                detail={key}
                value={report.values[key] === 'missing' ? t.common.missing : analytics.unusable}
              />
            ))}
          </ListCard>
        </>
      ) : null}

      <IconLine icon="info" color="textSecondary" body={analytics.limits} />
      <TextLink
        label={analytics.remove}
        color="danger"
        onPress={() => {
          router.dismissTo('/reports');
          removeAnalyticsReport(report.importedAt);
        }}
      />
    </Screen>
  );
}
