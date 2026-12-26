import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const MARK_HEIGHT = 34;
const MARK_RATIO = 744 / 380;

/** Mark and name side by side. Shapes match scripts/generate-icons.py. */
export function BrandLogo({ name }: { name: string }) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Svg width={MARK_HEIGHT * MARK_RATIO} height={MARK_HEIGHT} viewBox="150 322 744 380">
        <Path d="M376 322H246a96 96 0 0 0-96 96v188a96 96 0 0 0 96 96h130z" fill={theme.logoShell} />
        <Rect x="424" y="322" width="212" height="380" fill={theme.logoSpan} />
        <Path d="M684 322h30a96 96 0 0 1 96 96v188a96 96 0 0 1-96 96h-30z" fill={theme.logoShell} />
        <Rect x="838" y="432" width="56" height="160" rx="28" fill={theme.logoShell} />
      </Svg>
      <Text accessibilityRole="header" style={[styles.name, { color: theme.text }]}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md, paddingTop: Spacing.sm },
  name: { flexShrink: 1, fontSize: 36, fontWeight: '700', letterSpacing: -1.1, lineHeight: 43 },
});
