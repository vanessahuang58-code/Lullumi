import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import day from '@/assets/brand/sky/day.webp';
import boy from '@/assets/brand/world/boy.webp';
import lumi from '@/assets/brand/world/lumi.webp';

import { Stars } from './Twinkle';
import { Layer, placeIn, sway, windowRatio, WorldWindow } from './WorldWindow';

/** Lights that twinkle in the sky, as percentages of the window. */
const stars = [
  { left: 33, top: 9, size: 22 },
  { left: 45, top: 44, size: 16 },
  { left: 56, top: 7, size: 26 },
  { left: 64, top: 48, size: 18 },
  { left: 91, top: 12, size: 22 },
] as const;

/**
 * The castle in the clouds by day, with a boy climbing the beanstalk and Lumi
 * leaping over the clouds to him. With reduced motion it holds still.
 */
export function CloudCastle({ label }: { readonly label: string }) {
  const still = useReducedMotion();
  return (
    <WorldWindow label={label} testID="cloud-castle">
      <Layer source={day} />
      <Stars places={stars} still={still} />
      <View style={styles.boy}>
        <Layer source={boy} />
      </View>
      <Animated.View style={[styles.lumi, !still && leaping.lumi]}>
        <Layer source={lumi} />
      </Animated.View>
    </WorldWindow>
  );
}

/** The part of day.webp (1920 by 1080) that the window shows: its middle. */
const height = 1920 / windowRatio;
const place = placeIn({ left: 0, top: (1080 - height) / 2, width: 1920, height });

// The numbers scripts/world/cut-climbers.py prints.
const styles = StyleSheet.create({
  boy: place(157.6, 195.2, 280, 654.4),
  lumi: place(867.2, 659.2, 389.6, 273.6),
});

const leaping = css.create({
  lumi: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ translateX: '2%' }, { translateY: '5%' }, { rotate: '2deg' }] },
      '100%': { transform: [{ translateX: '-3%' }, { translateY: '-7%' }, { rotate: '-2deg' }] },
    }),
    animationDuration: '2.6s',
  },
});
