import { useRouter, type Href } from 'expo-router';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ListRowProps {
  title: string;
  detail?: string;
  value?: string;
  /** An app route, or an external address. Without either, the row is plain text. */
  href?: Href;
  url?: string;
  isFirst?: boolean;
}

export function ListRow({ title, detail, value, href, url, isFirst = false }: ListRowProps) {
  const theme = useTheme();
  const router = useRouter();
  const content = (
    <>
      <View style={styles.text}>
        <ThemedText variant="row">{title}</ThemedText>
        {detail ? (
          <ThemedText variant="caption" color="textSecondary">
            {detail}
          </ThemedText>
        ) : null}
      </View>
      {value ? (
        <ThemedText color="textSecondary" style={styles.value}>
          {value}
        </ThemedText>
      ) : null}
      {href ? <Icon name="chevron" size={18} color={theme.tick} /> : null}
      {url ? <Icon name="external" size={18} color={theme.accent} /> : null}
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
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
    minHeight: 48,
    paddingVertical: Spacing.md,
  },
  text: { flex: 1, gap: 2 },
  value: { flexShrink: 1, textAlign: 'right' },
  pressed: { opacity: 0.6 },
});
