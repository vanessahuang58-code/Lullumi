import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { brand } from '@/theme/palette';

const count = 9;
/** Each sparkle flies out from the middle, then fades. */
const flights = Array.from({ length: count }, (_, i) => {
  const turn = (360 / count) * i - 90;
  return css.keyframes({
    '0%': { opacity: 0, transform: [{ rotate: `${turn}deg` }, { translateX: 0 }, { scale: 0.3 }] },
    '30%': { opacity: 1 },
    '100%': {
      opacity: 0,
      transform: [{ rotate: `${turn + 14}deg` }, { translateX: 34 + (i % 3) * 14 }, { scale: 1 }],
    },
  });
});

/** One quick burst of stars around a point. Give it a new `key` to play again. */
export function Sparkles({
  x,
  y,
  reach,
}: {
  readonly x: number;
  readonly y: number;
  /** How far from the middle the stars start. */
  readonly reach: number;
}) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill} accessible={false}>
      {flights.map((flight, i) => {
        const angle = ((360 / count) * i - 90) * (Math.PI / 180);
        return (
          <Animated.View
            key={i}
            style={[
              styles.star,
              {
                left: x + Math.cos(angle) * reach * 0.75 - 8,
                top: y + Math.sin(angle) * reach * 0.75 - 8,
                animationName: flight,
                animationDuration: '0.75s',
                animationTimingFunction: 'ease-out',
                animationFillMode: 'both',
              },
            ]}
          >
            <View style={[styles.ray, styles.across]} />
            <View style={[styles.ray, styles.down]} />
            <View style={styles.heart} />
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  star: { position: 'absolute', width: 16, height: 16 },
  ray: { position: 'absolute', backgroundColor: brand.honey, borderRadius: 2 },
  across: { left: 0, top: 6.5, width: 16, height: 3 },
  down: { left: 6.5, top: 0, width: 3, height: 16 },
  heart: {
    position: 'absolute',
    left: 4.5,
    top: 4.5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 8px ${brand.starGlow}`,
  },
});
