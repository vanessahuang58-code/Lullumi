import { useReducedMotion } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css, steps } from 'react-native-reanimated';

import day from '@/assets/brand/sky/day.webp';
import dayTall from '@/assets/brand/sky/day-tall.webp';
import night from '@/assets/brand/sky/night.webp';
import sunrise from '@/assets/brand/sky/sunrise.webp';
import { brand } from '@/theme/palette';

import { Twinkle } from './Twinkle';
import { useHydrated } from './useHydrated';
import { useWorldMood } from './worldMood';

/** Seconds the galaxy and the day stay, half before and half after the change turns back. */
const holdSeconds = 60;

/** Seconds one sky takes to turn into the next, so galaxy to sunrise to day takes a minute. */
const fadeSeconds = 30;

/** How often a second the colors move: each step is under half a percent, too small to see. */
const stepsASecond = 8;

/** Seconds from the middle of one hold to the middle of the other. */
const dawnSeconds = holdSeconds + 2 * fadeSeconds;

const at = (seconds: number) => `${(seconds / dawnSeconds) * 100}%` as const;

/** A painting that fades in over the ones below it, starting at `start`, and stays. */
const comesUp = (start: number) =>
  css.keyframes({
    '0%': { opacity: 0 },
    [at(start)]: { opacity: 0 },
    [at(start + fadeSeconds)]: { opacity: 1 },
    '100%': { opacity: 1 },
  });

/** The few stars that twinkle in the galaxy, as percentages of the screen. */
const twinkles = [
  { left: 6, top: 14, size: 26 },
  { left: 13, top: 62, size: 12 },
  { left: 21, top: 33, size: 11 },
  { left: 35, top: 8, size: 13 },
  { left: 48, top: 90, size: 22 },
  { left: 66, top: 5, size: 11 },
  { left: 79, top: 78, size: 13 },
  { left: 88, top: 22, size: 28 },
  { left: 94, top: 55, size: 12 },
] as const;

/**
 * The painted world behind the pages. The galaxy slowly turns to sunrise, then
 * to a fairy tale above the clouds, and back again, for good. Picking a vibe
 * (`useWorldMood`) brings its world up within seconds, and the slow change goes
 * on from there. It lives behind every screen, so moving between pages never
 * restarts it. Only the colors change, so it runs with reduced motion too; the
 * twinkling stars hold still.
 */
export function Sky() {
  const [mood] = useWorldMood();
  // The newest drift fades in over the one before it, so a pick never jumps,
  // and lets go of what it covers once it's in.
  const [drifts, setDrifts] = useState([{ id: 0, mood }]);
  const last = drifts[drifts.length - 1];
  if (last.mood !== mood) setDrifts([last, { id: last.id + 1, mood }]);
  return (
    <View
      style={[StyleSheet.absoluteFill, styles.sky]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      testID="sky"
    >
      {drifts.map(({ id, mood: from }) => (
        <Animated.View
          key={id}
          style={[StyleSheet.absoluteFill, id > 0 && pick.arrives]}
          onCSSAnimationEnd={() => setDrifts((all) => all.filter((drift) => drift.id >= id))}
          testID={from ? `sky-from-${from}` : 'sky-from-start'}
        >
          <Drift fromDay={from === 'daytime'} />
        </Animated.View>
      ))}
    </View>
  );
}

/** The slow change from galaxy to day and back, starting at either end. */
function Drift({ fromDay }: { readonly fromDay: boolean }) {
  // The later paintings wait for the page to run, so they never slow its first look.
  const hydrated = useHydrated();
  const still = useReducedMotion();
  const start = fromDay && dawn.fromDay;
  return (
    <>
      <NightPainting still={still} />
      {hydrated ? (
        <>
          <Animated.View style={[StyleSheet.absoluteFill, dawn.layer, dawn.sunrise, start]}>
            <Painting source={sunrise} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, dawn.layer, dawn.day, start]}>
            <DayPainting />
          </Animated.View>
        </>
      ) : null}
    </>
  );
}

/** The galaxy, with a few stars that twinkle unless `still`. */
function NightPainting({ still }: { readonly still: boolean }) {
  return (
    <>
      <Painting source={night} />
      {twinkles.map(({ left, top, size }, i) => (
        <Twinkle
          key={i}
          light={size > 20 ? 'star' : 'spark'}
          size={size}
          seconds={4 + (i % 4) * 0.6}
          wait={(i * 3.1) % 8}
          still={still}
          style={{ left: `${left}%`, top: `${top}%` }}
        />
      ))}
    </>
  );
}

/** The fairy tale above the clouds, in the version that fits the screen. */
function DayPainting() {
  const { width, height } = useWindowDimensions();
  return <Painting source={height > width ? dayTall : day} />;
}

function Painting({ source }: { readonly source: number }) {
  return (
    <Image
      source={source}
      style={StyleSheet.absoluteFill}
      contentFit="cover"
      accessible={false}
      alt=""
    />
  );
}

const styles = StyleSheet.create({
  sky: { backgroundColor: brand.night, overflow: 'hidden' },
});

const pick = css.create({
  arrives: {
    animationName: css.keyframes({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }),
    animationDuration: '2.5s',
    animationTimingFunction: 'ease-in-out',
  },
});

const dawn = css.create({
  layer: {
    opacity: 0,
    animationDuration: `${dawnSeconds}s`,
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    // In tiny steps, so the screen redraws 8 times a second instead of 60.
    animationTimingFunction: steps(fadeSeconds * stepsASecond),
  },
  // As if the way from galaxy to day had just ended.
  fromDay: { animationDelay: `-${dawnSeconds}s` },
  sunrise: { animationName: comesUp(holdSeconds / 2) },
  day: { animationName: comesUp(holdSeconds / 2 + fadeSeconds) },
});
