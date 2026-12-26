import { Surface, useReducedMotion } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { brand } from '@/theme/palette';

import { Twinkle } from './Twinkle';
import { VineColumn } from './VineColumn';

/** Where the stars sit on the pane's edge, as percentages of its width and height. */
const stars = [
  { left: 2, top: 1, size: 44 },
  { left: 97, top: 0, size: 30 },
  { left: 100, top: 46, size: 22 },
  { left: 0, top: 72, size: 24 },
  { left: 98, top: 99, size: 40 },
  { left: 24, top: 100, size: 20 },
] as const;

/**
 * A pane over the sky, with a thin silver line and a few twinkling stars
 * round it and a vine climbing each side. The sky goes from very dark to very light, so the pane lets only a
 * hint of it through: text stays easy to read at any hour. Not blurred, which
 * would redraw the pane each time the sky changes.
 */
export function Glass({
  children,
  style,
}: {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const still = useReducedMotion();
  return (
    <View style={[styles.pane, style]}>
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.line]} />
      <Surface elevation="flat" radius="none" pointerEvents="none" style={styles.tint} />
      <VineColumn side="left" />
      <VineColumn side="right" />
      {stars.map(({ left, top, size }, i) => (
        <Twinkle
          key={i}
          light="star"
          size={size}
          seconds={3 + i * 0.4}
          wait={i * 2.3}
          still={still}
          style={{ left: `${left}%`, top: `${top}%` }}
        />
      ))}
      {children}
    </View>
  );
}

const radius = 32;
const lineWidth = 2.5;

const styles = StyleSheet.create({
  pane: {
    // Clear of the vines' leaves.
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderRadius: radius,
    boxShadow: `0 16px 48px ${brand.nightShadow}`,
  },
  line: {
    borderRadius: radius,
    backgroundImage: brand.lightLine,
    boxShadow: `0 0 18px ${brand.lightLineGlow}`,
  },
  // Covers all of the gradient but the line round the edge.
  tint: {
    position: 'absolute',
    top: lineWidth,
    left: lineWidth,
    right: lineWidth,
    bottom: lineWidth,
    opacity: 0.95,
    borderRadius: radius - lineWidth,
  },
});
