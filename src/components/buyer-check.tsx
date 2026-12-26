import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface BuyerCheckProps {
  title: string;
  where: string | null;
  body: string;
  isDone: boolean;
  isFirst: boolean;
  onToggle: () => void;
}

export function BuyerCheck({ title, where, body, isDone, isFirst, onToggle }: BuyerCheckProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isDone }}
      aria-checked={isDone}
      onPress={onToggle}
      style={({ pressed }) => [
        styles.row,
        !isFirst && { borderColor: theme.border, borderTopWidth: 1 },
        pressed && styles.pressed,
      ]}>
      <Icon name={isDone ? 'check' : 'circle'} color={isDone ? theme.accent : theme.tick} />
      <View style={styles.text}>
        <ThemedText variant="heading" accessibilityRole="text">
          {title}
        </ThemedText>
        {where ? (
          <ThemedText variant="bodyStrong" color="accent">
            {where}
          </ThemedText>
        ) : null}
        <ThemedText color="textSecondary">{body}</ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.md, paddingVertical: Spacing.lg },
  text: { flex: 1, gap: Spacing.xs },
  pressed: { opacity: 0.6 },
});
