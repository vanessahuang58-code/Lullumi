import { useSuspense } from '@data-client/react';
import { Pressable, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { brand } from '@/theme/palette';
import { GlowHeading } from '@/ui/GlowHeading';
import { Image } from '@/ui/Image';
import { Loaded } from '@/ui/Loaded';
import { ReadToMe } from '@/ui/ReadToMe';

import swirl from '@/assets/crew/lumiverse-swirl.webp';

import { crewPictures } from './friends';
import { getAvatarLook } from '@/avatar/look';
import { MyHero } from '@/avatar/MyHero';
import {
  galaxyStars,
  getStoriesRead,
  journey,
  swirlSpots,
  tilt,
  type GalaxyStar,
} from './storyGalaxy';

const why =
  'Every Lullumi child has friends by their side. Our companions step into the stories with your child, cheer them on, and help when things get tricky.';
const what =
  'Each friend is great at something, and each finds something hard, just like us. Together they show kindness, courage and curiosity, and that everyone grows in their own way.';
const universe =
  'Their stories make up the Lumiverse: a little galaxy where every planet is a companion story. A planet lights up once your child has read it, and your child floats beside the next one in a bubble helmet.';

/**
 * The box at the top of the companions page (Vanessa, 12-27): why Lullumi has
 * companions, what they do for a child, a little about our universe, and the
 * story galaxy, where a story's star fills with colour once it has been read.
 */
export function CompanionsBox() {
  return (
    <View style={styles.box}>
      <View style={styles.words}>
        <GlowHeading level="2" size="lg" style={styles.light}>
          Why we have companions
        </GlowHeading>
        <Stack gap="2">
          <Text role="body" style={styles.light}>
            {why}
          </Text>
          <Text role="body" style={styles.light}>
            {what}
          </Text>
          <Text role="body" style={styles.light}>
            {universe}
          </Text>
        </Stack>
        <ReadToMe size="small" text={`Why we have companions. ${why} ${what} ${universe}`} />
      </View>
      <Loaded>
        <Lumiverse />
      </Loaded>
    </View>
  );
}

/** How long the galaxy takes to zoom into a tapped planet before its book opens. */
const ZOOM_SECONDS = 0.7;

/** Gold for read stories, their trail and the next story's ring. */
const gold = '#ffd36b';

/**
 * The Lumiverse (Vanessa, 12-27): one glass bubble planet per companion story,
 * with the story's picture inside, on a tilted swirl from the outside in toward
 * a glowing middle. Read stories glow gold with a star badge and light the line;
 * the next story is bigger, ringed, with a play button, and the child's own
 * avatar flies toward it in a clear bubble helmet with that story's friend
 * (Lumi alone for a child who hasn't made one). Stories not painted yet wait
 * dimmer and don't open. Tapping a planet zooms into it and opens the book.
 */
export function Lumiverse({ fill = false, bare = false, galaxy }: LumiverseProps) {
  const { read } = useSuspense(getStoriesRead);
  const router = useRouter();
  const still = useReducedMotion();
  const [room, setRoom] = useState({ width: 340, height: 0 });
  const [zoom, setZoom] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  // The book opening after the zoom; called off if the galaxy leaves the screen first.
  const opening = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(opening.current), []);
  const width = room.width;
  // Filling a box, the swirl takes the box's shape: rounder in a tall phone
  // box, flatter in a wide laptop one, so the planets can be as big as fits.
  // A narrow phone column gets a rounder swirl with more room for the planets.
  const squash =
    fill && room.height > 0
      ? Math.min(1.1, Math.max(0.45, room.height / width - 0.12))
      : width < 500
        ? 1
        : tilt;
  const spots = swirlSpots(galaxyStars.length, squash);
  // The galaxy's own size: as wide as its parent, or as big as fits when it fills it.
  const across0 = fill ? Math.min(width, room.height / (squash + 0.12)) : width;
  const galaxyHeight = across0 * (squash + 0.12);
  const height = fill ? room.height : galaxyHeight;
  const offsetX = (width - across0) / 2;
  const offsetY = (height - galaxyHeight) / 2;
  const at = (spot: { x: number; y: number }) => ({
    left: offsetX + spot.x * across0,
    top: offsetY + (spot.y - 0.5) * across0 + galaxyHeight / 2,
  });
  const swirlSize = across0 * 1.05;
  const { done: lit, next: nextStar } = journey(read);
  const next = nextStar ? galaxyStars.indexOf(nextStar) : -1;
  // Filling a box, planets stay big enough for a child's finger (44 px or more).
  const unit = fill
    ? Math.min(96, Math.max(54, across0 * 0.15))
    : Math.min(60, Math.max(40, across0 * 0.13));
  // Nearer planets a little bigger, but none too small to tap.
  const across = (i: number) =>
    Math.round(unit * (0.7 + 0.3 * spots[i]!.size) * (i === next ? 1.45 : 1));
  // A page that shows the next story's name itself (bare) gets names only on hover or focus.
  const label = zoom ?? hovered ?? (bare || next < 0 ? null : next);

  function open(i: number) {
    const story = galaxyStars[i]!.story;
    const go = () => router.push({ pathname: '/read', params: { book: story } });
    if (still) {
      go();
      return;
    }
    setZoom(i);
    opening.current = setTimeout(go, ZOOM_SECONDS * 1000);
  }

  const focus = zoom === null ? null : at(spots[zoom]!);
  return (
    <View style={[styles.galaxyColumn, fill ? styles.filling : styles.capped]}>
      <View
        testID="lumiverse"
        style={[styles.galaxyWindow, fill ? styles.filling : { height }]}
        onLayout={(e) =>
          setRoom({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })
        }
        accessibilityLabel={`The Lumiverse: ${lit} of ${galaxyStars.length} companion stories read`}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            zoomMotion.zoomable,
            focus && {
              transformOrigin: `${focus.left}px ${focus.top}px`,
              transform: [{ scale: 3.2 }],
            },
          ]}
        >
          {galaxy ? (
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                width: across0 * 0.6,
                height: galaxyHeight,
                left: offsetX + across0 * 0.2,
                top: offsetY,
              }}
            >
              {galaxy}
            </View>
          ) : (
            /* The spiral, tipped back like the planets, slowly turning. */
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                width: swirlSize,
                height: swirlSize,
                left: offsetX + across0 / 2 - swirlSize / 2,
                top: offsetY + galaxyHeight / 2 - swirlSize / 2,
                transform: [{ scaleY: squash }],
              }}
            >
              <Animated.View style={[StyleSheet.absoluteFill, !still && swirlMotion.turning]}>
                <Image
                  source={swirl}
                  contentFit="contain"
                  accessible={false}
                  style={StyleSheet.absoluteFill}
                />
              </Animated.View>
            </View>
          )}
          {/* A thin line of light from one story to the next, with a little star
              halfway; gold where the story before it has been read. */}
          {spots.slice(1).map((spot, i) => {
            const from = at(spots[i]!);
            const to = at(spot);
            const done = read.includes(galaxyStars[i]!.story);
            const length = Math.hypot(to.left - from.left, to.top - from.top);
            const angle = Math.atan2(to.top - from.top, to.left - from.left);
            const midX = (from.left + to.left) / 2;
            const midY = (from.top + to.top) / 2;
            const twinkle = Math.max(8, unit * 0.22);
            return (
              <View key={i} pointerEvents="none" style={StyleSheet.absoluteFill}>
                <View
                  style={[
                    styles.line,
                    done && styles.lineLit,
                    {
                      left: midX - length / 2,
                      top: midY - 1,
                      width: length,
                      transform: [{ rotate: `${angle}rad` }],
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.lineStar,
                    done && styles.lineStarLit,
                    {
                      left: midX - twinkle / 2,
                      top: midY - twinkle * 0.62,
                      width: twinkle,
                      fontSize: twinkle,
                      lineHeight: twinkle * 1.2,
                    },
                  ]}
                >
                  ✦
                </Text>
              </View>
            );
          })}
          {galaxyStars
            .map((star, i) => ({ star, i, spot: spots[i]! }))
            // Far planets first, so nearer ones sit in front of them.
            .sort((a, b) => a.spot.y - b.spot.y)
            .map(({ star, i, spot }) => (
              <Planet
                key={star.story}
                star={star}
                size={across(i)}
                place={at(spot)}
                done={read.includes(star.story)}
                isNext={i === next}
                disabled={zoom !== null}
                onPress={() => open(i)}
                onPoint={(on) => setHovered((was) => (on ? i : was === i ? null : was))}
              />
            ))}
          {next >= 0 && zoom === null && (
            <Flyer
              friend={galaxyStars[next]!.friend}
              size={unit * 1.5}
              target={at(spots[next]!)}
              gap={across(next) / 2}
              width={width}
              height={height}
            />
          )}
          {zoom !== null && (
            // The story's friend, sitting on top of the planet we zoom into.
            <Image
              source={crewPictures[galaxyStars[zoom]!.friend]}
              contentFit="contain"
              accessible={false}
              style={[
                pictureStyles.guide,
                {
                  width: unit * 0.5,
                  height: unit * 0.5,
                  left: at(spots[zoom]!).left - unit * 0.25,
                  top: at(spots[zoom]!).top - across(zoom) / 2 - unit * 0.46,
                },
              ]}
            />
          )}
        </Animated.View>
        {label !== null && zoom === null && (
          <View
            pointerEvents="none"
            style={[
              styles.title,
              {
                left: Math.min(Math.max(at(spots[label]!).left - 80, 4), width - 164),
                top: Math.min(at(spots[label]!).top + across(label) / 2 + 6, height - 44),
              },
            ]}
          >
            <Text role="caption" style={[styles.light, styles.center]} numberOfLines={2}>
              {galaxyStars[label]!.title}
            </Text>
          </View>
        )}
      </View>
      {!bare && (
        <View
          style={styles.progress}
          accessibilityLabel={`Story progress: ${lit} of ${galaxyStars.length}`}
        >
          <View style={styles.progressWords}>
            <Text role="caption" style={styles.light}>
              Story progress
            </Text>
            <Text role="caption" style={styles.light}>{`${lit} / ${galaxyStars.length}`}</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${(lit / galaxyStars.length) * 100}%` }]}
            />
          </View>
        </View>
      )}
      {!bare && (
        <Text role="caption" style={[styles.light, styles.center]}>
          Tap a planet to zoom into its story.
        </Text>
      )}
    </View>
  );
}

interface LumiverseProps {
  /** Take both width and height from the parent, with the galaxy centred in it. */
  readonly fill?: boolean;
  /** Leave out the progress bar and the tap hint, for a page that shows its own. */
  readonly bare?: boolean;
  /** A turning galaxy to show in the middle in place of the painted spiral, given a box 60% as wide. */
  readonly galaxy?: React.ReactNode;
}

/** The Lumiverse spiral, painted by scripts/crew/lumiverse-swirl.py. */

/** One story: a glass bubble with the story's picture inside. */
function Planet({
  star,
  size: d,
  place,
  done,
  isNext,
  disabled,
  onPress,
  onPoint,
}: {
  star: GalaxyStar;
  size: number;
  place: { left: number; top: number };
  done: boolean;
  isNext: boolean;
  disabled: boolean;
  onPress: () => void;
  /** Pointed at with a mouse or keyboard focus, or no longer. */
  onPoint: (on: boolean) => void;
}) {
  const badge = Math.max(12, Math.round(d * 0.34));
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={
        star.ready ? `${star.title}${done ? ', read' : ''}` : `${star.title}, coming soon`
      }
      disabled={!star.ready || disabled}
      onPress={onPress}
      onHoverIn={() => onPoint(true)}
      onHoverOut={() => onPoint(false)}
      onFocus={() => onPoint(true)}
      onBlur={() => onPoint(false)}
      style={[
        styles.spot,
        { width: d, height: d, left: place.left - d / 2, top: place.top - d / 2 },
      ]}
    >
      {isNext && (
        <View
          pointerEvents="none"
          style={[styles.ring, { width: d * 1.55, height: d * 0.42, borderRadius: d }]}
        />
      )}
      <View
        style={[
          styles.bubble,
          done && styles.bubbleRead,
          isNext && styles.bubbleNext,
          !star.ready && styles.bubbleLocked,
        ]}
      >
        <Image
          source={star.cover}
          contentFit="cover"
          accessible={false}
          style={[
            StyleSheet.absoluteFill,
            !(done || isNext) && styles.faded,
            !star.ready && styles.waiting,
          ]}
        />
        <View pointerEvents="none" style={styles.glass} />
      </View>
      {done && (
        <View
          pointerEvents="none"
          style={[
            styles.badge,
            styles.starBadge,
            { width: badge, height: badge, borderRadius: badge },
          ]}
        >
          <Text style={[styles.starMark, { fontSize: badge * 0.66 }]}>★</Text>
        </View>
      )}
      {isNext && (
        <View
          pointerEvents="none"
          style={[styles.play, { width: d * 0.34, height: d * 0.34, borderRadius: d }]}
        >
          <Text style={[styles.badgeMark, { fontSize: d * 0.17 }]}>▶</Text>
        </View>
      )}
    </Pressable>
  );
}

/**
 * The child flying toward their next story in a clear bubble helmet
 * (Vanessa, 12-27), with that story's friend beside them and a trail of
 * sparkles behind. Before a child has made a character, Lumi flies alone.
 */
function Flyer({
  friend,
  size,
  target,
  gap,
  width,
  height,
}: {
  friend: string;
  size: number;
  target: { left: number; top: number };
  gap: number;
  width: number;
  height: number;
}) {
  const kidWidth = size * 0.62;
  // Fly in from whichever side has room, nose toward the planet.
  const fromLeft = target.left - gap - kidWidth * 1.9 > 0;
  const left = fromLeft ? target.left - gap - kidWidth - 4 : target.left + gap + 4;
  const top = Math.min(Math.max(target.top - size * 0.6, 2), height - size - 2);
  const friendSize = size * 0.5;
  // Without a character of their own, Lumi flies in the helmet: no second Lumi beside.
  const withFriend = useSuspense(getAvatarLook).made || friend !== 'lumi';
  return (
    <>
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <View
          key={t}
          pointerEvents="none"
          style={[
            styles.sparkle,
            {
              left: fromLeft ? left - kidWidth * t * 1.2 : left + kidWidth * (1 + t * 1.2),
              top: top + size * (0.75 + t * 0.12),
              opacity: 1 - t * 0.6,
            },
          ]}
        />
      ))}
      {withFriend && (
        <Image
          source={crewPictures[friend]}
          contentFit="contain"
          accessible={false}
          style={[
            pictureStyles.guide,
            {
              width: friendSize,
              height: friendSize,
              left: Math.min(
                Math.max(fromLeft ? left - friendSize * 0.8 : left + kidWidth * 0.8, 0),
                width - friendSize,
              ),
              top: top + size * 0.45,
              transform: [{ scaleX: fromLeft ? 1 : -1 }],
            },
          ]}
        />
      )}
      <View
        pointerEvents="none"
        style={[
          styles.floater,
          {
            left,
            top,
            width: kidWidth,
            height: size,
            transform: [{ rotate: fromLeft ? '12deg' : '-12deg' }],
          },
        ]}
      >
        <MyHero
          show="whole"
          size={size}
          otherwise={
            <Image
              source={crewPictures.lumi}
              contentFit="contain"
              accessible={false}
              style={[
                pictureStyles.guide,
                { position: 'relative', width: kidWidth, height: kidWidth, marginTop: size * 0.1 },
              ]}
            />
          }
        />
        <View
          style={[
            styles.helmet,
            {
              width: size * 0.66,
              height: size * 0.66,
              borderRadius: size,
              left: -size * 0.02,
              top: -size * 0.03,
            },
          ]}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  floater: { position: 'absolute', alignItems: 'center' },
  helmet: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: 'rgba(230, 245, 255, 0.85)',
    backgroundColor: 'rgba(200, 225, 255, 0.08)',
    boxShadow:
      'inset 6px 6px 10px rgba(255, 255, 255, 0.35), inset -4px -4px 10px rgba(200, 230, 255, 0.45), 0 0 10px rgba(180, 220, 255, 0.5)',
  },
  box: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 18,
    borderRadius: 28,
    backgroundColor: brand.night,
    borderWidth: 2,
    borderColor: brand.silverEdge,
    boxShadow: `0 0 28px 4px ${brand.lightLineGlow}`,
  },
  words: { flexGrow: 1, flexBasis: 300, maxWidth: 520, gap: 12 },
  galaxyColumn: { flexGrow: 1, flexBasis: 300, gap: 8 },
  capped: { maxWidth: 560 },
  filling: { flex: 1, alignSelf: 'stretch' },
  galaxyWindow: { width: '100%', overflow: 'hidden', borderRadius: 20 },

  sparkle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fff3cf',
    boxShadow: `0 0 6px 2px ${gold}`,
  },
  spot: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  bubble: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: '#3a2c7a',
    borderWidth: 1.5,
    borderColor: 'rgba(225, 215, 255, 0.55)',
    boxShadow: '0 0 10px rgba(170, 140, 255, 0.45)',
  },
  bubbleRead: {
    borderColor: gold,
    borderWidth: 2,
    boxShadow: `0 0 16px 4px rgba(255, 200, 90, 0.6)`,
  },
  bubbleNext: {
    borderColor: '#fff1c2',
    borderWidth: 2.5,
    boxShadow: `0 0 22px 6px rgba(255, 210, 110, 0.7)`,
  },
  bubbleLocked: {
    backgroundColor: '#2a2160',
    borderColor: 'rgba(200, 190, 255, 0.3)',
    boxShadow: 'none',
  },
  // The glass over the picture: a bright top-left shine and a soft purple rim.
  glass: {
    ...StyleSheet.absoluteFill,
    borderRadius: 999,
    boxShadow:
      'inset 6px 6px 10px rgba(255, 255, 255, 0.45), inset -6px -8px 14px rgba(120, 80, 220, 0.55)',
  },
  ring: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: gold,
    boxShadow: `0 0 8px ${gold}`,
    transform: [{ rotate: '-14deg' }],
  },
  badge: {
    position: 'absolute',
    bottom: '-14%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  starBadge: {
    backgroundColor: '#f6b93b',
    borderWidth: 2,
    borderColor: '#fff0b8',
    boxShadow: `0 0 10px 2px rgba(255, 200, 80, 0.8)`,
  },
  starMark: { color: '#fff6d8', fontWeight: '800' },
  // Stories still ahead: grey glass over a faded picture.
  faded: { opacity: 0.75, filter: 'grayscale(0.75) brightness(0.85)' },
  waiting: { opacity: 0.4 },
  line: {
    position: 'absolute',
    height: 2,
    backgroundColor: 'rgba(210, 200, 255, 0.35)',
  },
  lineLit: { backgroundColor: '#ffe3a0', boxShadow: `0 0 6px 1px ${gold}` },
  lineStar: { position: 'absolute', textAlign: 'center', color: 'rgba(230, 225, 255, 0.6)' },
  lineStarLit: { color: '#fff3cf', textShadowColor: gold, textShadowRadius: 6 },
  play: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(42, 29, 92, 0.85)',
    borderWidth: 2,
    borderColor: gold,
  },
  badgeMark: { color: gold, fontWeight: '800', lineHeight: undefined },
  progress: {
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: 'rgba(20, 14, 50, 0.6)',
  },
  progressWords: { flexDirection: 'row', justifyContent: 'space-between' },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(120, 100, 200, 0.35)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
    backgroundColor: gold,
    boxShadow: `0 0 8px ${gold}`,
  },
  title: {
    position: 'absolute',
    width: 160,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(20, 14, 50, 0.75)',
  },
  light: { color: brand.moonlight },
  center: { textAlign: 'center' },
});

const pictureStyles = StyleSheet.create({
  guide: { position: 'absolute', filter: 'drop-shadow(0 3px 4px rgba(10, 6, 30, 0.5))' },
});

const swirlMotion = css.create({
  turning: {
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '-360deg' }] },
    }),
    animationDuration: '240s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
});

const zoomMotion = css.create({
  zoomable: {
    transitionProperty: 'transform',
    transitionDuration: `${ZOOM_SECONDS}s`,
    transitionTimingFunction: 'ease-in',
  },
});
