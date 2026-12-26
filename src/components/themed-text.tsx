import { StyleSheet, Text, type TextProps } from 'react-native';

import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ThemedTextProps extends TextProps {
  variant?: keyof typeof styles;
  color?: ThemeColor;
}

export function ThemedText({ variant = 'body', color = 'text', style, ...props }: ThemedTextProps) {
  const theme = useTheme();
  const isHeading = variant === 'screenTitle' || variant === 'title' || variant === 'heading';
  return (
    <Text
      accessibilityRole={isHeading ? 'header' : undefined}
      {...props}
      style={[styles[variant], { color: theme[color] }, style]}
    />
  );
}

const styles = StyleSheet.create({
  screenTitle: { fontSize: 34, lineHeight: 41, fontWeight: '700', letterSpacing: -0.6 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '600' },
  heading: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  row: { fontSize: 17, lineHeight: 24 },
  body: { fontSize: 15, lineHeight: 21 },
  bodyStrong: { fontSize: 15, lineHeight: 21, fontWeight: '600' },
  caption: { fontSize: 13, lineHeight: 18 },
});
