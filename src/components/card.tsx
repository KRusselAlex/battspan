import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface CardProps {
  background?: ThemeColor;
  border?: ThemeColor;
  children: ReactNode;
}

export function Card({ background = 'card', border = 'border', children }: CardProps) {
  const theme = useTheme();
  return (
    <View
      style={[styles.card, { backgroundColor: theme[background], borderColor: theme[border] }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.card, borderWidth: 1, gap: Spacing.md, padding: Spacing.lg },
});
