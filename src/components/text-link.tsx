import { Pressable, StyleSheet } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface TextLinkProps {
  label: string;
  onPress: () => void;
  icon?: IconName;
  color?: ThemeColor;
}

export function TextLink({ label, onPress, icon, color = 'accent' }: TextLinkProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole={icon === 'external' ? 'link' : 'button'}
      onPress={onPress}
      style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
      <ThemedText variant="bodyStrong" color={color}>
        {label}
      </ThemedText>
      {icon ? <Icon name={icon} size={16} color={theme[color]} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: 4,
    minHeight: 44,
  },
  pressed: { opacity: 0.6 },
});
