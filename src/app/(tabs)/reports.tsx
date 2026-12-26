import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate } from '@/i18n/use-format-time';
import { useAppData } from '@/state/app-data-context';

export default function ReportsScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const { analyticsReports } = useAppData();
  return (
    <Screen title={t.tabs.reports} isTab>
      {analyticsReports.length > 0 ? (
        <>
          <ThemedText variant="heading">{t.reports.files}</ThemedText>
          <ListCard>
            {analyticsReports.map((report, index) => {
              const cycles = report.values.last_value_CycleCount;
              return (
                <ListRow
                  key={report.importedAt}
                  isFirst={index === 0}
                  title={
                    report.recordedAt
                      ? formatDate(report.recordedAt)
                      : t.analytics.unknownDate
                  }
                  value={typeof cycles === 'number' ? t.analytics.units.cycles(cycles) : undefined}
                  href={{
                    pathname: '/analytics-report',
                    params: { importedAt: report.importedAt },
                  }}
                />
              );
            })}
          </ListCard>
          {analyticsReports.length > 1 ? (
            <Button
              kind="secondary"
              label={t.compare.title}
              onPress={() => router.push('/compare-analytics')}
            />
          ) : (
            <ThemedText color="textSecondary">{t.reports.second}</ThemedText>
          )}
        </>
      ) : null}
      <Card>
        <ThemedText variant="heading">{t.importFile.title}</ThemedText>
        <ThemedText color="textSecondary">{t.reports.importBody}</ThemedText>
        <Button label={t.importFile.title} onPress={() => router.push('/import-analytics')} />
      </Card>
      <Card>
        <ThemedText variant="heading">{t.reports.title}</ThemedText>
        <ThemedText color="textSecondary">{t.reports.body}</ThemedText>
      </Card>
    </Screen>
  );
}
