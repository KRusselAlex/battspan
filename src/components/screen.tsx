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
  /** Drawn above the title. */
  top?: ReactNode;
  /** Buttons that stay visible at the bottom. */
  footer?: ReactNode;
  children: ReactNode;
}

export function Screen({ title, subtitle, isTab = false, top, footer, children }: ScreenProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: isTab ? insets.top + Spacing.sm : Spacing.xs,
            paddingBottom: Spacing.xl + (isTab || footer ? 0 : insets.bottom),
          },
        ]}>
        <View style={styles.header}>
          {top}
          <ThemedText variant="screenTitle">{title}</ThemedText>
          {subtitle ? <ThemedText color="textSecondary">{subtitle}</ThemedText> : null}
        </View>
        {children}
      </ScrollView>
      {footer ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, Spacing.lg) }]}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    alignSelf: 'center',
    gap: Spacing.md,
    maxWidth: 640,
    paddingHorizontal: Spacing.lg,
    width: '100%',
  },
  header: { gap: Spacing.xs, paddingBottom: Spacing.xs },
  footer: {
    alignSelf: 'center',
    gap: Spacing.sm,
    maxWidth: 640,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    width: '100%',
  },
});
