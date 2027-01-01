import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { StarIcon } from '@/ui/StarIcon';

import { flight, flyingStars } from './spending';

type Spot = readonly [x: number, y: number];
const starSize = 30;

/** The stars a child spends, flying one after another from their count to the price. */
export function StarStream({
  price,
  from,
  to,
}: {
  readonly price: number;
  readonly from: Spot;
  readonly to: Spot;
}) {
  // Made once: the counts around them change all the way, and must not start them again.
  const [paths] = useState(() =>
    Array.from({ length: flyingStars(price) }, (_, i) => path(from, to, i)),
  );
  return (
    <View pointerEvents="none" aria-hidden style={StyleSheet.absoluteFill}>
      {paths.map((animationName, i) => (
        <Animated.View
          key={i}
          style={[
            styles.star,
            {
              animationName,
              animationDuration: `${flight.time}ms`,
              animationDelay: `${flight.gap * i}ms`,
              animationTimingFunction: 'ease-in',
              animationFillMode: 'both',
            },
          ]}
        >
          <StarIcon size={starSize} />
        </Animated.View>
      ))}
    </View>
  );
}

/** One star's way: each swings out a little differently, so they stream instead of line up. */
function path([fromX, fromY]: Spot, [toX, toY]: Spot, i: number) {
  const swing = ((i * 5) % 7) * 11 - 20;
  const at = (x: number, y: number, scale: number, turn: number) => [
    { translateX: x - starSize / 2 },
    { translateY: y - starSize / 2 },
    { scale },
    { rotate: `${turn}deg` },
  ];
  return css.keyframes({
    '0%': { opacity: 0, transform: at(fromX, fromY, 0.8, 0) },
    '4%': { opacity: 1, transform: at(fromX, fromY, 0.9, 10) },
    '50%': {
      opacity: 1,
      transform: at((fromX + toX) / 2 + swing, (fromY + toY) / 2 + swing / 3, 1.2, 120),
    },
    '96%': { opacity: 1, transform: at(toX, toY, 0.7, 260) },
    '100%': { opacity: 0, transform: at(toX, toY, 0.5, 280) },
  });
}

const styles = StyleSheet.create({
  star: { position: 'absolute', left: 0, top: 0 },
});
