import { useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import arch from '@/assets/dashboard/map/arch.webp';
import check from '@/assets/dashboard/map/check.svg';
import glass from '@/assets/dashboard/map/glass.webp';
import heart from '@/assets/dashboard/map/heart.webp';
import hills from '@/assets/dashboard/map/hills.webp';
import mountains from '@/assets/dashboard/map/mountains.webp';
import plain from '@/assets/dashboard/map/plain.webp';
import play from '@/assets/dashboard/map/play.svg';
import ringFar from '@/assets/dashboard/map/ring-far.svg';
import ringNear from '@/assets/dashboard/map/ring-near.svg';
import starry from '@/assets/dashboard/map/star.webp';
import telescope from '@/assets/dashboard/map/telescope.webp';
import { galaxyStars, getStoriesRead, journey, type GalaxyStar } from '@/crew/storyGalaxy';
import { brand, playful, reward } from '@/theme/palette';
import { Image } from '@/ui/Image';

import { afloat } from './afloat';
import { Flyers, wakeOf } from './Flyers';
import {
  alongPath,
  flightTo,
  layOut,
  mapSize,
  planetSizes,
  type MapLayout,
  type PlanetState,
  type Spot,
} from './orbit';
import { pathPicture } from './trail';

/** The companion stories in order, the painted ones first: the rest can't open yet. */
export const planets: readonly GalaxyStar[] = [
  ...galaxyStars.filter((star) => star.ready),
  ...galaxyStars.filter((star) => !star.ready),
];

/** How many after the next one glow with a star: coming up soon. */
const soon = 4;
const zoomSeconds = 0.9;
const sleepers = [plain, telescope, hills, arch, mountains] as const;

function stateOf(star: GalaxyStar, read: readonly string[], next: GalaxyStar | undefined) {
  if (read.includes(star.story)) return 'read';
  if (!next || !star.ready) return 'asleep';
  const ahead = planets.indexOf(star) - planets.indexOf(next);
  if (ahead === 0) return 'next';
  return ahead <= soon ? 'soon' : 'asleep';
}

/**
 * The companion stories as glass planets on a swirl, after the picture Vanessa
 * picked (12-28): gold with a check once read, then the big one to play next,
 * then the sleeping ones with locks. The child flies to the next.
 */
export function StoryMap() {
  const { read } = useSuspense(getStoriesRead);
  const { next } = journey(read);
  const router = useRouter();
  const still = useReducedMotion();
  const [room, setRoom] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState<Spot>();
  const [hint, setHint] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const first = next ? Math.floor(planets.indexOf(next) / mapSize) * mapSize : 0;
  const stars = planets.slice(first, first + mapSize);
  const states: readonly PlanetState[] = stars.map((star) => stateOf(star, read, next));
  const nextAt = states.indexOf('next');
  const { width, height } = room;
  const layout = useMemo(() => layOut(width, height), [width, height]);
  const sizes = planetSizes(layout, states);
  const flyer = Math.max(78, layout.unit * 176);
  const flight =
    nextAt >= 0 && width > 0 ? flightTo(layout, sizes, nextAt, flyer, room) : undefined;
  const path =
    width > 0
      ? pathPicture(layout, nextAt >= 0 ? nextAt : undefined, room, flight && wakeOf(flight, flyer))
      : undefined;

  function open(i: number) {
    clearTimeout(timer.current);
    if (states[i] !== 'read' && states[i] !== 'next') {
      setHint(true);
      timer.current = setTimeout(() => setHint(false), 3500);
      return;
    }
    const go = () => router.push({ pathname: '/read', params: { book: stars[i]!.story } });
    if (still) return go();
    setZoom(layout.spots[i]);
    timer.current = setTimeout(go, zoomSeconds * 1000);
  }

  return (
    <View
      testID="lumiverse"
      style={styles.window}
      onLayout={(e) =>
        setRoom({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })
      }
    >
      {width > 0 && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            motion.zoomable,
            zoom && {
              transformOrigin: `${zoom.x}px ${zoom.y}px`,
              transform: [{ scale: 3.4 }],
            },
          ]}
        >
          <Heart layout={layout} />
          <Image source={{ uri: path }} accessible={false} style={StyleSheet.absoluteFill} />
          {!still && nextAt > 0 && <Sparks layout={layout} upTo={nextAt} />}
          {stars.map((star, i) => (
            <Planet
              key={star.story}
              star={star}
              state={states[i]!}
              index={i}
              radius={sizes[i]!}
              spot={layout.spots[i]!}
              onPress={() => open(i)}
            />
          ))}
          {flight && <Flyers flight={flight} size={flyer} />}
        </Animated.View>
      )}
      {hint && (
        <View style={styles.hint} pointerEvents="none" accessibilityLiveRegion="polite">
          <Text style={styles.hintWords}>
            {next ? 'Read the big glowing planet first!' : 'New stories are on their way!'}
          </Text>
        </View>
      )}
    </View>
  );
}

/** The bright middle of the galaxy, always turning. */
function Heart({ layout }: { readonly layout: MapLayout }) {
  const still = useReducedMotion();
  const size = 640 * layout.unit;
  return (
    <View
      pointerEvents="none"
      testID="swirling-galaxy"
      style={{
        position: 'absolute',
        width: size,
        height: size,
        left: layout.heart.x - size / 2,
        top: layout.heart.y - size / 2,
        // The sky lies on its side when tall, so its tilt is mirrored too.
        transform: layout.tall
          ? [{ rotate: '103deg' }, { scaleY: -0.5 }]
          : [{ rotate: '-13deg' }, { scaleY: 0.5 }],
      }}
    >
      <Animated.View style={[StyleSheet.absoluteFill, !still && motion.turning]}>
        <Image source={heart} accessible={false} style={StyleSheet.absoluteFill} />
      </Animated.View>
    </View>
  );
}

const sparkCount = 7;
const sparkSeconds = 26;

/** Little lights that run along the gold, from the first story to the next one. */
function Sparks({ layout, upTo }: { readonly layout: MapLayout; readonly upTo: number }) {
  const runs = useMemo(() => {
    const way = layout.path.slice(alongPath(0), alongPath(upTo) + 1);
    const animationName = css.keyframes(
      Object.fromEntries(
        way.map(({ x, y }, i) => {
          const share = i / (way.length - 1);
          return [
            `${(share * 100).toFixed(3)}%`,
            {
              opacity: Math.min(1, share * 8, (1 - share) * 8),
              transform: [{ translateX: x }, { translateY: y }],
            },
          ];
        }),
      ),
    );
    return Array.from(
      { length: sparkCount },
      (_, i) =>
        css.create({
          spark: {
            animationName,
            animationDuration: `${sparkSeconds}s`,
            animationDelay: `${(-sparkSeconds * i) / sparkCount}s`,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'linear',
          },
        }).spark,
    );
  }, [layout, upTo]);
  return runs.map((spark, i) => (
    <Animated.View key={i} pointerEvents="none" style={[styles.spark, spark]} />
  ));
}

/** One story in its glass planet. */
function Planet({
  star,
  state,
  index,
  radius,
  spot,
  onPress,
}: {
  readonly star: GalaxyStar;
  readonly state: PlanetState;
  readonly index: number;
  readonly radius: number;
  readonly spot: Spot;
  readonly onPress: () => void;
}) {
  const still = useReducedMotion();
  const size = radius * 2;
  const awake = state === 'read' || state === 'next';
  const badge = Math.max(24, size * (state === 'next' ? 0.32 : 0.33));
  const label = {
    read: `${star.title}, read`,
    next: `${star.title}, read this one next`,
    soon: `${star.title}, coming up soon`,
    asleep: `${star.title}, locked`,
  }[state];
  return (
    <Animated.View
      style={[
        styles.spot,
        { width: size, height: size, left: spot.x - radius, top: spot.y - radius },
        !still && acrossDrift[index % acrossDrift.length],
      ]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, !still && upDrift[index % upDrift.length]]}>
        <Pressable
          accessibilityRole={awake ? 'link' : 'button'}
          accessibilityLabel={label}
          onPress={onPress}
          style={StyleSheet.absoluteFill}
        >
          {awake ? (
            <>
              {state === 'next' && (
                <>
                  <Animated.View
                    style={[
                      StyleSheet.absoluteFill,
                      styles.halo,
                      { boxShadow: `0 0 ${size * 0.42}px ${size * 0.1}px #ffb95c` },
                      !still && motion.breathing,
                    ]}
                  />
                  <Ring source={ringFar} size={size} />
                </>
              )}
              <View
                style={[
                  styles.planet,
                  { boxShadow: `0 0 ${size * 0.2}px ${size * 0.035}px rgba(255, 184, 84, 0.75)` },
                ]}
              >
                <Image
                  source={star.cover}
                  contentFit="cover"
                  accessible={false}
                  style={StyleSheet.absoluteFill}
                />
                <Image source={glass} accessible={false} style={StyleSheet.absoluteFill} />
              </View>
              {state === 'next' && <Ring source={ringNear} size={size} />}
              <Image
                source={state === 'next' ? play : check}
                accessible={false}
                style={[
                  styles.spot,
                  { width: badge, height: badge },
                  state === 'next'
                    ? { left: radius - badge / 2, bottom: size * 0.1 }
                    : { right: -badge * 0.18, bottom: badge * 0.12 },
                ]}
              />
            </>
          ) : (
            <Image
              source={state === 'soon' ? starry : sleepers[index % sleepers.length]}
              contentFit="contain"
              accessible={false}
              style={StyleSheet.absoluteFill}
            />
          )}
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

/** Half of the ring round the next planet: the far half goes behind it, the near half in front. */
function Ring({ source, size }: { readonly source: number; readonly size: number }) {
  const width = size * 1.42;
  return (
    <Image
      source={source}
      accessible={false}
      style={[
        styles.spot,
        styles.ring,
        { width, height: width * 0.46, left: (size - width) / 2, top: size * 0.3 },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  window: { flex: 1, minHeight: 380 },
  spot: { position: 'absolute' },
  planet: { flex: 1, borderRadius: 999, overflow: 'hidden' },
  halo: { borderRadius: 999 },
  ring: { transform: [{ rotate: '-15deg' }] },
  spark: {
    position: 'absolute',
    left: -3,
    top: -3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fffbe9',
    boxShadow: `0 0 10px 4px ${reward.star}`,
  },
  hint: {
    position: 'absolute',
    bottom: 6,
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: reward.star,
    backgroundImage: brand.nightGlass,
  },
  hintWords: { fontFamily: playful, fontSize: 18, lineHeight: 24, color: brand.moonlight },
});

const motion = css.create({
  zoomable: {
    transitionProperty: 'transform',
    transitionDuration: `${zoomSeconds}s`,
    transitionTimingFunction: cubicBezier(0.6, 0, 0.8, 0.4),
  },
  turning: {
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '-360deg' }] },
    }),
    animationDuration: '80s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  },
  breathing: {
    ...afloat,
    animationName: css.keyframes({ '0%': { opacity: 0.45 }, '100%': { opacity: 1 } }),
    animationDuration: '3.6s',
  },
});

const upName = css.keyframes({
  '0%': { transform: [{ translateY: 6 }] },
  '100%': { transform: [{ translateY: -6 }] },
});
const acrossName = css.keyframes({
  '0%': { transform: [{ translateX: -4 }] },
  '100%': { transform: [{ translateX: 4 }] },
});
/**
 * Up and down, and side to side, each at its own slow pace, so together a planet
 * wanders in a soft loop. Each starts partway, so neighbors roll like a wave.
 */
const upDrift = [0, 1, 2, 3, 4, 5, 6].map(
  (i) =>
    css.create({
      up: {
        ...afloat,
        animationName: upName,
        animationDuration: `${5.4 + (i % 3) * 0.5}s`,
        animationDelay: `${-1.5 * i}s`,
      },
    }).up,
);
const acrossDrift = [0, 1, 2, 3, 4].map(
  (i) =>
    css.create({
      across: {
        ...afloat,
        animationName: acrossName,
        animationDuration: `${7.6 + (i % 2) * 0.9}s`,
        animationDelay: `${-2.3 * i}s`,
      },
    }).across,
);
