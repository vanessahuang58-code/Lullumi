import { Image } from 'expo-image';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import glowImage from '@/assets/moving-light/glow.webp';
import sheenImage from '@/assets/moving-light/sheen.webp';

import {
  pageSize,
  type Cut,
  type Fire,
  type Glow,
  type MovingDetails,
  type Shine,
  type Water,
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
 * The parts of a painting that move by themselves: fire flickers, water runs
 * and shiny things catch the light. Fills the painting it lies on. `pace`
 * stretches every movement's time, so Night mode is slower.
 */
export function MovingDetailsLayer({
  details,
  pace,
}: {
  readonly details: MovingDetails;
  readonly pace: number;
}) {
  const { sheet, sheetSize, water = [], glow = [], fire = [], shine = [] } = details;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {sheet === undefined || sheetSize === undefined
        ? null
        : water.map((part, index) => (
            <RunningWater
              key={index}
              water={part}
              sheet={{ picture: sheet, size: sheetSize }}
              seconds={4.5 * pace}
            />
          ))}
      {glow.map((light, index) => (
        <SoftLight key={index} light={light} seconds={6 * pace} offset={index} />
      ))}
      {sheet === undefined || sheetSize === undefined
        ? null
        : fire.map((part, index) => (
            <Flame
              key={index}
              fire={part}
              sheet={{ picture: sheet, size: sheetSize }}
              pace={pace}
              offset={index}
            />
          ))}
      {shine.map((part, index) => (
        <Sheen key={index} shine={part} seconds={7 * pace} offset={index} />
      ))}
    </View>
  );
}

/** The picture a page's cut-outs sit on. */
interface Sheet {
  readonly picture: number;
  readonly size: readonly [width: number, height: number];
}

/** A box on the page, as shares of the painting, so it keeps its place at any size. */
function place(left: number, top: number, width: number, height: number): ViewStyle {
  return {
    position: 'absolute',
    left: `${(left / pageSize) * 100}%`,
    top: `${(top / pageSize) * 100}%`,
    width: `${(width / pageSize) * 100}%`,
    height: `${(height / pageSize) * 100}%`,
  };
}

/** Starts each of several alike movements part-way through, so they never move as one. */
function startPartWay(seconds: number, offset: number) {
  return `${-(((offset * 0.618) % 1) * seconds).toFixed(2)}s` as const;
}

/** One cut-out's part of the sheet, filling its box. */
function CutOut({ cut, sheet }: { readonly cut: Cut; readonly sheet: Sheet }) {
  const [, , width, height, left, top] = cut;
  return (
    <Image
      source={sheet.picture}
      style={{
        position: 'absolute',
        left: `${(-left / width) * 100}%`,
        top: `${(-top / height) * 100}%`,
        width: `${(sheet.size[0] / width) * 100}%`,
        height: `${(sheet.size[1] / height) * 100}%`,
      }}
      contentFit="fill"
      accessible={false}
    />
  );
}

function Flame({
  fire,
  sheet,
  pace,
  offset,
}: {
  readonly fire: Fire;
  readonly sheet: Sheet;
  readonly pace: number;
  readonly offset: number;
}) {
  const [left, top, width, height] = fire.flame;
  const seconds = (3 + (offset % 3) * 0.4) * pace;
  return (
    <>
      <View style={[place(left, top, width, height), styles.window]}>
        <CutOut cut={fire.ground} sheet={sheet} />
      </View>
      <SoftLight light={fire.glow} seconds={seconds} offset={offset} />
      <Animated.View
        style={[
          place(left, top, width, height),
          styles.window,
          styles.flame,
          motion.flicker,
          {
            animationDuration: `${seconds}s`,
            animationDelay: startPartWay(seconds, offset),
          },
        ]}
      >
        <CutOut cut={fire.flame} sheet={sheet} />
      </Animated.View>
    </>
  );
}

function SoftLight({
  light: [x, y, radius, color],
  seconds,
  offset,
}: {
  readonly light: Glow;
  readonly seconds: number;
  readonly offset: number;
}) {
  return (
    <Animated.View
      style={[
        place(x - radius, y - radius, radius * 2, radius * 2),
        motion.shimmer,
        { animationDuration: `${seconds}s`, animationDelay: startPartWay(seconds, offset) },
      ]}
    >
      <Image
        source={glowImage}
        tintColor={color}
        style={StyleSheet.absoluteFill}
        contentFit="fill"
        accessible={false}
      />
    </Animated.View>
  );
}

/**
 * Two copies of the same water glide along together, half a turn apart. Each
 * fades out before it starts over while the other is at its clearest, so the
 * water seems to run on and on.
 */
function RunningWater({
  water,
  sheet,
  seconds,
}: {
  readonly water: Water;
  readonly sheet: Sheet;
  readonly seconds: number;
}) {
  const [left, top, width, height] = water.cut;
  const run = runKeyframes(water);
  return [0, 0.5].map((turn) => (
    <Animated.View
      key={turn}
      style={[
        place(left, top, width, height),
        styles.window,
        motion.run,
        {
          animationName: run,
          animationDuration: `${seconds}s`,
          animationDelay: `${-turn * seconds}s`,
        },
      ]}
    >
      <CutOut cut={water.cut} sheet={sheet} />
    </Animated.View>
  ));
}

const madeRuns = new WeakMap<Water, ReturnType<typeof css.keyframes>>();

/** The movement of one piece of water, made once: each differs in how far it runs for its size. */
function runKeyframes(water: Water) {
  const made = madeRuns.get(water);
  if (made) return made;
  const across = (water.flow[0] / water.cut[2]) * 50;
  const down = (water.flow[1] / water.cut[3]) * 50;
  const run = css.keyframes({
    '0%': { opacity: 0, transform: [{ translateX: `${-across}%` }, { translateY: `${-down}%` }] },
    '50%': { opacity: 1, transform: [{ translateX: '0%' }, { translateY: '0%' }] },
    '100%': { opacity: 0, transform: [{ translateX: `${across}%` }, { translateY: `${down}%` }] },
  });
  madeRuns.set(water, run);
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
    <View
      style={[
        place(left, top, width, height),
        styles.window,
        { borderRadius: `${roundness * 50}%` },
      ]}
    >
      <Animated.View
        style={[
          styles.band,
          motion.sweep,
          { animationDuration: `${seconds}s`, animationDelay: startPartWay(seconds, offset) },
        ]}
      >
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
  window: { overflow: 'hidden' },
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
