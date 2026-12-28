import { useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import glass from '@/assets/dashboard/map/glass.webp';
import heart from '@/assets/dashboard/map/heart.webp';
import helmet from '@/assets/dashboard/map/helmet.webp';
import reaching from '@/assets/dashboard/map/reaching.webp';
import ringFar from '@/assets/dashboard/map/ring-far.svg';
import ringNear from '@/assets/dashboard/map/ring-near.svg';
import { crewPictures } from '@/crew/friends';
import type { GalaxyStar } from '@/crew/storyGalaxy';
import { getReaderSettings } from '@/reader/settings';
import { library } from '@/stories/library';
import { withName } from '@/stories/starter/reading';
import { brand, playful, reward } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';

import { afloat } from './afloat';
import { pane } from './pane';
import { Sky } from './Sky';

/** When the child's hand reaches the orb, and when the light is brightest: the book is under it. */
const touchAt = 2.9;
const brightAt = touchAt + 0.75;

/** The child's picture: its shape, and where the hand and the bubble round the head are in it. */
const child = {
  height: 832 / 907,
  hand: { x: 0.02, y: 0.29 },
  bubble: { x: 0.413, y: 0.185, size: 0.617 },
} as const;

/**
 * Opening a companion story (Vanessa, 12-28, from their picture): the child
 * floats over to its orb, a bright light flashes once at their touch, and the
 * book opens on a little intro.
 */
export function OrbTouch({
  star,
  onClose,
}: {
  readonly star: GalaxyStar;
  readonly onClose: () => void;
}) {
  const still = useReducedMotion();
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(() => setOpened(true), brightAt * 1000);
    return () => clearTimeout(timer);
  }, [still]);
  const { width, height } = useWindowDimensions();
  const tall = height > width;
  const radius = tall
    ? Math.min(width * 0.2, height * 0.14)
    : Math.min(width * 0.13, height * 0.21);
  const orb = { x: width * (tall ? 0.31 : 0.43), y: height * (tall ? 0.5 : 0.62) };
  const touch = { x: orb.x + radius * 0.8, y: orb.y - radius * 0.42 };
  const size = radius * (tall ? 2.55 : 2.7);
  const picture = crewPictures[star.friend];
  // Its own sky hides the map, so only this moment is on the page.
  const sky = <Sky at="night" />;
  if (opened || still) {
    return (
      <View style={styles.page}>
        {sky}
        <OpenBook star={star} onClose={onClose} />
        {!still && <Animated.View pointerEvents="none" style={[styles.light, motion.clearing]} />}
      </View>
    );
  }
  return (
    <Animated.View style={[styles.page, motion.appearing]}>
      {sky}
      <View style={[pane, styles.plate, { top: height * (tall ? 0.13 : 0.08) }]}>
        <Text role="heading" style={styles.title}>
          {star.title}
        </Text>
      </View>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          width: radius * 2,
          height: radius * 2,
          left: orb.x - radius,
          top: orb.y - radius,
        }}
      >
        <Animated.View style={[StyleSheet.absoluteFill, motion.orbUp]}>
          <Animated.View style={[styles.round, styles.halo, motion.waking]} />
          <Ring source={ringFar} radius={radius} />
          <View style={[styles.round, styles.orb]}>
            <View style={[StyleSheet.absoluteFill, styles.tipped]}>
              <Animated.View style={[StyleSheet.absoluteFill, motion.turning]}>
                <Image source={heart} accessible={false} style={StyleSheet.absoluteFill} />
              </Animated.View>
            </View>
            <Image source={glass} accessible={false} style={StyleSheet.absoluteFill} />
          </View>
          <Ring source={ringNear} radius={radius} />
          {picture !== undefined && (
            <Animated.View
              style={[
                {
                  position: 'absolute',
                  width: radius * 1.25,
                  height: radius * 1.25,
                  left: radius * 0.375,
                  top: -radius * 1.14,
                },
                motion.friend,
              ]}
            >
              <Image
                source={picture}
                contentFit="contain"
                contentPosition="bottom"
                accessible={false}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          )}
        </Animated.View>
      </View>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          width: size,
          height: size * child.height,
          left: touch.x - size * child.hand.x,
          top: touch.y - size * child.height * child.hand.y,
        }}
      >
        <Animated.View style={[StyleSheet.absoluteFill, motion.flyAcross]}>
          <Animated.View style={[StyleSheet.absoluteFill, motion.flyUp]}>
            <Image source={reaching} accessible={false} style={StyleSheet.absoluteFill} />
            <Image
              source={helmet}
              accessible={false}
              style={{
                position: 'absolute',
                width: size * child.bubble.size,
                height: size * child.bubble.size,
                left: size * (child.bubble.x - child.bubble.size / 2),
                top: size * (child.bubble.y - child.bubble.size / 2),
              }}
            />
          </Animated.View>
        </Animated.View>
      </View>
      {[0, 1].map((i) => (
        <Animated.View
          key={i}
          pointerEvents="none"
          style={[
            styles.ripple,
            { left: touch.x - 40, top: touch.y - 40 },
            motion.rippling,
            { animationDelay: `${touchAt - 0.1 + i * 0.22}s` },
          ]}
        />
      ))}
      <Animated.View
        pointerEvents="none"
        style={[styles.burst, { left: touch.x - 60, top: touch.y - 60 }, motion.bursting]}
      />
      <Animated.View pointerEvents="none" style={[styles.light, motion.brightening]} />
    </Animated.View>
  );
}

/** Half of the gold ring: the far half goes behind the orb, the near half in front. */
function Ring({ source, radius }: { readonly source: number; readonly radius: number }) {
  const width = radius * 2.84;
  return (
    <Image
      source={source}
      accessible={false}
      style={{
        position: 'absolute',
        width,
        height: width * 0.46,
        left: radius - width / 2,
        top: radius * 0.6,
        transform: [{ rotate: '-15deg' }],
      }}
    />
  );
}

/** The book, its cover swinging open on what the story is about. */
function OpenBook({ star, onClose }: { readonly star: GalaxyStar; readonly onClose: () => void }) {
  const still = useReducedMotion();
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const { name } = useSuspense(getReaderSettings);
  const about = library.find((entry) => entry.id === star.story)?.blurb ?? '';
  const intro = withName(about, name.split(/\s/)[0] || 'you');
  const tall = height > width;
  const page = tall
    ? { width: Math.min(width - 48, 420), height: Math.min(height * 0.66, 560) }
    : { width: Math.min(width * 0.36, height * 0.62), height: Math.min(height * 0.72, 640) };
  return (
    <View style={styles.reading}>
      <Animated.View
        style={[
          { width: page.width, height: page.height },
          !tall && { left: page.width / 2 },
          !still && !tall && motion.settling,
        ]}
      >
        <View style={[styles.paper, StyleSheet.absoluteFill]}>
          <Text role="heading" style={styles.bookTitle}>
            {star.title}
          </Text>
          <Text style={styles.intro}>{intro}</Text>
          <View style={styles.speaker}>
            <ReadToMe size="small" text={`${star.title}. ${intro}`} label="Read it to me" />
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push({ pathname: '/read', params: { book: star.story } })}
            style={styles.start}
          >
            <Text style={styles.startWords}>Start the story</Text>
          </Pressable>
        </View>
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            styles.cover,
            still ? (tall ? styles.gone : styles.turned) : tall ? motion.lifting : motion.opening,
          ]}
        >
          <Face picture={star.cover} title={star.title} />
          {!tall && (
            <View style={[StyleSheet.absoluteFill, styles.back]}>
              <Face picture={star.cover} />
            </View>
          )}
        </Animated.View>
      </Animated.View>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.close}>
        <Text style={styles.closeWords}>‹ Back to the planets</Text>
      </Pressable>
    </View>
  );
}

function Face({
  picture,
  title,
}: {
  readonly picture: GalaxyStar['cover'];
  readonly title?: string;
}) {
  return (
    <View style={[styles.face, title === undefined && styles.inside]}>
      <Image
        source={picture}
        contentFit="cover"
        accessible={false}
        style={StyleSheet.absoluteFill}
      />
      {title !== undefined && (
        <View style={styles.coverPlate}>
          <Text style={styles.coverTitle}>{title}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    ...StyleSheet.absoluteFill,
    zIndex: 5,
    overflow: 'hidden',
    backgroundColor: brand.night,
  },
  plate: {
    position: 'absolute',
    alignSelf: 'center',
    maxWidth: '86%',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  title: {
    fontFamily: playful,
    fontWeight: 600,
    fontSize: 25,
    lineHeight: 32,
    textAlign: 'center',
    color: brand.moonlight,
  },
  round: { ...StyleSheet.absoluteFill, borderRadius: 999 },
  orb: {
    overflow: 'hidden',
    backgroundImage: 'radial-gradient(circle at 40% 35%, #7a52e8, #3b22a4 55%, #24126e)',
  },
  tipped: { transform: [{ rotate: '-18deg' }, { scaleX: 1.05 }, { scaleY: 0.6 }] },
  halo: { boxShadow: '0 0 70px 14px rgba(255, 190, 225, 0.95)' },
  ripple: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#fff3d6',
    opacity: 0,
  },
  burst: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    opacity: 0,
    backgroundImage:
      'radial-gradient(closest-side, #ffffff 0, #fff6dc 35%, rgba(255, 214, 150, 0.7) 62%, transparent)',
  },
  light: { ...StyleSheet.absoluteFill, backgroundColor: '#fffaf0', opacity: 0 },
  reading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 22 },
  paper: {
    borderRadius: 18,
    padding: 28,
    gap: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: 'linear-gradient(90deg, #ecd9b4 0, #fff6e2 9%, #fff9ec)',
    boxShadow: '0 18px 50px rgba(8, 2, 50, 0.55), 0 0 60px rgba(255, 214, 150, 0.5)',
  },
  bookTitle: {
    fontFamily: playful,
    fontWeight: 600,
    fontSize: 27,
    lineHeight: 34,
    textAlign: 'center',
    color: '#432893',
  },
  intro: { fontSize: 20, lineHeight: 30, textAlign: 'center', color: '#3a2c66' },
  speaker: { alignSelf: 'center' },
  start: {
    minHeight: 54,
    justifyContent: 'center',
    paddingHorizontal: 30,
    borderRadius: 27,
    backgroundImage: brand.spark,
    boxShadow: `0 0 24px ${brand.violetGlow}`,
  },
  startWords: { fontFamily: playful, fontWeight: 600, fontSize: 20, color: '#ffffff' },
  cover: { transformOrigin: '0% 50%', transformStyle: 'preserve-3d' } as object,
  turned: { transform: [{ perspective: 1600 }, { rotateY: '-180deg' }] },
  gone: { opacity: 0 },
  face: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
    borderRadius: 18,
    borderWidth: 5,
    borderColor: reward.star,
    backfaceVisibility: 'hidden',
    backgroundColor: '#24126e',
  },
  inside: { borderColor: '#fff6e2', borderWidth: 12 },
  back: { transform: [{ rotateY: '180deg' }], backfaceVisibility: 'hidden' },
  coverPlate: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 18,
    padding: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(30, 16, 92, 0.86)',
  },
  coverTitle: {
    fontFamily: playful,
    fontWeight: 600,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
    color: '#ffffff',
  },
  close: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 18 },
  closeWords: { fontFamily: playful, fontSize: 18, color: brand.moonlight },
});

const softly = cubicBezier(0.37, 0, 0.63, 1);
/** Fast at first, then slower and slower: drifting in to a gentle touch. */
const drifting = cubicBezier(0.2, 0.55, 0.35, 1);

const motion = css.create({
  appearing: {
    animationName: css.keyframes({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }),
    animationDuration: '0.6s',
    animationTimingFunction: softly,
  },
  flyAcross: {
    animationName: css.keyframes({
      '0%': { transform: [{ translateX: 760 }] },
      '100%': { transform: [{ translateX: 0 }] },
    }),
    animationDuration: `${touchAt}s`,
    animationTimingFunction: drifting,
    animationFillMode: 'both',
  },
  flyUp: {
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 260 }, { rotate: '16deg' }] },
      '100%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
    }),
    animationDuration: `${touchAt}s`,
    animationTimingFunction: cubicBezier(0.4, 0.2, 0.3, 1),
    animationFillMode: 'both',
  },
  orbUp: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 5 }] },
      '100%': { transform: [{ translateY: -5 }] },
    }),
    animationDuration: '3.4s',
  },
  friend: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 0 }, { rotate: '-2deg' }] },
      '100%': { transform: [{ translateY: -7 }, { rotate: '2deg' }] },
    }),
    animationDuration: '1.3s',
  },
  turning: {
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '-360deg' }] },
    }),
    animationDuration: '18s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  },
  waking: {
    animationName: css.keyframes({ '0%': { opacity: 0.35 }, '100%': { opacity: 1 } }),
    animationDuration: `${touchAt}s`,
    animationTimingFunction: softly,
    animationFillMode: 'both',
  },
  rippling: {
    animationName: css.keyframes({
      '0%': { opacity: 0.95, transform: [{ scale: 0.2 }] },
      '100%': { opacity: 0, transform: [{ scale: 2.4 }] },
    }),
    animationDuration: '0.9s',
    animationTimingFunction: 'ease-out',
  },
  bursting: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 0.1 }] },
      '100%': { opacity: 1, transform: [{ scale: 16 }] },
    }),
    animationDuration: '0.85s',
    animationDelay: `${touchAt}s`,
    animationTimingFunction: cubicBezier(0.5, 0, 0.9, 0.6),
    animationFillMode: 'forwards',
  },
  // One flash, never a flicker.
  brightening: {
    animationName: css.keyframes({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }),
    animationDuration: '0.4s',
    animationDelay: `${brightAt - 0.4}s`,
    animationTimingFunction: softly,
    animationFillMode: 'forwards',
  },
  clearing: {
    animationName: css.keyframes({ '0%': { opacity: 1 }, '100%': { opacity: 0 } }),
    animationDuration: '1.1s',
    animationTimingFunction: softly,
    animationFillMode: 'both',
  },
  opening: {
    animationName: css.keyframes({
      '0%': { transform: [{ perspective: 1600 }, { rotateY: '0deg' }] },
      '100%': { transform: [{ perspective: 1600 }, { rotateY: '-180deg' }] },
    }),
    animationDuration: '1.9s',
    animationDelay: '0.9s',
    animationTimingFunction: softly,
    animationFillMode: 'both',
  },
  // A tall window has no room for a second page, so the cover swings away.
  lifting: {
    animationName: css.keyframes({
      '0%': { opacity: 1, transform: [{ perspective: 1600 }, { rotateY: '0deg' }] },
      '70%': { opacity: 1, transform: [{ perspective: 1600 }, { rotateY: '-80deg' }] },
      '100%': { opacity: 0, transform: [{ perspective: 1600 }, { rotateY: '-100deg' }] },
    }),
    animationDuration: '1.7s',
    animationDelay: '0.9s',
    animationTimingFunction: softly,
    animationFillMode: 'both',
  },
  // The closed book is in the middle; opening, it moves over for its second page.
  settling: {
    animationName: css.keyframes({
      '0%': { transform: [{ translateX: '-50%' }] },
      '100%': { transform: [{ translateX: '0%' }] },
    }),
    animationDuration: '1.9s',
    animationDelay: '0.9s',
    animationTimingFunction: softly,
    animationFillMode: 'both',
  },
});
