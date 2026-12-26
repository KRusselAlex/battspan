import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Spacing, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface IconLineProps {
  icon: IconName;
  color: ThemeColor;
  title?: string;
  body?: string;
}

export function IconLine({ icon, color, title, body }: IconLineProps) {
  const theme = useTheme();
  return (
    <View style={styles.line}>
      <Icon name={icon} size={20} color={theme[color]} />
      <View style={styles.text}>
        {title ? <ThemedText variant="heading">{title}</ThemedText> : null}
        {body ? <ThemedText>{body}</ThemedText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', gap: Spacing.sm },
  text: { flex: 1, gap: Spacing.xs },
});
