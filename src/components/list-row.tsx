import { useRouter, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ListRowProps {
  title: string;
  detail?: string;
  value?: string;
  valueColor?: ThemeColor;
  icon?: IconName;
  /** Draws the icon on a tile and the title in bold, for rows that give advice. */
  isTip?: boolean;
  color?: ThemeColor;
  /** An app route, or an external address. Without either, the row is plain text. */
  href?: Href;
  url?: string;
  isFirst?: boolean;
  /** Drawn under the text, at full width. */
  children?: ReactNode;
}

export function ListRow({
  title,
  detail,
  value,
  valueColor = 'textSecondary',
  icon,
  isTip = false,
  color = 'text',
  href,
  url,
  isFirst = false,
  children,
}: ListRowProps) {
  const theme = useTheme();
  const router = useRouter();
  const content = (
    <>
      <View style={styles.line}>
        {icon ? (
          <View style={isTip && [styles.tile, { backgroundColor: theme.neutral }]}>
            <Icon name={icon} size={isTip ? 20 : 22} color={theme[color]} />
          </View>
        ) : null}
        <View style={styles.text}>
          <ThemedText variant="row" color={color} style={isTip && styles.bold}>
            {title}
          </ThemedText>
          {detail ? (
            <ThemedText variant="caption" color="textSecondary">
              {detail}
            </ThemedText>
          ) : null}
        </View>
        {value ? (
          <ThemedText color={valueColor} style={styles.value}>
            {value}
          </ThemedText>
        ) : null}
        {href ? <Icon name="chevron" size={18} color={theme.tick} /> : null}
        {url ? <Icon name="external" size={18} color={theme.accent} /> : null}
      </View>
      {children}
    </>
  );
  const rowStyle = [styles.row, !isFirst && { borderColor: theme.border, borderTopWidth: 1 }];

  if (!href && !url) {
    return (
      <View accessible style={rowStyle}>
        {content}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole={url ? 'link' : 'button'}
      onPress={() => {
        if (href) router.push(href);
        // Nothing useful to do if the phone has no browser or mail app available.
        else if (url) Linking.openURL(url).catch(() => undefined);
      }}
      style={({ pressed }) => [rowStyle, pressed && styles.pressed]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { gap: Spacing.sm, justifyContent: 'center', minHeight: 48, paddingVertical: Spacing.md },
  line: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  tile: {
    alignItems: 'center',
    borderRadius: Radius.badge,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  text: { flex: 1, gap: 2 },
  bold: { fontWeight: '600' },
  value: { flexShrink: 1, textAlign: 'right' },
  pressed: { opacity: 0.6 },
});
