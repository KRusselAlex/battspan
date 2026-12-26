import { ListCard } from '@/components/list-card';
import { RadioRow } from '@/components/radio-row';
import { Screen } from '@/components/screen';
import type { LanguagePreference } from '@/core/i18n/resolve-language';
import { useLanguage } from '@/i18n/language-context';

const OPTIONS: LanguagePreference[] = ['system', 'en', 'fr'];

export default function LanguageScreen() {
  const { t, preference, setPreference } = useLanguage();
  return (
    <Screen title={t.language.title}>
      <ListCard>
        {OPTIONS.map((option, index) => (
          <RadioRow
            key={option}
            isFirst={index === 0}
            label={t.language[option]}
            isSelected={option === preference}
            onPress={() => setPreference(option)}
          />
        ))}
      </ListCard>
    </Screen>
  );
}
