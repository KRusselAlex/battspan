import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { IconLine } from '@/components/icon-line';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing, type ThemeColor } from '@/constants/theme';
import type { CapacityGap, GapLevel } from '@/core/analytics/compare';
import { useTheme } from '@/hooks/use-theme';
import { useLanguage } from '@/i18n/language-context';

const COLORS: Record<GapLevel, ThemeColor> = {
  big: 'danger',
  some: 'warning',
  small: 'textSecondary',
  higher: 'textSecondary',
};

interface CapacityGapCardProps {
  gap: CapacityGap;
  subtitle?: string;
  /** Links under the result. */
  children?: ReactNode;
}

/** The percentage the phone shows, our estimate, and how far apart they are. */
export function CapacityGapCard({ gap, subtitle, children }: CapacityGapCardProps) {
  const theme = useTheme();
  const { t } = useLanguage();
  const color = COLORS[gap.level];
  const isWarning = gap.level === 'big' || gap.level === 'some';
  const low = Math.min(gap.range.low, 100);
  const high = Math.min(gap.range.high, 100);
  const beyond = Math.max(0, gap.declared - high);

  return (
    <Card border={isWarning ? color : 'border'}>
      <View>
        <ThemedText variant="heading">{t.gap.title}</ThemedText>
        {subtitle ? (
          <ThemedText variant="caption" color="textSecondary">
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      <View style={styles.figures}>
        <Figure label={t.gap.declared} value={t.percent(gap.declared)} />
        <Figure
          label={t.gap.estimated}
          value={t.gap.range(gap.range)}
          unit={t.gap.about(gap.estimated)}
        />
        <Figure
          label={t.gap.difference}
          value={t.signed(gap.difference)}
          unit={t.gap.points(gap.difference)}
          color={color}
        />
      </View>
      {/* Decorative: up to the estimate, its range, then what the iPhone shows beyond it. */}
      <View aria-hidden accessibilityElementsHidden style={styles.barFrame}>
        <View style={[styles.bar, { backgroundColor: theme.neutral }]}>
          <View style={{ width: `${low}%`, backgroundColor: theme.accent }} />
          <View style={{ width: `${high - low}%`, backgroundColor: theme.tick }} />
          <View
            style={{
              width: `${beyond}%`,
              backgroundColor: isWarning ? theme[color] : theme.accentSoft,
            }}
          />
        </View>
      </View>
      <IconLine
        icon={isWarning ? 'warning' : 'info'}
        color={color}
        title={t.gap.levels[gap.level].title}
        body={t.gap.levels[gap.level].body}
      />
      <ThemedText variant="caption" color="textSecondary">
        {t.gap.note}
      </ThemedText>
      {children}
    </Card>
  );
}

interface FigureProps {
  label: string;
  value: string;
  unit?: string;
  color?: ThemeColor;
}

function Figure({ label, value, unit, color }: FigureProps) {
  return (
    <View accessible style={styles.figure}>
      <ThemedText variant="caption" color="textSecondary" style={styles.label}>
        {label}
      </ThemedText>
      <ThemedText
        variant="title"
        color={color}
        accessibilityRole="text"
        numberOfLines={1}
        adjustsFontSizeToFit>
        {value}
      </ThemedText>
      {unit ? (
        <ThemedText variant="caption" color={color}>
          {unit}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  figures: { flexDirection: 'row', gap: Spacing.md },
  figure: { flex: 1, gap: 2 },
  label: { minHeight: 36 },
  barFrame: { borderRadius: Radius.badge, overflow: 'hidden' },
  bar: { flexDirection: 'row', height: 14 },
});
