import { Surface } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { brand } from '@/theme/palette';

import { GildedFrame } from './GildedFrame';

/**
 * A pane of tinted glass over the sky, in a gold frame. The sky goes from very dark to very
 * light, so the pane lets only a hint of it through: text stays easy to read
 * at any hour. Not blurred, which would redraw the pane each time the sky changes.
 */
export function Glass({
  children,
  style,
}: {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.pane, style]}>
      <Surface
        elevation="flat"
        radius="none"
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, styles.tint]}
      />
      <GildedFrame radius={radius} />
      {children}
    </View>
  );
}

const radius = 28;

const styles = StyleSheet.create({
  pane: {
    // Clear of the frame's scrolls and leaves.
    paddingHorizontal: 24,
    paddingVertical: 34,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: brand.glassEdge,
    boxShadow: `0 16px 48px ${brand.nightShadow}, 0 0 28px ${brand.violetGlow}`,
  },
  // Inside the 1px edge, so the corners line up.
  tint: { opacity: 0.88, borderRadius: radius - 1 },
});
