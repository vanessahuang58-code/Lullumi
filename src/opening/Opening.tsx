import { useReducedMotion } from '@reactive/silk-native';
import { usePathname } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import cloudBank from '@/assets/brand/opening/cloud-bank.webp';
import cloudWord from '@/assets/brand/opening/cloud-word.webp';
import day from '@/assets/brand/opening/day.webp';
import goldWord from '@/assets/brand/opening/gold-word.webp';
import hi from '@/assets/brand/opening/hi.webp';
import kid from '@/assets/brand/opening/kid.webp';
import kidFilm from '@/assets/brand/opening/kid-moves.webp';
import night from '@/assets/brand/opening/night.webp';
import pairFilm from '@/assets/brand/opening/pair-moves.webp';
import puff from '@/assets/brand/opening/puff.webp';
import spark from '@/assets/brand/opening/spark.webp';
import star from '@/assets/brand/opening/star.webp';
import starFilm from '@/assets/brand/opening/star-moves.webp';
import starWord from '@/assets/brand/opening/star-word.webp';
import trail from '@/assets/brand/opening/trail.webp';
import { brand, sans } from '@/theme/palette';
import { ownGlow } from '@/ui/glowMarks';
import { Image } from '@/ui/Image';
import { useHydrated } from '@/ui/useHydrated';

import { FirstPicture } from './FirstPicture';
import { columns } from './clips';
import {
  fadeOut,
  films,
  kidMoves,
  moves,
  pairMoves,
  percent,
  pieceAt,
  starMoves,
  unseen,
  type movesOf,
} from './moves';
import { kidSize, landings, pairSize, starSize, times, word } from './story';
import { playedToday, rememberPlayed } from './today';
import { pieces } from './writing';

/** The longest the opening waits for its pictures, in milliseconds. Without them all it doesn't
    play that time, since someone would be missing from it. */
const patience = 4000;

type Phase = 'waiting' | 'playing' | 'leaving' | 'gone';

/** How long each phase lasts at most, in milliseconds, and what follows it. */
const after: Record<Exclude<Phase, 'gone'>, readonly [ms: number, next: Phase]> = {
  waiting: [patience, 'leaving'],
  playing: [times.end * 1000, 'leaving'],
  leaving: [fadeOut, 'gone'],
};

/**
 * What plays when Lullumi opens on its front page: a kid astronaut and a star run along
 * "Lullumi" in clouds and jet off the "i"; in the galaxy the star writes the name in gold, and
 * the two meet again as its dot. The first moment is in the page itself, so it shows while the
 * app loads. It plays once a day. A tap ends it, and it doesn't play for people who ask for less
 * motion.
 */
export function Opening() {
  const path = usePathname();
  // Only for the page the app opens on: coming back to the front page later doesn't replay it.
  const [phase, setPhase] = useState<Phase>(path === '/' ? 'waiting' : 'gone');
  const hydrated = useHydrated();
  const still = useReducedMotion();
  const [loaded, setLoaded] = useState(0);
  // Stays off when the opening leaves without having played, so the first moment fades as it is.
  const [going, setGoing] = useState(false);
  const shows = phase === 'waiting' || phase === 'playing';
  if (phase === 'waiting' && hydrated && playedToday()) setPhase('gone');
  // Someone who goes to another page meanwhile, with the Back button say, wants that page.
  else if (shows && (path !== '/' || (hydrated && still))) setPhase('leaving');
  else if (phase === 'waiting' && hydrated && loaded >= awaited) {
    setPhase('playing');
    setGoing(true);
  }

  useEffect(() => {
    if (phase === 'gone') return;
    if (phase === 'playing') rememberPlayed();
    const [ms, next] = after[phase];
    const timer = setTimeout(() => setPhase(next), ms);
    return () => clearTimeout(timer);
  }, [phase]);

  if (phase === 'gone') return null;
  const onLoad = () => setLoaded((count) => count + 1);
  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.opening, phase === 'leaving' && moves.leaving]}
      testID="opening"
      // The button is the whole film, and lighting that up stutters.
      {...ownGlow}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Skip the opening"
        style={StyleSheet.absoluteFill}
        // A tap can't be heard before the app has loaded.
        disabled={!hydrated}
        onPress={() => {
          rememberPlayed();
          setPhase('leaving');
        }}
      >
        <Scene going={going && !still} later={hydrated && !still} onLoad={onLoad} />
        {hydrated && <Text style={styles.skip}>Skip</Text>}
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
      <Animated.View style={[StyleSheet.absoluteFill, when(moves.alone)]}>
        <Actor moves={starMoves} going={going} size={[starSize, starSize]}>
          {later && <Trail going={going} show={moves.starJets} />}
          <Animated.View style={[StyleSheet.absoluteFill, when(moves.starSize)]}>
            <Figure
              still={star}
              film={films.star}
              source={starFilm}
              later={later}
              going={going}
              onLoad={onLoad}
            />
          </Animated.View>
        </Actor>
        <Actor moves={kidMoves} going={going} size={[kidSize.width, kidSize.height]}>
          {later && <Trail going={going} show={moves.kidJets} />}
          <Figure
            still={kid}
            film={films.kid}
            source={kidFilm}
            later={later}
            going={going}
            onLoad={onLoad}
          />
        </Actor>
      </Animated.View>
      {later && (
        <Animated.View
          style={[StyleSheet.absoluteFill, !going && styles.barely, when(moves.handInHand)]}
        >
          <Actor moves={pairMoves} going={going} size={[pairSize.width, pairSize.height]}>
            <Film film={films.pair} source={pairFilm} going={going} onLoad={onLoad} />
          </Actor>
        </Animated.View>
      )}
    </View>
  );
}

const firstPictures = [day, cloudBank, cloudWord, kid, star];

/** How many pictures report in: the first ones and every other one with an `onLoad`. */
const awaited =
  firstPictures.length +
  pieces.length +
  [night, goldWord, starWord, hi, kidFilm, starFilm, pairFilm].length;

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
    />
  );
}

/** A figure: `still` until the opening starts, so it's there at once, and then its film. */
function Figure({
  still,
  later,
  ...film
}: { readonly still: number; readonly later: boolean } & Parameters<typeof Film>[0]) {
  return (
    <>
      <View style={[StyleSheet.absoluteFill, film.going && styles.hidden]}>
        <FirstPicture source={still} />
      </View>
      {later && <Film {...film} />}
    </>
  );
}

/** Plays a sheet of moments, one after the other. It loads and is unpacked before the start. */
function Film({
  film: { rows, start, plays },
  source,
  going,
  onLoad,
}: {
  readonly film: (typeof films)[keyof typeof films];
  readonly source: number;
  readonly going: boolean;
  readonly onLoad: () => void;
}) {
  const size = { width: percent(columns), height: percent(rows) };
  return (
    <View style={[StyleSheet.absoluteFill, styles.window, !going && styles.barely]}>
      <Animated.View style={[size, start, going && plays]}>
        <FirstPicture source={source} onLoad={onLoad} />
      </Animated.View>
    </View>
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

const styles = StyleSheet.create({
  // The middle of the day picture, for the moment before it's there.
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
  stage: { width: '98%', maxWidth: 620, aspectRatio: word.width / word.height },
  asking: { position: 'absolute', width: 1, height: 1, opacity: 0 },
  bank: { position: 'absolute', left: 0, right: 0, bottom: -10, height: '30%' },
  hidden: { opacity: 0, width: '100%', height: '100%' },
  // Too faint to see, yet painted, so a browser has the picture ready.
  barely: { opacity: unseen },
  window: { overflow: 'hidden' },
  trail: { position: 'absolute', left: '15%', width: '70%', top: '62%', height: '260%' },
  skip: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    overflow: 'hidden',
    // The night, thin enough to stay quiet and dark enough to read on the clouds.
    backgroundColor: `${brand.night}b3`,
    color: brand.moonlight,
    fontFamily: sans,
    fontWeight: '700',
    fontSize: 16,
  },
});
