import { useReducedMotion } from '@reactive/silk-native';
import { usePathname } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import arm from '@/assets/brand/opening/arm.webp';
import cloudBank from '@/assets/brand/opening/cloud-bank.webp';
import cloudWord from '@/assets/brand/opening/cloud-word.webp';
import day from '@/assets/brand/opening/day.webp';
import flying from '@/assets/brand/opening/flying.webp';
import goldWord from '@/assets/brand/opening/gold-word.webp';
import hi from '@/assets/brand/opening/hi.webp';
import laughing from '@/assets/brand/opening/laughing.webp';
import leaping from '@/assets/brand/opening/leaping.webp';
import night from '@/assets/brand/opening/night.webp';
import puff from '@/assets/brand/opening/puff.webp';
import smiling from '@/assets/brand/opening/smiling.webp';
import spark from '@/assets/brand/opening/spark.webp';
import starFriend from '@/assets/brand/opening/star.webp';
import starWord from '@/assets/brand/opening/star-word.webp';
import striding from '@/assets/brand/opening/striding.webp';
import trail from '@/assets/brand/opening/trail.webp';
import { Image } from '@/ui/Image';
import { useHydrated } from '@/ui/useHydrated';

import { FirstPicture } from './FirstPicture';
import {
  kid,
  kidSize,
  landings,
  pose,
  star,
  starScale,
  starSize,
  times,
  word,
  type Place,
  type Pose,
} from './story';
import { pieces } from './writing';

const poses: Record<Pose, number> = { smiling, laughing, striding, leaping, flying };

/** The longest the opening waits for its pictures before it starts anyway, in milliseconds. */
const patience = 4000;
const fadeOut = 450;

type Phase = 'waiting' | 'playing' | 'leaving' | 'gone';

/**
 * What plays when Lullumi opens on its front page: a kid astronaut and a star run along
 * "Lullumi" in clouds and jet off the "i"; in the galaxy the star writes the name in gold, and
 * the two meet again as its dot. The first moment is in the page itself, so it shows while the
 * app loads. A tap ends it, and it doesn't play for people who ask for less motion.
 */
export function Opening() {
  const path = usePathname();
  // Only for the page the app opens on: coming back to the front page later doesn't replay it.
  const [phase, setPhase] = useState<Phase>(path === '/' ? 'waiting' : 'gone');
  const hydrated = useHydrated();
  const still = useReducedMotion();
  const [loaded, setLoaded] = useState(0);
  if (phase === 'waiting' && hydrated && still) setPhase('leaving');
  if (phase === 'waiting' && hydrated && loaded >= awaited) setPhase('playing');

  useEffect(() => {
    const next = (
      {
        waiting: [patience, 'playing'],
        playing: [times.end * 1000, 'leaving'],
        leaving: [fadeOut, 'gone'],
      } as const
    )[phase as Exclude<Phase, 'gone'>];
    if (!next) return;
    const timer = setTimeout(() => setPhase(next[1]), next[0]);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'gone') return null;
  const onLoad = () => setLoaded((count) => count + 1);
  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.opening, phase === 'leaving' && moves.leaving]}
      testID="opening"
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Skip the opening"
        style={StyleSheet.absoluteFill}
        onPress={() => setPhase('leaving')}
      >
        <Scene going={phase !== 'waiting' && !still} later={hydrated && !still} onLoad={onLoad} />
        <Text style={styles.skip}>Skip</Text>
      </Pressable>
    </Animated.View>
  );
}

/** Everything in the picture. `later` adds what only shows after the first moment. */
function Scene({
  going,
  later,
  onLoad,
}: {
  readonly going: boolean;
  readonly later: boolean;
  readonly onLoad: () => void;
}) {
  const when = (move: object) => going && move;
  const kidIn = later ? (Object.keys(poses) as Pose[]) : (['smiling'] as const);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" aria-hidden>
      {later && (
        <>
          {/* The first moment's pictures load with the page, before the app can hear about it,
              so they are asked for once more, out of sight, to know when they're in. */}
          <View style={styles.asking}>
            {firstPictures.map((source, n) => (
              <Picture key={n} source={source} onLoad={onLoad} />
            ))}
          </View>
          {/* Kept dark until the start, so it can't show before the day has loaded. */}
          <View style={[StyleSheet.absoluteFill, !going && styles.hidden]}>
            <Picture source={night} contentFit="cover" onLoad={onLoad} />
          </View>
        </>
      )}
      <Animated.View style={[StyleSheet.absoluteFill, when(moves.dayFades)]}>
        <FirstPicture source={day} fit="cover" />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, when(moves.cloudsSink)]}>
        <View style={styles.bank}>
          <FirstPicture source={cloudBank} fit="cover" />
        </View>
        <Stage>
          <FirstPicture source={cloudWord} />
          {later &&
            landings.slice(1).map(({ x, y, at }) => (
              <Spot key={at} x={x} y={y + 6} width={150} height={110}>
                <Animated.View
                  style={[styles.hidden, when([moves.puffs, { animationDelay: `${at}s` }])]}
                >
                  <Picture source={puff} />
                </Animated.View>
              </Spot>
            ))}
        </Stage>
      </Animated.View>
      {later && (
        <Stage>
          {pieces.map(([source, left, top, width, height], n) => (
            <Animated.View
              key={n}
              style={[
                styles.hidden,
                box(left, top, width, height),
                when([moves.written, { animationDelay: `${pieceAt(n)}s` }]),
              ]}
            >
              <Picture source={source} onLoad={onLoad} />
            </Animated.View>
          ))}
          <Animated.View style={[StyleSheet.absoluteFill, styles.hidden, when(moves.whole)]}>
            <Picture source={goldWord} onLoad={onLoad} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, styles.hidden, when(moves.shimmers)]}>
            <Picture source={starWord} onLoad={onLoad} />
          </Animated.View>
          <Spot x={1425} y={50} width={270} height={193}>
            <Animated.View style={[styles.hidden, when(moves.saysHi)]}>
              <Picture source={hi} onLoad={onLoad} />
            </Animated.View>
          </Spot>
        </Stage>
      )}
      {later &&
        tail.map((size, n) => (
          <Actor
            key={size}
            moves={starMoves}
            going={going}
            wait={(n + 1) * 0.035}
            size={[size, size]}
          >
            <Animated.View style={[styles.hidden, when(moves.tail)]}>
              <Picture source={spark} />
            </Animated.View>
          </Actor>
        ))}
      <Actor moves={starMoves} going={going} size={[starSize, starSize]}>
        {later && <Trail going={going} show={moves.starJets} />}
        <Animated.View style={[StyleSheet.absoluteFill, when(moves.starSize)]}>
          <FirstPicture source={starFriend} />
        </Animated.View>
      </Actor>
      <Actor moves={kidMoves} going={going} size={[kidSize.width, kidSize.height]}>
        {later && <Trail going={going} show={moves.kidJets} />}
        <Animated.View style={[styles.arm, when(moves.waves)]}>
          <Animated.View style={[StyleSheet.absoluteFill, when(moves.armShows)]}>
            <FirstPicture source={arm} />
          </Animated.View>
        </Animated.View>
        {kidIn.map((name) => (
          <Animated.View
            key={name}
            style={[
              StyleSheet.absoluteFill,
              name !== 'smiling' && styles.hidden,
              when(poseMoves[name]),
            ]}
          >
            {name === 'smiling' ? (
              <FirstPicture source={smiling} />
            ) : (
              <Picture source={poses[name]} onLoad={onLoad} />
            )}
          </Animated.View>
        ))}
      </Actor>
    </View>
  );
}

const firstPictures = [day, cloudBank, cloudWord, smiling, arm, starFriend];

/** How many pictures report in: the first ones, the night, the words, "Hi!" and four poses. */
const awaited = firstPictures.length + 1 + pieces.length + 3 + 4;

/** The sizes of the sparks that follow the star. */
const tail = [120, 96, 76, 58, 42];

/** Fills its parent with a picture. */
function Picture({
  source,
  contentFit = 'fill',
  onLoad,
}: {
  readonly source: number;
  readonly contentFit?: 'fill' | 'cover';
  readonly onLoad?: () => void;
}) {
  return (
    <Image
      source={source}
      style={StyleSheet.absoluteFill}
      contentFit={contentFit}
      onLoad={onLoad}
      onError={onLoad}
    />
  );
}

/** The middle of the screen in the shape of the word, where everything has its place. */
function Stage({ children }: { readonly children: ReactNode }) {
  return (
    <View style={styles.screen}>
      <View style={styles.stage}>{children}</View>
    </View>
  );
}

const percent = (part: number): `${number}%` => `${Math.round(part * 1e5) / 1e3}%`;

/** A box in the word's own units. */
const box = (left: number, top: number, width: number, height: number) =>
  ({
    position: 'absolute',
    left: percent(left / word.width),
    top: percent(top / word.height),
    width: percent(width / word.width),
    height: percent(height / word.height),
  }) as const;

/** A box around its middle. */
function Spot({
  x,
  y,
  width,
  height,
  children,
}: {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly children: ReactNode;
}) {
  return <View style={box(x - width / 2, y - height / 2, width, height)}>{children}</View>;
}

/** Stardust streaming down from someone who flies up. */
function Trail({ going, show }: { readonly going: boolean; readonly show: object }) {
  return (
    <Animated.View style={[styles.trail, styles.hidden, going && show]}>
      <Picture source={trail} />
    </Animated.View>
  );
}

/** Someone who moves around: across the screen, across the word, then turning on the spot. */
function Actor({
  moves: { start, sky, place, turn },
  going,
  wait = 0,
  size: [width, height],
  children,
}: {
  readonly moves: ReturnType<typeof movesOf>;
  readonly going: boolean;
  /** Seconds behind. */
  readonly wait?: number;
  readonly size: readonly [number, number];
  readonly children: ReactNode;
}) {
  const late = { animationDelay: `${wait}s` } as const;
  return (
    <Animated.View style={[StyleSheet.absoluteFill, going && [sky, late]]}>
      <Stage>
        <Animated.View style={[StyleSheet.absoluteFill, start, going && [place, late]]}>
          <Spot x={0} y={0} width={width} height={height}>
            <Animated.View style={[StyleSheet.absoluteFill, going && [turn, late]]}>
              {children}
            </Animated.View>
          </Spot>
        </Animated.View>
      </Stage>
    </Animated.View>
  );
}

// --- The moves, worked out once from the story -------------------------------------------------

type Look = Pick<ViewStyle, 'opacity' | 'transform'>;

/** Plays `look` from the first second to the last. */
function throughout(look: (t: number) => Look, aSecond = 30) {
  const frames = Math.round(times.end * aSecond);
  const keyframes: Record<`${number}%`, Look> = {};
  for (let i = 0; i <= frames; i++) {
    keyframes[percent(i / frames)] = look((i / frames) * times.end);
  }
  return {
    animationName: css.keyframes(keyframes),
    animationDuration: `${times.end}s`,
    animationTimingFunction: 'linear',
    animationFillMode: 'both',
  } as const;
}

/** Shows at once, or not at all, as `shows` says. */
function onlyWhile(shows: (t: number) => boolean) {
  return { ...throughout((t) => ({ opacity: shows(t) ? 1 : 0 }), 60) };
}

function movesOf(who: (t: number) => Place) {
  const place = (t: number): Look => {
    const { x, y } = who(t);
    return {
      transform: [
        { translateX: percent(x / word.width) },
        { translateY: percent(y / word.height) },
      ],
    };
  };
  return {
    start: place(0),
    sky: throughout((t) => ({ transform: [{ translateY: percent(who(t).sky ?? 0) }] })),
    place: throughout(place, 60),
    turn: throughout((t) => {
      const { turn = 0, wide = 1, tall = 1 } = who(t);
      return {
        transform: [{ rotate: `${turn.toFixed(1)}deg` }, { scaleX: wide }, { scaleY: tall }],
      };
    }, 60),
  };
}

const kidMoves = movesOf(kid);
const starMoves = movesOf(star);

const poseMoves = Object.fromEntries(
  (Object.keys(poses) as Pose[]).map((name) => [name, onlyWhile((t) => pose(t) === name)]),
) as Record<Pose, ReturnType<typeof onlyWhile>>;

/** When a piece of the gold word is written: as the star passes. */
const pieceAt = (n: number) => times.writes + (n / pieces.length) * (times.written - times.writes);

const once = (name: Record<`${number}%`, Look>, seconds: number, from = 0) =>
  ({
    animationName: css.keyframes(name),
    animationDuration: `${seconds}s`,
    animationDelay: `${from}s`,
    animationTimingFunction: 'ease-in-out',
    animationFillMode: 'both',
  }) as const;

const raised = -108;
const armAt = (degrees: number): Look => ({
  transform: [{ rotate: `${degrees.toFixed(1)}deg` }, { scale: 1.25 }],
});

const moves = {
  leaving: once({ '0%': { opacity: 1 }, '100%': { opacity: 0 } }, fadeOut / 1000),
  dayFades: once({ '0%': { opacity: 1 }, '100%': { opacity: 0 } }, 0.9, times.night),
  cloudsSink: once(
    {
      '0%': { opacity: 1, transform: [{ translateY: '0%' }] },
      '70%': { opacity: 1, transform: [{ translateY: '55%' }] },
      '100%': { opacity: 0, transform: [{ translateY: '100%' }] },
    },
    0.95,
    times.night - 0.05,
  ),
  puffs: once(
    {
      '0%': { opacity: 0, transform: [{ scale: 0.3 }] },
      '20%': { opacity: 0.95, transform: [{ scale: 0.7 }] },
      '100%': { opacity: 0, transform: [{ scale: 1.25 }] },
    },
    0.55,
  ),
  written: once({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }, 0.09),
  whole: once({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }, 0.3, times.written + 0.1),
  shimmers: throughout((t) => {
    const lit = Math.min(1, Math.max(0, (t - times.written) / 0.4));
    return { opacity: lit * (0.62 + 0.38 * Math.sin((t - times.written) * 5)) };
  }, 12),
  saysHi: once(
    {
      '0%': { opacity: 0, transform: [{ scale: 0.3 }] },
      '60%': { opacity: 1, transform: [{ scale: 1.12 }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }] },
    },
    0.4,
    times.waves,
  ),
  tail: throughout((t) => ({
    opacity: t > times.starReturns && t < times.written + 0.25 ? 0.9 : 0,
  })),
  starSize: throughout((t) => ({ transform: [{ scale: starScale(t) }] })),
  starJets: onlyWhile((t) => t > times.starLeaves && t < times.starLeaves + 0.7),
  kidJets: onlyWhile(
    (t) =>
      (t > times.kidLeaves && t < times.kidLeaves + 0.8) ||
      (t > times.kidReturns && t < times.together - 0.05),
  ),
  // The arm belongs to the pictures that face us; the others have their own two.
  armShows: onlyWhile((t) => ['smiling', 'laughing'].includes(pose(t))),
  waves: throughout((t) =>
    armAt(t > times.waves ? raised + Math.sin((t - times.waves) * 15) * 20 : raised),
  ),
};

const styles = StyleSheet.create({
  opening: { backgroundColor: '#b3b0ef', overflow: 'hidden', zIndex: 10 },
  screen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: { width: '98%', maxWidth: 1240, aspectRatio: word.width / word.height },
  asking: { position: 'absolute', width: 1, height: 1, opacity: 0 },
  bank: { position: 'absolute', left: 0, right: 0, bottom: -10, height: '30%' },
  hidden: { opacity: 0, width: '100%', height: '100%' },
  // Its middle is the shoulder.
  arm: {
    position: 'absolute',
    left: percent((236 - 100) / 360),
    top: percent((238 - 100) / 460),
    width: percent(200 / 360),
    height: percent(200 / 460),
    transform: armAt(raised).transform,
  },
  trail: { position: 'absolute', left: '15%', width: '70%', top: '62%', height: '260%' },
  skip: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(30, 20, 80, 0.35)',
    color: '#ffffff',
    fontFamily: 'Nunito',
    fontWeight: '700',
    fontSize: 16,
  },
});
