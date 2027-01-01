import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const COLUMNS = 6;
const HEIGHT = 200;
const SIZE = 32;

/** Fixed, repeatable drawing work. More layers mean more work. Changing it makes older results incomparable. */
export function MovingGraphics({ layers = 1 }: { layers?: number }) {
  const theme = useTheme();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [progress]);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.stage, { backgroundColor: theme.neutral }]}>
      {Array.from({ length: layers }, (_, layer) => (
        <View key={layer} style={[StyleSheet.absoluteFill, styles.layer]}>
          {Array.from({ length: COLUMNS }, (_, column) => {
            // Each layer runs a little later than the one before.
            const middle = (column + 1 + layer / layers) / (COLUMNS + 1);
            const move = progress.interpolate({
              inputRange: [0, middle, 1],
              outputRange: [0, HEIGHT - SIZE, 0],
            });
            const turn = progress.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', layer % 2 === 0 ? '360deg' : '-360deg'],
            });
            return (
              <Animated.View
                key={column}
                style={[
                  styles.block,
                  {
                    backgroundColor:
                      (column + layer) % 2 === 0 ? theme.logoShell : theme.logoSpan,
                    // See-through layers must be blended, which is more work.
                    opacity: layers > 1 ? 0.6 : 1,
                    transform: [{ translateY: move }, { rotate: turn }],
                  },
                ]}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    borderRadius: Radius.card,
    height: HEIGHT,
    overflow: 'hidden',
  },
  layer: { flexDirection: 'row', justifyContent: 'space-around' },
  block: { borderRadius: Radius.badge, height: SIZE, width: SIZE },
});
