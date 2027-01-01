import { StyleSheet } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { modeColors } from '@/theme/palette';

import { dimAt } from './windDown';

/**
 * A dark veil over the pages that thickens little by little as the night's
 * stories go on, so the screen grows dimmer before lights off. Taps go through.
 */
export function BedtimeDim({ depth }: { readonly depth: number }) {
  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      style={[styles.veil, motion.settle, { opacity: dimAt(depth) }]}
    />
  );
}

const styles = StyleSheet.create({
  veil: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: modeColors.lightsOff,
  },
});

const motion = css.create({
  // Each page's step is slow enough that no one sees it change.
  settle: {
    transitionProperty: 'opacity',
    transitionDuration: '6s',
    transitionTimingFunction: 'ease-in-out',
  },
});
