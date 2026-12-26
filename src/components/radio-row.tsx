import { Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

interface RadioRowProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  isFirst?: boolean;
}

/** One choice in a `ListCard`. */
export function RadioRow({ label, isSelected, onPress, isFirst = false }: RadioRowProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: isSelected }}
      aria-checked={isSelected}
      onPress={onPress}
      style={[styles.row, !isFirst && { borderColor: theme.border, borderTopWidth: 1 }]}>
      <ThemedText variant="row" style={styles.label}>
        {label}
      </ThemedText>
      {isSelected ? <Icon name="check" color={theme.accent} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', minHeight: 52, paddingVertical: 12 },
  label: { flex: 1 },
});
