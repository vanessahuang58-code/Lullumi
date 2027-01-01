import { useReducedMotion } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { ownGlow } from './glowMarks';
import { usePointed } from './usePointed';

/**
 * Something to click that glows round the outside and grows a tiny bit while
 * it is pointed at (Vanessa, 12-29). `round` is the corner radius of its edge;
 * without one, a soft light shines out from behind it.
 */
export function Livens({
  light = '#ffe2a8',
  round,
  grow = 1.05,
  disabled = false,
  style,
  children,
}: {
  readonly light?: string;
  readonly round?: number;
  /** How big it gets. A wide thing needs less to show. */
  readonly grow?: number;
  /** Stays calm when pointed at, because it can't be clicked. */
  readonly disabled?: boolean;
  readonly style?: StyleProp<ViewStyle>;
  readonly children: ReactNode;
}) {
  const still = useReducedMotion();
  const { pointed, pointing } = usePointed();
  const lit = pointed && !disabled;
  return (
    <Animated.View
      {...ownGlow}
      {...pointing}
      style={[style, motion.growing, lit && !still && { transform: [{ scale: grow }] }]}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          round === undefined
            ? [
                styles.behind,
                { backgroundImage: `radial-gradient(closest-side, ${light}, transparent)` },
              ]
            : [
                StyleSheet.absoluteFill,
                { borderRadius: round, boxShadow: `0 0 0 1.5px ${light}, 0 0 20px 6px ${light}` },
              ],
          motion.lighting,
          { opacity: lit ? 0.75 : 0 },
        ]}
      />
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  behind: { position: 'absolute', left: '-22%', right: '-22%', top: '-16%', bottom: '-16%' },
});

const soft = { transitionDuration: '0.25s', transitionTimingFunction: 'ease-out' } as const;
const motion = css.create({
  growing: { ...soft, transitionProperty: 'transform' },
  lighting: { ...soft, transitionProperty: 'opacity' },
});
