import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { seededRandom } from '@/storyMaker/random';
import { party } from '@/theme/palette';

const count = 72;

/** The same party every time, so it always looks right. */
const random = seededRandom(7);

/** How far from the middle, as a share of the width, paper falls clear of the one it is for. */
const clearOfMiddle = 0.27;
/** How many times the light rain comes round before the room settles. */
const rains = 4;

/** One paper: its color, shape and size, and where it drifts across the room, as shares of the width. */
const papers = Array.from({ length: count }, (_, i) => ({
  color: party.papers[i % party.papers.length]!,
  round: i % 4 === 0,
  size: 8 + random.next() * 7,
  across: random.next(),
  up: random.next(),
  sway: (random.next() - 0.5) * 0.1,
  turn: (random.next() - 0.5) * 900,
  /** Every third one rains on after the burst. */
  staying: i % 3 === 0,
  seconds: 3.4 + random.next() * 2.4,
  late: random.next(),
}));

/**
 * Paper confetti over a room `w` by `h`: a burst from the middle that flutters
 * down, then a light rain of it. When `still`, a few papers simply hang there.
 * `layer` splits it: what falls down the middle goes behind the one it is for, and the
 * sides go in front, so no face is ever covered.
 */
export function Confetti({
  w,
  h,
  still,
  layer,
}: {
  readonly w: number;
  readonly h: number;
  readonly still: boolean;
  readonly layer: 'behind' | 'front';
}) {
  const pieces = useMemo(
    () =>
      papers.flatMap((paper, i) => {
        // Paper that hangs still would hide a word for good, so it all goes behind, and less of it.
        if (still)
          return layer === 'behind' && i % 2 === 0
            ? [{ ...paper, i, ...flights(paper, w, h) }]
            : [];
        const side = Math.abs(paper.across - 0.5) > clearOfMiddle;
        return (layer === 'front') === side ? [{ ...paper, i, ...flights(paper, w, h) }] : [];
      }),
    [w, h, layer, still],
  );
  return (
    <View pointerEvents="none" aria-hidden style={[StyleSheet.absoluteFill, styles.room]}>
      {pieces.map(({ i, color, round, size, across, up, seconds, late, staying, burst, rain }) => {
        const shape = {
          width: size,
          height: round ? size : size * 1.7,
          borderRadius: round ? size : 2,
          backgroundColor: color,
        };
        if (still) {
          // Along the sides and the top, clear of the kid in the middle.
          const side = across < 0.5 ? across * 0.4 : 1 - (1 - across) * 0.4;
          return (
            <View
              key={i}
              style={[
                styles.paper,
                shape,
                { left: side * w, top: up * h, transform: [{ rotate: `${up * 360}deg` }] },
              ]}
            />
          );
        }
        return (
          <Animated.View
            key={i}
            style={[
              styles.paper,
              shape,
              {
                animationName: staying ? [burst, rain] : burst,
                animationDuration: staying
                  ? [`${seconds}s`, `${seconds + 3}s`]
                  : (`${seconds}s` as const),
                animationDelay: staying ? ['0.15s', `${seconds + late * 5}s`] : '0.15s',
                animationIterationCount: staying ? [1, rains] : 1,
                animationTimingFunction: 'linear',
                animationFillMode: 'both',
              },
            ]}
          />
        );
      })}
    </View>
  );
}

function flights({ across, up, sway, turn }: (typeof papers)[number], w: number, h: number) {
  const from = { x: w / 2, y: h * 0.55 };
  // Out from the middle, highest over it, then down past the floor.
  const x = across * w;
  const top = h * (0.02 + up * 0.4);
  const swing = sway * w;
  const at = (px: number, py: number, spun: number, flip: number) => [
    { translateX: px },
    { translateY: py },
    { rotate: `${turn * spun}deg` },
    { scaleY: flip },
  ];
  const burst = css.keyframes({
    '0%': { opacity: 0, transform: at(from.x, from.y, 0, 1) },
    '3%': { opacity: 1, transform: at(from.x + (x - from.x) * 0.35, from.y * 0.7, 0.1, 0.8) },
    '12%': { opacity: 1, transform: at(from.x + (x - from.x) * 0.85, top + h * 0.03, 0.3, 1) },
    '20%': { opacity: 1, transform: at(x, top, 0.4, 0.3) },
    '40%': { opacity: 1, transform: at(x + swing, top + (h - top) * 0.22, 0.55, 1) },
    '60%': { opacity: 1, transform: at(x - swing, top + (h - top) * 0.48, 0.7, 0.3) },
    '80%': { opacity: 1, transform: at(x + swing, top + (h - top) * 0.75, 0.85, 1) },
    '100%': { opacity: 0, transform: at(x, h + 20, 1, 0.4) },
  });
  const rain = css.keyframes({
    '0%': { opacity: 0, transform: at(x, -24, 0, 1) },
    '4%': { opacity: 0.9, transform: at(x, h * 0.02, 0.05, 0.8) },
    '25%': { opacity: 0.9, transform: at(x + swing, h * 0.25, 0.25, 0.3) },
    '50%': { opacity: 0.9, transform: at(x - swing, h * 0.5, 0.5, 1) },
    '75%': { opacity: 0.9, transform: at(x + swing, h * 0.75, 0.75, 0.3) },
    '100%': { opacity: 0, transform: at(x, h + 20, 1, 1) },
  });
  return { burst, rain };
}

const styles = StyleSheet.create({
  room: { overflow: 'hidden' },
  paper: { position: 'absolute', left: 0, top: 0 },
});
