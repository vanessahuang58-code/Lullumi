import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

import { ownGlow } from './glowMarks';
import { usePointed } from './usePointed';

/** The light round a button that is under a mouse, a finger or keyboard focus. */
const lights = StyleSheet.create({
  // On a pale panel, where white light is lost.
  violet: {
    backgroundColor: brand.violetGlow,
    boxShadow: `0 0 0 2px ${brand.violet}, 0 0 24px 6px ${brand.violetGlow}`,
  },
  // On the dark sky.
  white: {
    backgroundColor: brand.violetGlow,
    boxShadow: `0 0 0 3px ${brand.silverEdge}, 0 0 30px 10px ${brand.silverGlow}, 0 0 60px 16px ${brand.lightLineGlow}`,
  },
});

/** A round-ended box that glows while the button in it is hovered, touched or focused. */
export function LightsUp({
  light,
  children,
}: {
  readonly light: keyof typeof lights;
  readonly children: ReactNode;
}) {
  const { pointed, pointing } = usePointed();
  return (
    <View {...ownGlow} {...pointing} style={[styles.box, pointed && lights[light]]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({ box: { borderRadius: 999 } });
