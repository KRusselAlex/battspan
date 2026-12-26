import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { CapacityGapCard } from '@/components/capacity-gap-card';
import { Card } from '@/components/card';
import { HealthScaleView } from '@/components/health-scale-view';
import { IconLine } from '@/components/icon-line';
import { InterruptedTestCard } from '@/components/interrupted-test-card';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { TextLink } from '@/components/text-link';
import { ThemedText } from '@/components/themed-text';
import { capacityGap } from '@/core/analytics/compare';
import { useLanguage } from '@/i18n/language-context';
import { useFormatDate } from '@/i18n/use-format-time';
import { useAppData } from '@/state/app-data-context';

export default function DashboardScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const formatDate = useFormatDate();
  const { reportedHealth, analyticsReports } = useAppData();
  const latest = analyticsReports[0];
  const gap = latest ? capacityGap(latest) : null;
  const cycles = latest?.values.last_value_CycleCount;
  return (
    <Screen title={t.tabs.dashboard} isTab>
      <InterruptedTestCard />
      <Card background="warningBackground" border="warningBackground">
        <IconLine
          icon="warning"
          color="warning"
          title={t.buyerCard.title}
          body={t.buyerCard.body}
        />
        <Button label={t.buyerCard.button} onPress={() => router.push('/buyer-guide')} />
      </Card>

      {gap ? (
        <CapacityGapCard
          gap={gap}
          subtitle={
            latest.recordedAt
              ? `${t.analytics.title}, ${formatDate(latest.recordedAt)}`
              : t.analytics.title
          }>
          <TextLink
            label={t.dashboard.seeFile}
            onPress={() =>
              router.push({
                pathname: '/analytics-report',
                params: { importedAt: latest.importedAt },
              })
            }
          />
          {analyticsReports.length > 1 ? (
            <TextLink label={t.compare.title} onPress={() => router.push('/compare-analytics')} />
          ) : null}
        </CapacityGapCard>
      ) : (
        <Card background="neutral" border="neutral">
          <IconLine icon="unknown" color="textSecondary" body={t.dashboard.status} />
          <ThemedText variant="title">{t.dashboard.title}</ThemedText>
          <ThemedText>{t.dashboard.body}</ThemedText>
        </Card>
      )}

      <ListCard>
        {gap ? null : (
          <ListRow
            isFirst
            title={t.dashboard.estimated}
            detail={latest ? t.dashboard.notInFile : t.dashboard.needsFile}
            value={t.common.missing}>
            <HealthScaleView value={null} />
          </ListRow>
        )}
        <ListRow
          isFirst={gap !== null}
          title={t.dashboard.reported}
          detail={reportedHealth ? t.health.enteredByYou : t.dashboard.fromSettings}
          value={reportedHealth ? t.percent(reportedHealth.percent) : t.common.missing}
          href="/reported-health">
          {reportedHealth ? <HealthScaleView value={reportedHealth.percent} /> : null}
        </ListRow>
        <ListRow
          title={t.dashboard.cycles}
          detail={latest ? t.dashboard.fromFile : t.dashboard.needsFile}
          value={typeof cycles === 'number' ? String(cycles) : t.common.missing}
          href={
            latest
              ? { pathname: '/analytics-report', params: { importedAt: latest.importedAt } }
              : '/import-analytics'
          }
        />
      </ListCard>

      <ListCard>
        <ListRow isFirst title={t.tips.title} href="/battery-tips" />
      </ListCard>
    </Screen>
  );
}
