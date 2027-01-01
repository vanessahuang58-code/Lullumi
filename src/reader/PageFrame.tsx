import { StyleSheet, View } from 'react-native';

import { Image } from '@/ui/Image';

import type { BookTone } from './bookTones';

/** How far in from the paper's edge the frame's line runs. */
const inset = 15;
/** Where the line runs in a corner's picture, and how round it is (`scripts/book-frame.mjs`). */
const lineIn = 54 / 560;
const roundness = 74 / 560;

/** Vines twining round a page's corners, with a leaf and a star, joined by a thin line. */
export function PageFrame({
  tone,
  large,
  dim,
}: {
  readonly tone: BookTone;
  readonly large: boolean;
  /** Quieter, on bedtime's dark paper. */
  readonly dim: boolean;
}) {
  const corner = large ? 132 : 112;
  const out = inset - corner * lineIn;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, dim && styles.dim]}>
      <View style={[styles.line, { borderColor: tone.line, borderRadius: corner * roundness }]} />
      {corners.map(({ x, y }) => (
        <Image
          key={`${x} ${y}`}
          source={tone.frame}
          accessible={false}
          style={[
            styles.corner,
            { width: corner, height: corner },
            { [x < 0 ? 'left' : 'right']: out, [y < 0 ? 'top' : 'bottom']: out },
            { transform: [{ scaleX: -x }, { scaleY: -y }] },
          ]}
        />
      ))}
    </View>
  );
}

const corners = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: -1, y: 1 },
  { x: 1, y: 1 },
] as const;

const styles = StyleSheet.create({
  dim: { opacity: 0.6 },
  line: {
    position: 'absolute',
    top: inset,
    bottom: inset,
    left: inset,
    right: inset,
    borderWidth: 1.2,
  },
  corner: { position: 'absolute' },
});
