import { useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter } from 'expo-router';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text as Words,
  useWindowDimensions,
  View,
  type TextStyle,
} from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { crewPictures } from '@/crew/friends';
import type { GalaxyStar } from '@/crew/storyGalaxy';
import { getReaderSettings, nameSoundOf } from '@/reader/settings';
import { say } from '@/reading/speech';
import { useRecordings, useStoryteller } from '@/reading/useStoryteller';
import { library } from '@/stories/library';
import { blurbFor } from '@/stories/starter/reading';
import { brand, lumiverse } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { SpeakerInLine } from '@/ui/SpeakerInLine';
import { Twinkle } from '@/ui/Twinkle';

import { afloat } from './afloat';

/**
 * A companion story's first page (Vanessa, 1-1): its glowing name, what it is
 * about with the speaker before the first word, and its friend over the button
 * that starts it.
 */
export function BookIntro({
  star,
  padding,
}: {
  readonly star: GalaxyStar;
  /** From the paper's edge to the words. Long words scroll up to the edge itself. */
  readonly padding: number;
}) {
  const still = useReducedMotion();
  const router = useRouter();
  const settings = useSuspense(getReaderSettings);
  const first = settings.name.trim().split(/\s/)[0]!;
  // How a grown-up picked the whole name to sound says nothing of its first part.
  const nameSound = first === settings.name.trim() ? nameSoundOf(settings) : undefined;
  useStoryteller('day', first, nameSound);
  const about = library.find((entry) => entry.id === star.story)?.blurb ?? '';
  const intro = blurbFor(about, first, 'your child');
  // A friend in the book can have the child's name.
  useRecordings(`${star.title}. ${about}`, true);
  // Smaller words where there is little room: a small phone, or a lot to say.
  const low = useWindowDimensions().height < 740 || intro.length > 200;
  const title = [styles.title, low && styles.lowTitle];
  const picture = crewPictures[star.friend];
  return (
    <View style={[styles.paper, { paddingBottom: padding }]}>
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={[styles.page, { padding, paddingBottom: 8 }]}
      >
        <View>
          <Animated.View
            aria-hidden
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, !still && motion.breathing]}
          >
            <Text style={[title, styles.light]}>{star.title}</Text>
          </Animated.View>
          <Text role="heading" style={title}>
            {star.title}
          </Text>
          {sparkles.map(({ left, top, size }, i) => (
            <Twinkle
              key={i}
              light="gold"
              size={size}
              seconds={2.4 + i * 0.4}
              wait={i * 1.7}
              still={still}
              style={{ left: `${left}%`, top: `${top}%` }}
            />
          ))}
        </View>
        <Text style={[styles.intro, low && styles.lowIntro]}>
          <SpeakerInLine label="Read it to me" onPress={() => say(`${star.title}. ${intro}`)} />
          <Words>{intro}</Words>
        </Text>
        {picture !== undefined && (
          <Animated.View style={[styles.friend, !still && motion.bobbing]}>
            <Image
              source={picture}
              contentFit="contain"
              accessible={false}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        )}
      </ScrollView>
      <Pressable
        accessibilityRole="link"
        onPress={() =>
          router.navigate({ pathname: '/read', params: { book: star.story, from: 'map' } })
        }
        style={styles.start}
      >
        <Text style={styles.startWords}>Start the story</Text>
      </Pressable>
    </View>
  );
}

/** Around the title, clear of its letters. */
const sparkles = [
  { left: -3, top: 4, size: 24 },
  { left: 103, top: 22, size: 18 },
  { left: 1, top: 98, size: 16 },
  { left: 98, top: 100, size: 24 },
] as const;

const styles = StyleSheet.create({
  paper: { flex: 1, alignItems: 'center' },
  // Only very long words scroll; the button always shows.
  scroller: { flex: 1, alignSelf: 'stretch' },
  page: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  title: {
    fontFamily: lumiverse.title,
    fontWeight: 600,
    fontSize: 28,
    lineHeight: 36,
    textAlign: 'center',
    textWrap: 'balance',
    color: '#5a2fc0',
  } as object,
  lowTitle: { fontSize: 24, lineHeight: 30 },
  lowIntro: { fontSize: 17, lineHeight: 24 },
  // Gold close to the letters, then a wide violet: white light wouldn't show on paper.
  light: Platform.select<TextStyle & { textShadow?: string }>({
    web: {
      textShadow: '0 0 5px #ffd75e, 0 0 14px #ffc24a, 0 0 26px #c58bff, 0 0 40px #b07aff',
    },
    // Phones draw one shadow.
    default: {
      textShadowColor: '#ffc24a',
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 14,
    },
  }),
  intro: {
    fontFamily: lumiverse.words,
    fontWeight: 500,
    fontSize: 19,
    lineHeight: 28,
    textAlign: 'center',
    textWrap: 'pretty',
    color: '#3a2c66',
  } as object,
  // It takes the room the words leave.
  friend: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 64,
    maxHeight: 170,
    minHeight: 56,
    width: '70%',
  },
  start: {
    minHeight: 54,
    justifyContent: 'center',
    paddingHorizontal: 30,
    borderRadius: 27,
    backgroundImage: brand.spark,
    boxShadow: `0 0 24px ${brand.violetGlow}`,
  },
  startWords: {
    fontFamily: lumiverse.title,
    fontWeight: 600,
    fontSize: 20,
    lineHeight: 26,
    color: '#ffffff',
  },
});

const motion = css.create({
  breathing: {
    ...afloat,
    animationName: css.keyframes({ '0%': { opacity: 0.45 }, '100%': { opacity: 1 } }),
    animationDuration: '2.8s',
  },
  bobbing: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 2 }, { rotate: '-1.5deg' }] },
      '100%': { transform: [{ translateY: -4 }, { rotate: '1.5deg' }] },
    }),
    animationDuration: '2.2s',
  },
});
