import { Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/icon';
import { ListCard } from '@/components/list-card';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import type { LanguagePreference } from '@/core/i18n/resolve-language';
import { useTheme } from '@/hooks/use-theme';
import { useLanguage } from '@/i18n/language-context';

const OPTIONS: LanguagePreference[] = ['system', 'en', 'fr'];

export default function LanguageScreen() {
  const theme = useTheme();
  const { t, preference, setPreference } = useLanguage();
  return (
    <Screen title={t.language.title}>
      <ListCard>
        {OPTIONS.map((option, index) => {
          const isSelected = option === preference;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              aria-checked={isSelected}
              onPress={() => setPreference(option)}
              style={[styles.row, index > 0 && { borderColor: theme.border, borderTopWidth: 1 }]}>
              <ThemedText variant="row" style={styles.label}>
                {t.language[option]}
              </ThemedText>
              {isSelected ? <Icon name="check" color={theme.accent} /> : null}
            </Pressable>
          );
        })}
      </ListCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', minHeight: 52, paddingVertical: 12 },
  label: { flex: 1 },
});
