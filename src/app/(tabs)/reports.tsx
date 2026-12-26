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
import { useBattery } from '@/state/battery-context';

export default function ReportsScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const { analyticsReports, reportHistory } = useAppData();
  const { tests } = useBattery();
  const hasReport = analyticsReports.length > 0 || tests.length > 0;
  return (
    <Screen title={t.tabs.reports} isTab>
      {hasReport ? (
        <Card>
          <ThemedText variant="heading">{t.report.title}</ThemedText>
          <ThemedText color="textSecondary">{t.report.intro}</ThemedText>
          <Button label={t.report.see} onPress={() => router.push('/report')} />
        </Card>
      ) : reportHistory.length > 0 ? null : (
        <Card>
          <ThemedText variant="heading">{t.reports.title}</ThemedText>
          <ThemedText color="textSecondary">{t.reports.body}</ThemedText>
        </Card>
      )}
      {reportHistory.length > 0 ? (
        <>
          <ThemedText variant="heading">{t.report.history}</ThemedText>
          <ListCard>
            {reportHistory.map(({ savedAt, report }, index) => (
              <ListRow
                key={savedAt}
                isFirst={index === 0}
                title={formatDate(savedAt)}
                detail={report.status.title}
                value={report.estimate ?? t.report.noEstimate}
                href={{ pathname: '/kept-report', params: { savedAt } }}
              />
            ))}
          </ListCard>
        </>
      ) : null}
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
        <Button
          kind={hasReport ? 'secondary' : 'primary'}
          label={t.importFile.title}
          onPress={() => router.push('/import-analytics')}
        />
      </Card>
    </Screen>
  );
}
