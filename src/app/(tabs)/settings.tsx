import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';
import { useAppData } from '@/state/app-data-context';

export default function SettingsScreen() {
  const { t, preference } = useLanguage();
  const { reportedHealth } = useAppData();
  return (
    <Screen title={t.tabs.settings} isTab>
      <ListCard>
        <ListRow
          isFirst
          title={t.dashboard.reported}
          value={reportedHealth ? t.percent(reportedHealth.percent) : t.common.missing}
          href="/reported-health"
        />
        <ListRow
          title={t.settings.language}
          value={t.language[preference]}
          href="/language"
        />
      </ListCard>

      <ThemedText variant="heading">{t.settings.help}</ThemedText>
      <ListCard>
        <ListRow isFirst title={t.settings.buyerGuide} href="/buyer-guide" />
        <ListRow title={t.settings.tips} href="/battery-tips" />
        <ListRow title={t.online.title} href="/check-online" />
      </ListCard>

      <ThemedText variant="heading">{t.settings.privacyAndAbout}</ThemedText>
      <ListCard>
        <ListRow isFirst title={t.settings.privacy} href="/privacy" />
        <ListRow title={t.settings.disclaimer} href="/disclaimer" />
        <ListRow title={t.settings.about} href="/about" />
      </ListCard>

      <ListCard>
        <ListRow isFirst title={t.deleteAll.confirm} color="danger" href="/delete-all-data" />
      </ListCard>
    </Screen>
  );
}
