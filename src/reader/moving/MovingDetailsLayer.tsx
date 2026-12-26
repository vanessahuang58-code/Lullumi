import { Image } from '@/ui/Image';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import sheenImage from '@/assets/moving-light/sheen.webp';

import { PictureCrop } from './PictureCrop';
import {
  pageSize,
  type Box,
  type CutOut,
  type CutOuts,
  type Fire,
  type MovingDetails,
  type Sheet,
  type Shine,
  type Stream,
} from './types';

/** A flame's slow, uneven dance; its foot stays on the wick. */
const flicker = css.keyframes({
  '0%': { transform: [{ scaleX: 1 }, { scaleY: 1 }, { skewX: '0deg' }] },
  '16%': { transform: [{ scaleX: 0.95 }, { scaleY: 1.09 }, { skewX: '4deg' }] },
  '31%': { transform: [{ scaleX: 1.04 }, { scaleY: 0.96 }, { skewX: '1deg' }] },
  '49%': { transform: [{ scaleX: 0.97 }, { scaleY: 1.13 }, { skewX: '-6deg' }] },
  '64%': { transform: [{ scaleX: 1.05 }, { scaleY: 0.94 }, { skewX: '-2deg' }] },
  '82%': { transform: [{ scaleX: 0.96 }, { scaleY: 1.07 }, { skewX: '5deg' }] },
  '100%': { transform: [{ scaleX: 1 }, { scaleY: 1 }, { skewX: '0deg' }] },
});

/** Light that swells and sinks, softly, as a flame's does. */
const shimmer = css.keyframes({
  '0%': { opacity: 0.16, transform: [{ scale: 0.94 }] },
  '22%': { opacity: 0.42, transform: [{ scale: 1.04 }] },
  '38%': { opacity: 0.26, transform: [{ scale: 0.98 }] },
  '60%': { opacity: 0.5, transform: [{ scale: 1.08 }] },
  '78%': { opacity: 0.24, transform: [{ scale: 0.97 }] },
  '100%': { opacity: 0.16, transform: [{ scale: 0.94 }] },
});

/** A band of light that glides across something shiny, then rests. */
const sweep = css.keyframes({
  '0%': { transform: [{ translateX: '-110%' }, { rotate: '18deg' }] },
  '38%': { transform: [{ translateX: '210%' }, { rotate: '18deg' }] },
  '100%': { transform: [{ translateX: '210%' }, { rotate: '18deg' }] },
});

/**
 * The parts of a painting that move by themselves: fire flickers, water runs, vapor
 * drifts and shiny things catch the light. Fills the painting it lies on. `pace`
 * stretches every movement's time, so Night mode is slower.
 */
export function MovingDetailsLayer({
  details: { cutOuts, shine = [] },
  pace,
}: {
  readonly details: MovingDetails;
  readonly pace: number;
}) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {cutOuts === undefined ? null : <MovingCutOuts cutOuts={cutOuts} pace={pace} />}
      {shine.map((part, index) => (
        <Sheen key={index} shine={part} seconds={7 * pace} offset={index} />
      ))}
    </View>
  );
}

function MovingCutOuts({
  cutOuts: { sheet, water = [], glow = [], fire = [], vapor = [] },
  pace,
}: {
  readonly cutOuts: CutOuts;
  readonly pace: number;
}) {
  return (
    <>
      {water.map((part, index) => (
        <Running key={index} stream={part} sheet={sheet} seconds={4.5 * pace} offset={index} />
      ))}
      {glow.map((light, index) => (
        <SoftLight key={index} light={light} sheet={sheet} seconds={6 * pace} offset={index} />
      ))}
      {fire.map((part, index) => (
        <Flame key={index} fire={part} sheet={sheet} pace={pace} offset={index} />
      ))}
      {vapor.map((part, index) => (
        <Running key={index} stream={part} sheet={sheet} seconds={11 * pace} offset={index} />
      ))}
    </>
  );
}

/** A box on the page, as shares of the painting, so it keeps its place at any size. */
function place([left, top, width, height]: Box): ViewStyle {
  return {
    position: 'absolute',
    left: `${(left / pageSize) * 100}%`,
    top: `${(top / pageSize) * 100}%`,
    width: `${(width / pageSize) * 100}%`,
    height: `${(height / pageSize) * 100}%`,
    overflow: 'hidden',
  };
}

/** Steps of the golden ratio spread any number of alike movements, so they never move as one. */
function spread(offset: number) {
  return (offset * 0.618) % 1;
}

/** How long one round of a movement takes, starting some rounds (such as 0.5) in. */
function timing(seconds: number, roundsIn: number) {
  return {
    animationDuration: `${seconds}s`,
    animationDelay: `${-roundsIn * seconds}s`,
  } as const;
}

function Flame({
  fire: { box, flame, ground, light },
  sheet,
  pace,
  offset,
}: {
  readonly fire: Fire;
  readonly sheet: Sheet;
  readonly pace: number;
  readonly offset: number;
}) {
  const seconds = (3 + (offset % 3) * 0.4) * pace;
  return (
    <>
      <View style={place(box)}>
        <PictureCrop {...sheet} crop={ground} />
      </View>
      <SoftLight light={light} sheet={sheet} seconds={seconds} offset={offset} />
      <Animated.View
        style={[place(box), styles.flame, motion.flicker, timing(seconds, spread(offset))]}
      >
        <PictureCrop {...sheet} crop={flame} />
      </Animated.View>
    </>
  );
}

function SoftLight({
  light: { box, crop },
  sheet,
  seconds,
  offset,
}: {
  readonly light: CutOut;
  readonly sheet: Sheet;
  readonly seconds: number;
  readonly offset: number;
}) {
  return (
    <Animated.View style={[place(box), motion.shimmer, timing(seconds, spread(offset))]}>
      <PictureCrop {...sheet} crop={crop} />
    </Animated.View>
  );
}

/**
 * Two copies of the same water or vapor glide along together, half a turn apart.
 * Each fades out before it starts over while the other is at its clearest, so it
 * seems to run on and on.
 */
function Running({
  stream,
  sheet,
  seconds,
  offset,
}: {
  readonly stream: Stream;
  readonly sheet: Sheet;
  readonly seconds: number;
  readonly offset: number;
}) {
  const run = runKeyframes(stream);
  return [0, 0.5].map((turn) => (
    <Animated.View
      key={turn}
      style={[
        place(stream.box),
        motion.run,
        { animationName: run },
        timing(seconds, spread(offset) + turn),
      ]}
    >
      <PictureCrop {...sheet} crop={stream.crop} />
    </Animated.View>
  ));
}

const madeRuns = new WeakMap<Stream, ReturnType<typeof css.keyframes>>();

/** The movement of one stream, made once: each differs in how far it runs for its size. */
function runKeyframes(stream: Stream) {
  const made = madeRuns.get(stream);
  if (made) return made;
  const across = (stream.flow[0] / stream.box[2]) * 50;
  const down = (stream.flow[1] / stream.box[3]) * 50;
  const run = css.keyframes({
    '0%': { opacity: 0, transform: [{ translateX: `${-across}%` }, { translateY: `${-down}%` }] },
    '50%': { opacity: 1, transform: [{ translateX: '0%' }, { translateY: '0%' }] },
    '100%': { opacity: 0, transform: [{ translateX: `${across}%` }, { translateY: `${down}%` }] },
  });
  madeRuns.set(stream, run);
  return run;
}

/** A soft band of light gliding over something shiny, seen only inside its outline. */
function Sheen({
  shine: [left, top, width, height, roundness],
  seconds,
  offset,
}: {
  readonly shine: Shine;
  readonly seconds: number;
  readonly offset: number;
}) {
  return (
    <View style={[place([left, top, width, height]), { borderRadius: `${roundness * 50}%` }]}>
      <Animated.View style={[styles.band, motion.sweep, timing(seconds, spread(offset))]}>
        <Image
          source={sheenImage}
          style={StyleSheet.absoluteFill}
          contentFit="fill"
          accessible={false}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  flame: { transformOrigin: '50% 87%' },
  // Taller than its window, so its tilted ends never show.
  band: { position: 'absolute', left: 0, top: '-40%', width: '50%', height: '180%' },
});

const motion = css.create({
  flicker: {
    animationName: flicker,
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  shimmer: {
    animationName: shimmer,
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  run: {
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  },
  sweep: {
    animationName: sweep,
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});
