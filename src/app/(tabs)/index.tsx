import { useRouter } from 'expo-router';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { HealthScaleView } from '@/components/health-scale-view';
import { IconLine } from '@/components/icon-line';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';
import { useAppData } from '@/state/app-data-context';

export default function DashboardScreen() {
  const { t } = useLanguage();
  const router = useRouter();
  const { reportedHealth, analyticsReports } = useAppData();
  const latest = analyticsReports[0];
  const cycles = latest?.values.last_value_CycleCount;
  return (
    <Screen title={t.tabs.dashboard} isTab>
      <Card background="warningBackground" border="warningBackground">
        <IconLine
          icon="warning"
          color="warning"
          title={t.buyerCard.title}
          body={t.buyerCard.body}
        />
        <Button label={t.buyerCard.button} onPress={() => router.push('/buyer-guide')} />
      </Card>

      <Card background="neutral" border="neutral">
        <IconLine icon="unknown" color="textSecondary" body={t.dashboard.status} />
        <ThemedText variant="title">{t.dashboard.title}</ThemedText>
        <ThemedText>{t.dashboard.body}</ThemedText>
      </Card>

      <ListCard>
        <ListRow
          isFirst
          title={t.dashboard.estimated}
          detail={latest ? t.dashboard.notCalculated : t.dashboard.needsFile}
          value={t.common.missing}>
          <HealthScaleView value={null} />
        </ListRow>
        <ListRow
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
