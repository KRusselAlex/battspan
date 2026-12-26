import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ScreenProps {
  title: string;
  subtitle?: string;
  /** Tab screens have no navigation bar, so they must clear the status bar themselves. */
  isTab?: boolean;
  children: ReactNode;
}

export function Screen({ title, subtitle, isTab = false, children }: ScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: isTab ? insets.top + Spacing.sm : Spacing.xs,
          paddingBottom: Spacing.xl + (isTab ? 0 : insets.bottom),
        },
      ]}>
      <View style={styles.header}>
        <ThemedText variant="screenTitle">{title}</ThemedText>
        {subtitle ? <ThemedText color="textSecondary">{subtitle}</ThemedText> : null}
      </View>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: 'center',
    gap: Spacing.md,
    maxWidth: 640,
    paddingHorizontal: Spacing.lg,
    width: '100%',
  },
  header: { gap: Spacing.xs, paddingBottom: Spacing.xs },
});
