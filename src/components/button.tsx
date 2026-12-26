import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const KINDS = {
  primary: { background: 'primary', border: 'primary', text: 'onPrimary' },
  secondary: { background: 'card', border: 'tick', text: 'text' },
  danger: { background: 'danger', border: 'danger', text: 'onPrimary' },
} as const satisfies Record<string, Record<string, ThemeColor>>;

interface ButtonProps {
  label: string;
  onPress: () => void;
  kind?: keyof typeof KINDS;
}

export function Button({ label, onPress, kind = 'primary' }: ButtonProps) {
  const theme = useTheme();
  const colors = KINDS[kind];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: theme[colors.background],
          borderColor: theme[colors.border],
          opacity: pressed ? 0.8 : 1,
        },
      ]}>
      <ThemedText variant="heading" color={colors.text} accessibilityRole="text" style={styles.label}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: Radius.button,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  label: { textAlign: 'center' },
});
