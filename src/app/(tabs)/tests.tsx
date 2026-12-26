import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useLanguage } from '@/i18n/language-context';

export default function TestsScreen() {
  const { t } = useLanguage();
  return (
    <Screen title={t.tabs.tests} subtitle={t.common.notBuilt} isTab>
      <ThemedText>{t.tests.intro}</ThemedText>
      <ListCard>
        {t.tests.items.map((item, index) => (
          <ListRow key={item.name} isFirst={index === 0} title={item.name} detail={item.detail} />
        ))}
      </ListCard>
    </Screen>
  );
}
