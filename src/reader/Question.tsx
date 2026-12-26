import {
  a11yState,
  Heading,
  Pressable,
  Stack,
  Text,
  usePagerIsActive,
  useReducedMotion,
} from '@reactive/silk-native';
import { Image } from 'expo-image';
import * as Speech from 'expo-speech';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { brand, galaxy } from '@/theme/palette';

import type { Picture } from './books';
import { MovingPicture } from './MovingPicture';
import type { ReaderWords } from './readerWords';

/** One answer a child can tap: a big picture to pick by, and its words. */
export interface Answer {
  readonly icon: string;
  readonly label: string;
  /** A drawing of the child doing this answer; without one, the icon shows on a moon. */
  readonly picture?: Picture | undefined;
}

/**
 * A choice moment: the page's painting, the story asking the child by name,
 * and two big painted galaxy cards to pick from. Each card holds its answer's
 * picture on a glowing moon, so a child who can't read yet can still choose.
 */
export function Question({
  say,
  ask,
  answers,
  picked,
  onPick,
  picture,
  night,
}: {
  /** The reader's words and voice, in the story's language. */
  readonly say: ReaderWords;
  readonly ask: string;
  readonly answers: readonly Answer[];
  /** The answer picked before, or -1 for none yet. */
  readonly picked: number;
  readonly onPick: (answer: number) => void;
  /** The painting of the page just read, so the question sits in its scene. */
  readonly picture: Picture;
  readonly night: boolean;
}) {
  const shown = usePagerIsActive();
  const reader = useReadAloud(say, ask, answers, night, shown);
  // Pages out of sight in a pager stay still, like their pictures.
  const still = useReducedMotion() || !shown;
  return (
    <Stack gap="5" style={styles.moment}>
      <MovingPicture picture={picture} label={say.storySoFar} night={night} wide />
      <View style={styles.askRow}>
        <ReadAloudButton say={say} reading={reader.part !== undefined} onPress={reader.toggle} />
        <Heading level="2" size="lg" style={[styles.center, styles.shrink]}>
          {ask}
        </Heading>
      </View>
      <View style={styles.cards} accessibilityRole="radiogroup" accessibilityLabel={ask}>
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
 * Reads the question and then each answer aloud in the device's voice for the story's language, for a
 * child who can't read it yet, and says which part it is on so that answer's
 * card can light up. Slower at night. Stops when the page is left.
 */
function useReadAloud(
  say: ReaderWords,
  ask: string,
  answers: readonly Answer[],
  night: boolean,
  shown: boolean,
) {
  const [part, setPart] = useState<Part | undefined>(undefined);
  // Each reading gets a number, so a stopped one can't light a card up later.
  const run = useRef(0);
  // Whether this page's reading is on, so other pages never stop the voice.
  const reading = useRef(false);

  const stop = () => {
    setPart(undefined);
    endReading(run, reading);
  };

  useEffect(() => {
    if (!shown) endReading(run, reading, () => setPart(undefined));
  }, [shown]);
  useEffect(() => () => endReading(run, reading), []);

  const read = () => {
    const mine = ++run.current;
    reading.current = true;
    const lines: readonly { readonly part: Part; readonly text: string }[] = [
      { part: 'ask', text: ask },
      ...answers.map((answer, index) => ({
        part: index,
        text: say.answerAsked(answer.label, index),
      })),
    ];
    // The device's voice for the story's language, found before the first line.
    let voice: Speech.Voice | undefined;
    const sayFrom = (at: number) => {
      const line = lines[at];
      if (run.current !== mine) return;
      if (!line) {
        reading.current = false;
        setPart(undefined);
        return;
      }
      setPart(line.part);
      Speech.speak(line.text, {
        language: say.voice,
        voice: voice?.identifier,
        rate: night ? 0.8 : 0.9,
        pitch: 1.05,
        onDone: () => sayFrom(at + 1),
        onError: () => {
          if (run.current !== mine) return;
          reading.current = false;
          setPart(undefined);
        },
      });
    };
    void Promise.all([Speech.stop(), voiceFor(say.voice)]).then(([, found]) => {
      voice = found;
      sayFrom(0);
    });
  };

  return { part, stop, toggle: () => (part === undefined ? read() : stop()) };
}

/**
 * Ends a page's reading, if it has one on, so a page never stops a voice it
 * didn't start; then `after` runs once the voice is quiet.
 */
function endReading(
  run: { current: number },
  reading: { current: boolean },
  after?: () => void,
): void {
  run.current += 1;
  if (!reading.current) return;
  reading.current = false;
  void Speech.stop().then(after);
}

/** The device's voices, asked for once. */
let voices: Promise<readonly Speech.Voice[]> | undefined;

/**
 * A voice on this device for a language tag: the exact one, else any voice of the same language
 * (an iPhone may have Spanish for Mexico but not for the US), so a Spanish story is never read in
 * an English voice. None when the device can't list its voices; the language tag alone then picks.
 */
async function voiceFor(tag: string): Promise<Speech.Voice | undefined> {
  voices ??= Speech.getAvailableVoicesAsync().catch(() => []);
  const all = await voices;
  const base = tag.split('-')[0]!.toLowerCase();
  const normal = (language: string) => language.replace('_', '-').toLowerCase();
  return (
    all.find((voice) => normal(voice.language) === tag.toLowerCase()) ??
    all.find((voice) => normal(voice.language).split('-')[0] === base)
  );
}

/** A big round speaker button by the question: tap to hear it, tap again to stop. */
function ReadAloudButton({
  say,
  reading,
  onPress,
}: {
  readonly say: ReaderWords;
  readonly reading: boolean;
  readonly onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={reading ? say.stopReading : say.readItToMe}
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

/** A drawn answer drifts a little closer and back, so the scene feels alive. */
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

const moonSize = 116;

const styles = StyleSheet.create({
  moment: { width: '100%', maxWidth: 600, alignSelf: 'center' },
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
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
    maxWidth: 460,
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
  /** A drawn card: the whole picture, shaped like a storybook page, then its words. */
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
