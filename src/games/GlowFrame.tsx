import { useReducedMotion, useTheme } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

/**
 * The Lullumi frame for a game: a thin line of icy blue and purple light,
 * with small white stars on it that softly fade on and off, each at its own
 * time. Nothing moves when the device asks for reduced motion.
 */
export function GlowFrame({
  children,
  style,
}: {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const { semantic } = useTheme().theme;
  return (
    <View style={[styles.frame, { backgroundColor: semantic.color.surfaceRaised }, style]}>
      {children}
      <View
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        aria-hidden
      >
        {stars.map(({ left, top, size, wait }, i) => (
          <Animated.View
            key={i}
            style={[
              styles.star,
              { left, top, width: size, height: size, margin: -size / 2, borderRadius: size / 2 },
              reduced ? styles.lit : [motion.twinkle, { animationDelay: `${-wait}s` }],
            ]}
          />
        ))}
      </View>
    </View>
  );
}

/** Where the stars sit on the line, as percentages, and how far into their turn each starts. */
const stars = [
  { left: '0%', top: '0%', size: 14, wait: 0 },
  { left: '30%', top: '0%', size: 8, wait: 1.1 },
  { left: '72%', top: '0%', size: 10, wait: 2.4 },
  { left: '100%', top: '0%', size: 12, wait: 0.6 },
  { left: '100%', top: '45%', size: 8, wait: 1.8 },
  { left: '100%', top: '100%', size: 14, wait: 2.9 },
  { left: '60%', top: '100%', size: 9, wait: 0.3 },
  { left: '22%', top: '100%', size: 8, wait: 2.1 },
  { left: '0%', top: '100%', size: 12, wait: 1.4 },
  { left: '0%', top: '52%', size: 9, wait: 3.2 },
] as const;

const styles = StyleSheet.create({
  frame: {
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: 'rgba(170, 190, 255, 0.85)',
    // Blue light outside the line, purple just inside it.
    boxShadow: '0 0 14px 2px rgba(120, 150, 255, 0.45), inset 0 0 12px rgba(150, 110, 240, 0.35)',
    padding: 20,
  },
  star: {
    position: 'absolute',
    backgroundColor: '#f4f8ff',
    boxShadow: '0 0 8px 3px rgba(205, 225, 255, 0.85)',
  },
  lit: { opacity: 0.85 },
});

const motion = css.create({
  twinkle: {
    animationName: css.keyframes({
      from: { opacity: 0.15, transform: [{ scale: 0.6 }] },
      to: { opacity: 1, transform: [{ scale: 1 }] },
    }),
    animationDuration: '3s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
});

/** The soft white glow round a game's buttons, matching the site's glowing buttons. */
export const buttonGlow: ViewStyle = {
  boxShadow: '0 0 12px 2px rgba(255, 255, 255, 0.55)',
};

/** The site's playful round letters (Fredoka), for the words children tap. */
export const playful: TextStyle = { fontFamily: 'Fredoka, ui-rounded, system-ui, sans-serif' };
