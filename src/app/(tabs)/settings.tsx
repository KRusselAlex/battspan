import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function SettingsScreen() {
  const { t, preference } = useLanguage();
  return (
    <Screen title={t.tabs.settings} isTab>
      <ListCard>
        <ListRow
          isFirst
          title={t.settings.language}
          value={t.language[preference]}
          href="/language"
        />
      </ListCard>

      <ThemedText variant="heading">{t.settings.help}</ThemedText>
      <ListCard>
        <ListRow isFirst title={t.settings.buyerGuide} href="/buyer-guide" />
      </ListCard>

      <ThemedText variant="heading">{t.settings.privacyAndAbout}</ThemedText>
      <ListCard>
        <ListRow isFirst title={t.settings.privacy} href="/privacy" />
        <ListRow title={t.settings.disclaimer} href="/disclaimer" />
        <ListRow title={t.settings.about} href="/about" />
      </ListCard>
    </Screen>
  );
}
