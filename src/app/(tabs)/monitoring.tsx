import { StyleSheet, Switch, View } from 'react-native';

import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { LevelChart } from '@/components/level-chart';
import { ListCard } from '@/components/list-card';
import { ListRow } from '@/components/list-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { observedPeriods, observedTime } from '@/core/battery/observed-periods';
import { formatDuration } from '@/core/format-duration';
import { useTheme } from '@/hooks/use-theme';
import { useFormatTime } from '@/i18n/use-format-time';
import { useLanguage } from '@/i18n/language-context';
import { readingStorage } from '@/services/battery/reading-storage';
import { useBattery } from '@/state/battery-context';

export default function MonitoringScreen() {
  const { t } = useLanguage();
  const theme = useTheme();
  const formatTime = useFormatTime();
  const { latest, now, isMonitoring, setMonitoring } = useBattery();

  const midnight = new Date(now).setHours(0, 0, 0, 0);
  const nextMidnight = new Date(midnight).setHours(24);
  const readings = readingStorage.between(midnight, now);
  const periods = observedPeriods(readings);
  const summary = t.monitoring.observed(formatDuration(observedTime(readings)));

  return (
    <Screen title={t.tabs.monitoring} isTab>
      <Card>
        <View style={styles.switchRow}>
          <ThemedText variant="heading" accessibilityRole="text" style={styles.switchLabel}>
            {t.monitoring.toggle}
          </ThemedText>
          <Switch
            accessibilityLabel={t.monitoring.toggle}
            value={isMonitoring}
            onValueChange={setMonitoring}
            trackColor={{ true: theme.accent }}
          />
        </View>
        <ThemedText color="textSecondary">{t.monitoring.limit}</ThemedText>
      </Card>

      <ListCard>
        <ListRow
          isFirst
          title={t.monitoring.now}
          detail={latest ? t.battery.states[latest.state] : undefined}
          value={latest ? t.percent(latest.level) : t.battery.unknown}
        />
      </ListCard>

      <Card>
        <ThemedText variant="heading">{t.monitoring.today}</ThemedText>
        <ThemedText color="textSecondary">
          {periods.length > 0 ? summary : t.monitoring.empty}
        </ThemedText>
        <LevelChart
          periods={periods}
          from={midnight}
          to={nextMidnight}
          timeLabels={['00:00', '06:00', '12:00', '18:00', '24:00']}
          description={periods.length > 0 ? summary : t.monitoring.empty}
        />
        <ThemedText variant="caption" color="textSecondary">
          {t.battery.chartNote}
        </ThemedText>
      </Card>

      {periods.length > 0 ? (
        <>
          <ThemedText variant="heading">{t.monitoring.periods}</ThemedText>
          <ListCard>
            {periods.toReversed().map((period, index) => (
              <ListRow
                key={period.from}
                isFirst={index === 0}
                title={`${formatTime(period.from)}–${formatTime(period.to)}`}
                detail={
                  formatDuration(period.to - period.from) +
                  (period.isCharging ? ` · ${t.battery.states.charging}` : '')
                }
                value={t.battery.change(period.startLevel, period.endLevel)}
              />
            ))}
          </ListCard>
        </>
      ) : null}

      <IconLine icon="info" color="textSecondary" body={t.monitoring.gaps} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  switchRow: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  switchLabel: { flex: 1 },
});
