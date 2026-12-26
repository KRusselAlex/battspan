import { Platform, View } from 'react-native';
import Svg, { Path, Rect, Text } from 'react-native-svg';

import { healthScale } from '@/core/health/health-scale';
import { useTheme } from '@/hooks/use-theme';

const LEFT = 6;
const WIDTH = 350;
// Browsers draw SVG text in a serif font unless told otherwise.
const FONT = Platform.select({ web: 'sans-serif' });

interface HealthScaleViewProps {
  /** An exact reading is drawn as a line, an estimate as a band, and a missing value as nothing. */
  value: number | { low: number; high: number } | null;
}

/** Decorative: the text next to it must say the same thing. */
export function HealthScaleView({ value }: HealthScaleViewProps) {
  const theme = useTheme();
  const range = typeof value === 'object' ? value : null;
  const exact = typeof value === 'number' ? value : null;
  const { start, ticks, labels } = healthScale(range?.low ?? exact);
  const x = (percent: number) => LEFT + ((percent - start) / (100 - start)) * WIDTH;
  const tickTop = (percent: number) => (labels.includes(percent) ? 10 : percent % 5 === 0 ? 14 : 17);

  return (
    <View accessibilityElementsHidden aria-hidden importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height={42} viewBox="0 0 362 42" preserveAspectRatio="xMidYMid meet">
        {range ? (
          <Rect
            x={x(range.low)}
            y={2}
            width={x(range.high) - x(range.low)}
            height={20}
            rx={3}
            fill={theme.accent}
          />
        ) : null}
        <Path
          d={ticks.map((tick) => `M${x(tick)} 22V${tickTop(tick)}`).join('')}
          stroke={theme.tick}
        />
        <Path
          d={`M${LEFT} 22.5H${LEFT + WIDTH}`}
          stroke={theme.tick}
          strokeDasharray={value === null ? '3 4' : undefined}
        />
        {exact !== null ? (
          <>
            <Path d={`M${x(exact)} 1V24`} stroke={theme.card} strokeWidth={7} />
            <Path
              d={`M${x(exact)} 2V24`}
              stroke={theme.text}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </>
        ) : null}
        {labels.map((label) => (
          <Text
            key={label}
            x={label === start ? 1 : label === 100 ? 361 : x(label)}
            y={38}
            fontFamily={FONT}
            fontSize={12}
            fill={theme.textSecondary}
            textAnchor={label === start ? 'start' : label === 100 ? 'end' : 'middle'}>
            {`${label}%`}
          </Text>
        ))}
      </Svg>
    </View>
  );
}
