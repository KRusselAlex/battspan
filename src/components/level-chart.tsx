import { Platform, View } from 'react-native';
import Svg, { Path, Rect, Text } from 'react-native-svg';

import type { ObservedPeriod } from '@/core/battery/observed-periods';
import type { Reading } from '@/core/battery/reading';
import { useTheme } from '@/hooks/use-theme';

const LEFT = 42;
const RIGHT = 356;
const TOP = 8;
const BOTTOM = 152;
const FONT = Platform.select({ web: 'sans-serif' });

interface LevelChartProps {
  periods: ObservedPeriod[];
  from: number;
  to: number;
  timeLabels: string[];
  /** Read aloud instead of the drawing. */
  description: string;
}

/** Draws the level as steps, with the 5% rounding as a band. Unobserved time stays empty. */
export function LevelChart({ periods, from, to, timeLabels, description }: LevelChartProps) {
  const theme = useTheme();
  const x = (at: number) => LEFT + ((at - from) / (to - from)) * (RIGHT - LEFT);
  const y = (level: number) =>
    BOTTOM - (Math.min(100, Math.max(0, level)) / 100) * (BOTTOM - TOP);

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={description}>
      <Svg width="100%" height={200} viewBox="0 0 362 200">
        {[0, 50, 100].map((level) => (
          <Path key={level} d={`M${LEFT} ${y(level)}H${RIGHT}`} stroke={theme.border} />
        ))}
        {[0, 50, 100].map((level) => (
          <Text
            key={level}
            x={36}
            y={y(level) + 4}
            fontFamily={FONT}
            fontSize={12}
            fill={theme.textSecondary}
            textAnchor="end">
            {`${level}%`}
          </Text>
        ))}
        {periods.map((period) => {
          const steps = levelSteps(period.readings);
          return steps.map(({ start, end, level }) => (
            <Rect
              key={`${period.from}-${start}`}
              x={x(start)}
              y={y(level + 2.5)}
              width={Math.max(1, x(end) - x(start))}
              height={y(level - 2.5) - y(level + 2.5)}
              fill={theme.accentSoft}
            />
          ));
        })}
        {periods.map((period) => (
          <Path
            key={period.from}
            d={levelSteps(period.readings)
              .map(
                ({ start, end, level }, index) =>
                  `${index === 0 ? `M${x(start)} ` : 'V'}${y(level)}H${Math.max(x(end), x(start) + 1)}`,
              )
              .join('')}
            fill="none"
            stroke={theme.accent}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        ))}
        <Path d={`M${LEFT} 166H${RIGHT}`} stroke={theme.border} />
        {periods
          .filter((period) => period.isCharging)
          .map((period) => (
            <Rect
              key={period.from}
              x={x(period.from)}
              y={161}
              width={Math.max(2, x(period.to) - x(period.from))}
              height={10}
              rx={3}
              fill={theme.text}
            />
          ))}
        {timeLabels.map((label, index) => (
          <Text
            key={index}
            x={LEFT + (index / (timeLabels.length - 1)) * (RIGHT - LEFT)}
            y={194}
            fontFamily={FONT}
            fontSize={12}
            fill={theme.textSecondary}
            textAnchor={index === 0 ? 'start' : index === timeLabels.length - 1 ? 'end' : 'middle'}>
            {label}
          </Text>
        ))}
      </Svg>
    </View>
  );
}

/** Joins equal neighbours, so a day of minutes becomes a few shapes. */
function levelSteps(readings: Reading[]) {
  const steps: { start: number; end: number; level: number }[] = [];
  for (const { at, level } of readings) {
    const last = steps[steps.length - 1];
    if (last) last.end = at;
    if (last?.level !== level) steps.push({ start: at, end: at, level });
  }
  return steps;
}
