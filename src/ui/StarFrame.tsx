import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import line from '@/assets/brand/frame/line.webp';

import { Twinkle } from './Twinkle';

/** The shape the frame's line is painted for (scripts/frame-line.py), and how round its corners are. */
export const frameRatio = 1228 / 1265;
export const frameRadius = '4.5%';

/** The room round the painted line for its glow, for the frame's width and height. */
const glowX = `${(-88 / 1228) * 100}%` as const;
const glowY = `${(-88 / 1265) * 100}%` as const;

/**
 * Where each star sits on the frame, as percentages of its width and height.
 * The large ones keep to the corners and the upper sides, clear of the labels
 * painted along the bottom of the pictures.
 */
const stars = [
  { left: 1, top: 1, size: 70 },
  { left: 27, top: 0, size: 36 },
  { left: 63, top: 0, size: 32 },
  { left: 99.5, top: 3, size: 54 },
  { left: 100, top: 34, size: 38 },
  { left: 0, top: 29, size: 36 },
  { left: 0, top: 63, size: 42 },
  { left: 100, top: 70, size: 46 },
  { left: 1, top: 99.5, size: 56 },
  { left: 37, top: 100, size: 34 },
  { left: 70, top: 100, size: 38 },
  { left: 99, top: 99.5, size: 66 },
] as const;

/** Small lights scattered just outside the line: `along` a side, `out` from it in pixels. */
const sparks = Array.from({ length: 40 }, (_, i) => ({
  side: (['top', 'right', 'bottom', 'left'] as const)[i % 4],
  along: 5 + ((i * 38.2) % 90),
  out: 1 + ((i * 5) % 13),
  size: 6 + ((i * 7) % 9),
}));

/**
 * A thin line of icy blue and purple light round its parent, with stars along it
 * that softly fade on and off, each at its own time. `still` keeps them all lit.
 * Its parent must have the shape `frameRatio`. It only decorates: taps go
 * through, and screen readers skip it.
 */
export function StarFrame({ still }: { readonly still: boolean }) {
  return (
    <View
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      testID="star-frame"
    >
      <Image source={line} contentFit="fill" accessible={false} alt="" style={styles.line} />
      {sparks.map(({ side, along, out, size }, i) => (
        <Twinkle
          key={`spark ${i}`}
          light={i % 3 === 0 ? 'spark' : 'violet'}
          size={size}
          // Uneven steps, so neighbors are always at different points.
          seconds={2.6 + (i % 5) * 0.4}
          wait={(i * 1.7) % 7}
          still={still}
          style={
            side === 'top' || side === 'bottom'
              ? { left: `${along}%`, [side]: -out }
              : { top: `${along}%`, [side]: -out }
          }
        />
      ))}
      {stars.map(({ left, top, size }, i) => (
        <Twinkle
          key={`star ${i}`}
          light="star"
          size={size}
          seconds={3 + ((i * 7) % 5) * 0.45}
          wait={(i * 2.3) % 6}
          still={still}
          style={{ left: `${left}%`, top: `${top}%` }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  line: { position: 'absolute', left: glowX, right: glowX, top: glowY, bottom: glowY },
});
