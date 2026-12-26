import { Card } from '@/components/card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function ReportsScreen() {
  const { t } = useLanguage();
  return (
    <Screen title={t.tabs.reports} subtitle={t.common.notBuilt} isTab>
      <Card>
        <ThemedText variant="heading">{t.reports.title}</ThemedText>
        <ThemedText color="textSecondary">{t.reports.body}</ThemedText>
      </Card>
    </Screen>
  );
}
