import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function MonitoringScreen() {
  const { t } = useLanguage();
  return (
    <Screen title={t.tabs.monitoring} subtitle={t.common.notBuilt} isTab>
      <Card>
        <ThemedText variant="heading">{t.monitoring.title}</ThemedText>
        <ThemedText color="textSecondary">{t.monitoring.body}</ThemedText>
      </Card>
    </Screen>
  );
}
