import { useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { MyHero } from '@/avatar/MyHero';
import { crewPictures } from '@/crew/friends';
import { galaxyStars, getStoriesRead, journey, type GalaxyStar } from '@/crew/storyGalaxy';
import { brand, reward } from '@/theme/palette';
import { ArrowButton } from '@/ui/ArrowButton';
import { Image } from '@/ui/Image';
import { SwirlingGalaxy } from '@/ui/SwirlingGalaxy';
import { sway } from '@/ui/WorldWindow';

/** How many planets are round the galaxy at a time: few enough to be big, with room between. */
const perGalaxy = 8;
/** The stories that can be read today. The others come when they are painted. */
export const planets = galaxyStars.filter((star) => star.ready);
const galaxies = Array.from({ length: Math.ceil(planets.length / perGalaxy) }, (_, i) =>
  planets.slice(i * perGalaxy, (i + 1) * perGalaxy),
);

const zoomSeconds = 0.7;

interface Spot {
  readonly x: number;
  readonly y: number;
}

/**
 * `count` places evenly along an oval, from the left over the top and back along
 * the bottom. The gap between the last and the first is at the left.
 */
function ring(count: number, width: number, height: number, size: number): readonly Spot[] {
  const reach = { x: width / 2 - size * 0.72, y: height / 2 - size * 0.66 };
  const steps = 360;
  const at = (step: number) => {
    const angle = Math.PI * (1 + (2 * step) / steps);
    return {
      x: width / 2 + Math.cos(angle) * reach.x,
      y: height / 2 + Math.sin(angle) * reach.y,
    };
  };
  // Even angles would crowd the ends of a wide oval, so this measures along its edge.
  const walked = [0];
  for (let step = 1; step <= steps; step++) {
    const [from, to] = [at(step - 1), at(step)];
    walked.push(walked[step - 1]! + Math.hypot(to.x - from.x, to.y - from.y));
  }
  return Array.from({ length: count }, (_, i) =>
    at(walked.findIndex((far) => far >= (walked[steps]! * (i + 0.5)) / count)),
  );
}

/**
 * The companion stories as big glass planets round a turning galaxy, a few at a
 * time (Vanessa, 12-27, after 33 small ones at once didn't please): gold once
 * read, the child in a bubble helmet flying to the next one.
 */
export function StoryMap() {
  const { read } = useSuspense(getStoriesRead);
  const { next } = journey(read);
  const router = useRouter();
  const still = useReducedMotion();
  const [room, setRoom] = useState({ width: 0, height: 0 });
  const [turned, turnTo] = useState<number>();
  const [zoom, setZoom] = useState<number>();
  const opening = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(opening.current), []);

  const home = next ? Math.floor(planets.indexOf(next) / perGalaxy) : 0;
  const page = turned ?? home;
  const stars = galaxies[page]!;
  const { width, height } = room;
  const size = Math.min(width * 0.24, width < 600 ? 104 : height * 0.31, 190);
  const spots = ring(stars.length, width, height, size);
  const nextSpot = spots[stars.findIndex((star) => star === next)];

  function open(i: number) {
    const go = () => router.push({ pathname: '/read', params: { book: stars[i]!.story } });
    if (still) return go();
    setZoom(i);
    opening.current = setTimeout(go, zoomSeconds * 1000);
  }

  const focus = zoom === undefined ? undefined : spots[zoom];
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
            focus && {
              transformOrigin: `${focus.x}px ${focus.y}px`,
              transform: [{ scale: 3.2 }],
            },
          ]}
        >
          <View style={[styles.galaxy, { left: width * 0.15, right: width * 0.15 }]}>
            <SwirlingGalaxy />
          </View>
          {spots.map((from, i) => {
            const to = spots[(i + 1) % spots.length]!;
            // Open at the end of the journey, where the last planet would meet the first.
            if (i === spots.length - 1) return null;
            return <Path key={i} from={from} to={to} lit={read.includes(stars[i]!.story)} />;
          })}
          {stars.map((star, i) => (
            <Planet
              key={star.story}
              star={star}
              size={star === next ? size * 1.12 : size * 0.94}
              spot={spots[i]!}
              done={read.includes(star.story)}
              isNext={star === next}
              rising={i % 2 === 0}
              onPress={() => open(i)}
            />
          ))}
          {next && nextSpot && zoom === undefined && (
            <Flyer
              friend={next.friend}
              size={size * 1.02}
              to={nextSpot}
              middle={{ x: width / 2, y: height / 2 }}
              planet={size * 0.56}
            />
          )}
        </Animated.View>
      )}
      {zoom === undefined && page > 0 && (
        <View style={[styles.turn, styles.before]}>
          <ArrowButton to="previous" label="The galaxy before" onPress={() => turnTo(page - 1)} />
        </View>
      )}
      {zoom === undefined && page < galaxies.length - 1 && (
        <View style={[styles.turn, styles.after]}>
          <ArrowButton to="next" label="The next galaxy" onPress={() => turnTo(page + 1)} />
        </View>
      )}
    </View>
  );
}

/** The thin line of light from one planet to the next, with a star halfway. */
function Path({
  from,
  to,
  lit,
}: {
  readonly from: Spot;
  readonly to: Spot;
  readonly lit: boolean;
}) {
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const middle = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View
        style={[
          styles.line,
          lit && styles.litLine,
          {
            left: middle.x - length / 2,
            top: middle.y - 1,
            width: length,
            transform: [{ rotate: `${Math.atan2(to.y - from.y, to.x - from.x)}rad` }],
          },
        ]}
      />
      <Text
        style={[
          styles.lineStar,
          lit && styles.litStar,
          { left: middle.x - 12, top: middle.y - 14 },
        ]}
      >
        ✦
      </Text>
    </View>
  );
}

/** One story: its picture in a glass planet. */
function Planet({
  star,
  size,
  spot,
  done,
  isNext,
  rising,
  onPress,
}: {
  readonly star: GalaxyStar;
  readonly size: number;
  readonly spot: Spot;
  readonly done: boolean;
  readonly isNext: boolean;
  /** Every other planet rises while the rest sink. */
  readonly rising: boolean;
  readonly onPress: () => void;
}) {
  const still = useReducedMotion();
  const badge = size * 0.28;
  return (
    <Animated.View
      style={[
        styles.spot,
        { width: size, height: size, left: spot.x - size / 2, top: spot.y - size / 2 },
        !still && (rising ? motion.rising : motion.sinking),
      ]}
    >
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${star.title}${done ? ', read' : ''}`}
        onPress={onPress}
        style={StyleSheet.absoluteFill}
      >
        {isNext && <Saturn size={size} behind />}
        <View style={[styles.planet, done && styles.read, isNext && styles.next]}>
          <Image
            source={star.cover}
            contentFit="cover"
            accessible={false}
            style={StyleSheet.absoluteFill}
          />
          {!done && !isNext && <View style={[StyleSheet.absoluteFill, styles.asleep]} />}
          <View style={styles.glass} />
        </View>
        {isNext && <Saturn size={size} />}
        {done && (
          <View
            style={[
              styles.badge,
              { width: badge, height: badge, bottom: -badge * 0.4, left: (size - badge) / 2 },
            ]}
          >
            <Text style={[styles.badgeStar, { fontSize: badge * 0.62, lineHeight: badge * 0.8 }]}>
              ★
            </Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

/** The ring round the next planet: all of it behind, then its near half in front. */
function Saturn({ size, behind = false }: { readonly size: number; readonly behind?: boolean }) {
  return (
    <View
      pointerEvents="none"
      style={[
        styles.saturn,
        !behind && styles.nearHalf,
        { left: -size * 0.17, top: size * 0.42, width: size * 1.34, height: size * 0.34 },
      ]}
    />
  );
}

/** The child in a bubble helmet and the next story's friend, flying to it from the middle. */
function Flyer({
  friend,
  size,
  to,
  middle,
  planet,
}: {
  readonly friend: string;
  readonly size: number;
  readonly to: Spot;
  readonly middle: Spot;
  /** Half the next planet's width, to stop short of it. */
  readonly planet: number;
}) {
  const still = useReducedMotion();
  const far = Math.hypot(to.x - middle.x, to.y - middle.y);
  // Just off the planet, on its side toward the middle.
  const share = Math.max(0.2, (far - planet - size * 0.55) / far);
  const at = {
    x: middle.x + (to.x - middle.x) * share,
    y: middle.y + (to.y - middle.y) * share,
  };
  const right = to.x >= middle.x;
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.spot,
        { width: size, height: size, left: at.x - size / 2, top: at.y - size / 2 },
        !still && motion.floating,
      ]}
    >
      <View style={[StyleSheet.absoluteFill, !right && styles.mirrored]}>
        <View style={[styles.trail, { width: size * 0.9, top: size * 0.86, left: -size * 0.7 }]} />
        <Image
          source={crewPictures[friend]}
          contentFit="contain"
          accessible={false}
          style={{
            position: 'absolute',
            width: size * 0.5,
            height: size * 0.5,
            left: -size * 0.32,
            top: size * 0.42,
          }}
        />
        <View style={[styles.child, { height: size }]}>
          <MyHero
            show="whole"
            size={size}
            otherwise={
              <Image
                source={crewPictures.lumi}
                contentFit="contain"
                accessible={false}
                style={{ width: size * 0.6, height: size * 0.6 }}
              />
            }
          />
          <View
            style={[
              styles.helmet,
              { width: size * 0.56, height: size * 0.56, borderRadius: size, top: -size * 0.02 },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  window: { flex: 1, minHeight: 400 },
  galaxy: { position: 'absolute', top: 0, bottom: 0 },
  spot: { position: 'absolute' },
  line: {
    position: 'absolute',
    height: 2,
    borderRadius: 1,
    backgroundColor: brand.silverEdge,
    boxShadow: `0 0 8px 1px ${brand.lightLineGlow}`,
  },
  litLine: { backgroundColor: reward.star, boxShadow: `0 0 10px 2px ${reward.star}` },
  lineStar: {
    position: 'absolute',
    width: 24,
    textAlign: 'center',
    fontSize: 21,
    lineHeight: 28,
    color: brand.moonlight,
  },
  litStar: { color: reward.star },
  planet: {
    flex: 1,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: brand.silverEdge,
    boxShadow: `0 0 20px 3px ${brand.lightLineGlow}`,
  },
  read: {
    borderWidth: 4,
    borderColor: reward.star,
    boxShadow: `0 0 26px 6px ${reward.star}88`,
  },
  next: {
    borderWidth: 4,
    borderColor: reward.star,
    boxShadow: `0 0 44px 12px ${reward.star}aa`,
  },
  asleep: { backgroundColor: 'rgba(52, 44, 150, 0.42)' },
  glass: {
    ...StyleSheet.absoluteFill,
    borderRadius: 999,
    boxShadow:
      'inset 10px 12px 22px rgba(255, 255, 255, 0.35), inset -10px -14px 26px rgba(30, 16, 90, 0.5)',
  },
  saturn: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 4,
    borderColor: reward.star,
    transform: [{ rotate: '-14deg' }],
  },
  nearHalf: { borderTopColor: 'transparent' },
  badge: {
    position: 'absolute',
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: reward.star,
    borderWidth: 2,
    borderColor: brand.moonlight,
    boxShadow: `0 0 12px 2px ${reward.star}`,
  },
  badgeStar: { color: '#fff' },
  child: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    transform: [{ rotate: '36deg' }],
  },
  mirrored: { transform: [{ scaleX: -1 }] },
  helmet: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(230, 245, 255, 0.9)',
    backgroundColor: 'rgba(200, 225, 255, 0.1)',
    boxShadow:
      'inset 8px 8px 14px rgba(255, 255, 255, 0.4), inset -5px -5px 12px rgba(200, 230, 255, 0.45), 0 0 14px rgba(180, 220, 255, 0.55)',
  },
  trail: {
    position: 'absolute',
    height: 5,
    borderRadius: 5,
    backgroundImage: `linear-gradient(90deg, transparent, ${reward.star})`,
    boxShadow: `0 0 14px ${reward.star}66`,
    transform: [{ rotate: '-14deg' }],
  },
  turn: { position: 'absolute', top: '50%', marginTop: -22 },
  before: { left: 0 },
  after: { right: 0 },
});

const motion = css.create({
  zoomable: {
    transitionProperty: 'transform',
    transitionDuration: `${zoomSeconds}s`,
    transitionTimingFunction: 'ease-in',
  },
  rising: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 5 }] },
      '100%': { transform: [{ translateY: -5 }] },
    }),
    animationDuration: '4s',
  },
  sinking: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: -5 }] },
      '100%': { transform: [{ translateY: 5 }] },
    }),
    animationDuration: '4.6s',
  },
  floating: {
    ...sway,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 6 }, { rotate: '-3deg' }] },
      '100%': { transform: [{ translateY: -8 }, { rotate: '3deg' }] },
    }),
    animationDuration: '3s',
  },
});
