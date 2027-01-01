import { a11yState, Pressable, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { hush, say } from '@/reading/speech';
import { useRecordings } from '@/reading/useStoryteller';
import type { Language } from '@/language/language';
import { brand, galaxy } from '@/theme/palette';

import { BookHero } from './BookHero';
import type { Book, Picture } from './books';
import type { MovingDetails } from './moving/types';
import { MovingPicture } from './MovingPicture';
import { readerWords, type ReaderWords } from './readerWords';
import { useStepIsShown } from './shownStep';

/** One answer a child can tap: a big picture to pick by, and its words. */
export interface Answer {
  readonly icon: string;
  readonly label: string;
  /** A painting of the child doing this answer; without one, the icon shows on a moon. */
  readonly picture?: Picture | undefined;
}

/**
 * A choice moment: the page's painting, the story asking the child by name,
 * and two big painted galaxy cards to pick from. Each card holds its answer's
 * picture on a glowing moon, so a child who can't read yet can still choose.
 */
export function Question({
  ask,
  answers,
  picked,
  onPick,
  picture,
  details,
  hero,
  night,
  language,
  readAlong,
  onStop,
}: {
  readonly ask: string;
  readonly answers: readonly Answer[];
  /** The answer picked before, or -1 for none yet. */
  readonly picked: number;
  readonly onPick: (answer: number) => void;
  /** The painting of the page just read, so the question sits in its scene. */
  readonly picture: Picture;
  readonly details: MovingDetails | undefined;
  /** The child's character in a story they made; in a starring book they are in the painting. */
  readonly hero: Book['hero'];
  readonly night: boolean;
  /** The language of the words, for the voice that reads them. */
  readonly language: Language;
  /** Whether it is read aloud as soon as it shows, as the pages before it were. */
  readonly readAlong: boolean;
  /** Its reading was tapped off. */
  readonly onStop: () => void;
}) {
  const copy = readerWords[language];
  const shown = useStepIsShown();
  const reader = useReadAloud(ask, answers, { language, shown, readAlong });
  // Pages out of sight stay still, like their pictures.
  const still = useReducedMotion() || !shown;
  const { height } = useWindowDimensions();
  return (
    <Stack gap="5" style={styles.moment}>
      <View style={[styles.scene, { maxWidth: height * sceneWidth }]}>
        <MovingPicture
          picture={picture}
          details={details}
          label={copy.storySoFar}
          night={night}
          wide
        />
      </View>
      {hero === 'painted' ? (
        <View style={styles.face}>
          <BookHero hero={hero} show="face" size={96} />
        </View>
      ) : null}
      <View style={styles.askRow}>
        <ReadAloudButton
          copy={copy}
          reading={reader.part !== undefined}
          onPress={() => {
            if (reader.part !== undefined) onStop();
            reader.toggle();
          }}
        />
        <Text role="body" accessibilityRole="header" aria-level={2} style={styles.ask}>
          {ask}
        </Text>
      </View>
      <View
        style={[styles.cards, { maxWidth: Math.min(cardsMaxWidth, height * cardsWidth) }]}
        accessibilityRole="radiogroup"
        accessibilityLabel={ask}
      >
        {answers.map((answer, index) => (
          <AnswerCard
            key={answer.label}
            answer={answer}
            sky={skies[index % skies.length]!}
            picked={picked === index}
            heard={reader.part === index}
            night={night}
            still={still}
            onPress={() => {
              reader.stop();
              onPick(index);
            }}
          />
        ))}
      </View>
    </Stack>
  );
}

/** What is being read aloud now: the question, or an answer by its index. */
type Part = 'ask' | number;

/**
 * Reads the question and then each answer aloud in the storyteller's voice, for
 * a child who can't read it yet, and says which part it is on so that answer's
 * card can light up. Stops when the page is left.
 */
function useReadAloud(
  ask: string,
  answers: readonly Answer[],
  {
    language,
    shown,
    readAlong,
  }: { readonly language: Language; readonly shown: boolean; readonly readAlong: boolean },
) {
  const [part, setPart] = useState<Part | undefined>(undefined);
  // Whether this page's reading is on, so a page never stops a voice it didn't start.
  const reading = useRef(false);

  useEffect(() => {
    if (!shown) stopReading(reading);
  }, [shown]);
  useEffect(() => () => stopReading(reading), []);

  const lines: readonly { readonly part: Part; readonly text: string }[] = [
    { part: 'ask', text: ask },
    ...answers.map((answer, index) => ({
      part: index,
      text: readerWords[language].answerAsked(answer.label, index),
    })),
  ];
  useRecordings(language === 'en' ? lines.map((line) => line.text).join('\n') : '');
  const sayFrom = (at: number) => {
    const line = lines[at];
    reading.current = line !== undefined;
    setPart(line?.part);
    if (!line) return;
    say(line.text, {
      language,
      // Cut off, by `stop` or by other words, the reading is over.
      onDone: (how) => sayFrom(how === 'said' ? at + 1 : lines.length),
    });
  };
  const start = useEffectEvent(() => sayFrom(0));
  useEffect(() => {
    if (shown && readAlong) start();
  }, [shown, readAlong]);
  const stop = () => stopReading(reading);

  return { part, stop, toggle: () => (part === undefined ? sayFrom(0) : stop()) };
}

/** Stops a page's reading, if it has one on. */
function stopReading(reading: { readonly current: boolean }): void {
  if (reading.current) hush();
}

/** A big round speaker button by the question: tap to hear it, tap again to stop. */
function ReadAloudButton({
  copy,
  reading,
  onPress,
}: {
  readonly copy: ReaderWords;
  readonly reading: boolean;
  readonly onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={reading ? copy.stopReading : copy.readItToMe}
      onPress={onPress}
      style={({ pressed, hovered }) => [
        styles.speaker,
        reading && styles.speakerOn,
        hovered && styles.hovered,
        pressed && styles.pressed,
      ]}
    >
      <Text accessible={false} style={styles.speakerIcon}>
        {reading ? '⏹️' : '🔊'}
      </Text>
    </Pressable>
  );
}

/** Each card gets its own painted sky, so the two answers look different at a glance. */
const skies = [
  `radial-gradient(circle at 25% 18%, rgba(246, 209, 157, 0.32) 0%, transparent 42%), linear-gradient(165deg, ${galaxy.periwinkle} 0%, ${galaxy.indigo} 55%, ${galaxy.navy} 100%)`,
  `radial-gradient(circle at 75% 18%, rgba(246, 209, 157, 0.32) 0%, transparent 42%), linear-gradient(165deg, ${galaxy.plum} 0%, ${galaxy.violet} 45%, ${galaxy.indigo} 100%)`,
] as const;

/** Little stars painted on each card, as fractions of it, and when each twinkles. */
const stars = [
  { left: '10%', top: '9%', size: 6, delay: 0 },
  { left: '84%', top: '7%', size: 8, delay: 1.1 },
  { left: '88%', top: '46%', size: 5, delay: 2.2 },
  { left: '8%', top: '52%', size: 7, delay: 0.6 },
  { left: '50%', top: '4%', size: 4, delay: 1.7 },
] as const;

function AnswerCard({
  answer,
  sky,
  picked,
  heard,
  night,
  still,
  onPress,
}: {
  readonly answer: Answer;
  readonly sky: string;
  readonly picked: boolean;
  /** Its words are being read aloud right now. */
  readonly heard: boolean;
  readonly night: boolean;
  /** Nothing moves: reduced motion, or the page is out of sight. */
  readonly still: boolean;
  readonly onPress: () => void;
}) {
  const pace = night ? 1.5 : 1;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={answer.label}
      {...a11yState({ checked: picked })}
      onPress={onPress}
      style={({ pressed, hovered }) => [
        styles.card,
        answer.picture === undefined ? { backgroundImage: sky } : styles.drawn,
        (picked || heard) && styles.picked,
        heard && styles.heard,
        hovered && !picked && styles.hovered,
        pressed && styles.pressed,
      ]}
    >
      {answer.picture === undefined ? null : (
        <View style={styles.drawing}>
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              !still && motion.zoom,
              !still && { animationDuration: `${6 * pace}s` },
            ]}
          >
            <Image
              source={answer.picture}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              accessible={false}
            />
          </Animated.View>
        </View>
      )}
      {stars.map(({ left, top, size, delay }) => (
        <Animated.View
          key={`${left}-${top}`}
          pointerEvents="none"
          style={[
            styles.star,
            { left, top, width: size, height: size, borderRadius: size / 2 },
            !still && motion.twinkle,
            !still && {
              animationDelay: `${delay * pace}s`,
              animationDuration: `${2.6 * pace}s`,
            },
          ]}
        />
      ))}
      {answer.picture === undefined ? (
        <Animated.View
          style={[
            styles.moon,
            !still && motion.breathe,
            !still && { animationDuration: `${4 * pace}s` },
          ]}
        >
          <Text accessible={false} style={styles.icon}>
            {answer.icon}
          </Text>
        </Animated.View>
      ) : null}
      <Text
        role="headingSm"
        accessible={false}
        style={[styles.label, answer.picture !== undefined && styles.caption]}
      >
        {answer.label}
      </Text>
      {picked ? (
        <View style={styles.badge} pointerEvents="none">
          <Text accessible={false} style={styles.badgeStar}>
            ⭐
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

/** The moon behind an answer's picture glows a little brighter and back, like breathing. */
const breathe = css.keyframes({
  from: { transform: [{ scale: 1 }], boxShadow: `0 0 22px 6px ${brand.starGlow}` },
  to: { transform: [{ scale: 1.05 }], boxShadow: `0 0 34px 12px ${brand.starGlow}` },
});

/** A painted answer drifts a little closer and back, so the scene feels alive. */
const zoom = css.keyframes({
  from: { transform: [{ scale: 1.02 }] },
  to: { transform: [{ scale: 1.08 }, { translateY: -4 }] },
});

/** A star on a card fading in and out. */
const twinkle = css.keyframes({
  from: { opacity: 0.15 },
  to: { opacity: 1 },
});

const motion = css.create({
  zoom: {
    animationName: zoom,
    animationDuration: '6s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
  breathe: {
    animationName: breathe,
    animationDuration: '4s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
  twinkle: {
    animationName: twinkle,
    animationDuration: '2.6s',
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    animationTimingFunction: 'ease-in-out',
  },
});

/**
 * How wide the picture and the cards may be for each point of screen height, so
 * the answers' words show without scrolling on a short screen.
 */
const sceneWidth = 0.43;
const cardsWidth = 0.47;
const cardsMaxWidth = 460;

const moonSize = 116;

const styles = StyleSheet.create({
  moment: { width: '100%', maxWidth: 600, alignSelf: 'center' },
  scene: { width: '100%', alignSelf: 'center' },
  // In the pages' own letters, small enough that the answers show below it on a phone.
  ask: { flexShrink: 1, fontSize: 22, lineHeight: 30, fontWeight: '700', textAlign: 'center' },
  face: { alignItems: 'center' },
  askRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  speaker: {
    width: 64,
    height: 64,
    borderRadius: 32,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: `radial-gradient(circle at 35% 30%, ${brand.moonlight} 0%, ${galaxy.moonCream} 55%, ${galaxy.gold} 100%)`,
    borderWidth: 3,
    borderColor: 'rgba(255, 246, 227, 0.85)',
    boxShadow: `0 0 18px 4px ${brand.starGlow}`,
  },
  speakerOn: { boxShadow: `0 0 0 3px ${galaxy.gold}, 0 0 26px 8px ${brand.starGlow}` },
  speakerIcon: { fontSize: 30, lineHeight: 36 },
  heard: { transform: [{ scale: 1.04 }] },
  cards: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'stretch',
    width: '100%',
    alignSelf: 'center',
  },
  card: {
    flex: 1,
    minHeight: 232,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 12,
    paddingVertical: 22,
    borderRadius: 28,
    borderWidth: 3,
    borderColor: 'rgba(236, 179, 125, 0.35)',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(11, 14, 54, 0.35)',
    transform: [{ scale: 1 }],
  },
  /** A painted card: the whole picture, shaped like a storybook page, then its words. */
  drawn: {
    minHeight: 0,
    justifyContent: 'flex-start',
    gap: 0,
    paddingHorizontal: 0,
    paddingVertical: 0,
    backgroundImage: `linear-gradient(180deg, ${galaxy.indigo} 0%, ${galaxy.navy} 100%)`,
  },
  drawing: { width: '100%', aspectRatio: 3 / 4, overflow: 'hidden' },
  /** The words on a dark band under a drawn card's picture. */
  caption: { flexGrow: 1, alignSelf: 'stretch', paddingHorizontal: 8, paddingVertical: 12 },
  hovered: { borderColor: 'rgba(236, 179, 125, 0.75)' },
  picked: {
    borderColor: galaxy.gold,
    boxShadow: `0 0 0 3px ${galaxy.gold}, 0 0 28px 6px ${brand.starGlow}`,
  },
  pressed: { transform: [{ scale: 0.96 }] },
  star: { position: 'absolute', backgroundColor: brand.moonlight },
  moon: {
    width: moonSize,
    height: moonSize,
    borderRadius: moonSize / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: `radial-gradient(circle at 35% 30%, ${brand.moonlight} 0%, ${galaxy.moonCream} 55%, ${galaxy.gold} 100%)`,
    borderWidth: 3,
    borderColor: 'rgba(255, 246, 227, 0.85)',
    boxShadow: `0 0 22px 6px ${brand.starGlow}`,
  },
  icon: { fontSize: 60, lineHeight: 74, textAlign: 'center' },
  label: {
    color: brand.moonlight,
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: galaxy.navy,
    borderWidth: 2,
    borderColor: galaxy.gold,
  },
  badgeStar: { fontSize: 18, lineHeight: 22 },
});
