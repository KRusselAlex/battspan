import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { InfoCard } from '@/components/info-card';
import { Spacing } from '@/constants/theme';
import { describeRuntime, isRunningOnPhysicalIphone } from '@/core/runtime/describe-runtime';
import { useTheme } from '@/hooks/use-theme';
import { getRuntimeInfo } from '@/services/runtime/get-runtime-info';

export default function HomeScreen() {
  const theme = useTheme();
  const info = getRuntimeInfo();

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Battery Diagnostic' }} />

      <Text style={[styles.tagline, { color: theme.textSecondary }]}>
        Don’t just trust the battery percentage. Test the battery.
      </Text>

      <InfoCard title="Setup check">
        <Text style={[styles.status, { color: theme.positive }]}>
          {isRunningOnPhysicalIphone(info)
            ? '✓ Running on your iPhone'
            : '✓ App is running (not on a physical iPhone)'}
        </Text>
        {describeRuntime(info).map((row) => (
          <View key={row.label} accessible style={[styles.row, { borderColor: theme.border }]}>
            <Text style={[styles.body, { color: theme.textSecondary }]}>{row.label}</Text>
            <Text style={[styles.body, styles.value, { color: theme.text }]}>{row.value}</Text>
          </View>
        ))}
      </InfoCard>

      <InfoCard title="Battery diagnosis">
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          No data yet. Battery features are not built in this version.
        </Text>
      </InfoCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignSelf: 'center',
    gap: Spacing.md,
    maxWidth: 640,
    padding: Spacing.md,
    width: '100%',
  },
  tagline: { fontSize: 16, lineHeight: 22 },
  status: { fontSize: 16, fontWeight: '600' },
  row: {
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: Spacing.md,
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
  },
  body: { fontSize: 15, lineHeight: 21 },
  value: { flexShrink: 1, textAlign: 'right' },
});
