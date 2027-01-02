import { useController, useSuspense } from '@data-client/react';
import { Button, Inline, Pressable, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import heavenly from '@/assets/sounds/prize.mp3';
import { closeUp } from '@/avatar/closeUp';
import { KidWindow } from '@/avatar/Hero';
import { getAvatarLook, saveAvatarLook, type LookValues } from '@/avatar/look';
import { accessories, skinTones } from '@/avatar/options';
import { pieceFor } from '@/avatar/pieces';
import type { PrizeTheme } from '@/avatar/prizeItems';
import { AccessoryAlone } from '@/avatar/swatches';
import { useSoundsOff } from '@/crew/sounds';
import { playClip } from '@/games/sounds';
import type { Language } from '@/language/language';
import { getModeSettings } from '@/modes/settings';
import { brand, reward, storybook } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';
import { Stars } from '@/ui/Twinkle';

import {
  boxCount,
  fillBoxes,
  getPrizes,
  nextToOpen,
  wearPrize,
  winPrize,
  type Prize,
  type Reason,
} from './prizes';

/** What the mystery boxes say, in the book's language. */
export interface PrizeWords {
  readonly youGotOne: string;
  /** Why, when a goal gave it. */
  readonly goal: string;
  /** Why, when a full sky of reading stars gave it. */
  readonly streak: string;
  /** Why, when a kind of book gave it. */
  readonly themes: Readonly<Record<PrizeTheme, string>>;
  readonly pickABox: string;
  readonly box: (number: number) => string;
  /** What was won: the prize's own name is English, as in the builder. */
  readonly won: (prize: string) => string;
  readonly wear: string;
  readonly wearing: string;
  /** For a child with no character yet. */
  readonly makeCharacter: string;
  readonly another: string;
  readonly readItToMe: string;
}

export const englishPrizeWords: PrizeWords = {
  youGotOne: 'You got a mystery prize for your avatar!',
  goal: 'You reached a goal!',
  streak: 'You lit all 5 stars!',
  themes: {
    halloween: 'You read a spooky book, so this one is a Halloween prize.',
    sea: 'You read a sea story, so this one is an ocean prize.',
    space: 'You read a space story, so this one is a space prize.',
    royal: 'You read a royal story, so this one is a royal prize.',
    winter: 'You read a snowy story, so this one is a winter prize.',
  },
  pickABox: 'Pick a box!',
  box: (number) => `Mystery box ${number}`,
  won: (prize) => `You got: ${prize}!`,
  wear: 'Wear it now',
  wearing: 'You are wearing it!',
  makeCharacter: 'Make my character',
  another: 'Open another box',
  readItToMe: 'Read it to me',
};

/**
 * The mystery boxes a child earned by reading: they tap one, and the prize
 * inside is theirs to wear. Every box wins. `otherwise` shows when none waits.
 */
export function MysteryPrize({
  words = englishPrizeWords,
  language,
  otherwise = null,
  frame = (present) => present,
}: {
  readonly words?: PrizeWords;
  readonly language?: Language | undefined;
  readonly otherwise?: ReactNode;
  /** What goes round the boxes, so nothing is drawn when none waits. */
  readonly frame?: (present: ReactNode) => ReactNode;
}) {
  const reason = nextToOpen(useSuspense(getPrizes), useSuspense(getAvatarLook));
  /** The prize being opened, kept while its box is open though it no longer waits. */
  const [opened, setOpened] = useState(0);
  const [open, setOpen] = useState(false);
  if (!open && !reason) return otherwise;
  return frame(
    <Boxes
      key={opened}
      reason={reason ?? 'books'}
      words={words}
      language={language}
      onOpen={() => setOpen(true)}
      onAnother={
        open && reason
          ? () => {
              setOpened(opened + 1);
              setOpen(false);
            }
          : undefined
      }
    />,
  );
}

function Boxes({
  reason: given,
  words,
  language,
  onOpen,
  onAnother,
}: {
  readonly reason: Reason;
  readonly words: PrizeWords;
  readonly language: Language | undefined;
  readonly onOpen: () => void;
  /** Goes on to the next prize waiting, if there is one. */
  readonly onAnother: (() => void) | undefined;
}) {
  const ctrl = useController();
  const still = useReducedMotion();
  const saved = useSuspense(getPrizes);
  const look = useSuspense(getAvatarLook);
  const { music } = useSuspense(getModeSettings);
  const soundsOff = useSoundsOff();
  // Filled once, so the boxes hold the same prizes until one is picked.
  const [{ reason, prizes }] = useState(() => ({
    reason: given,
    prizes: fillBoxes(given, saved, look),
  }));
  const [won, setWon] = useState<Prize>();
  const [worn, setWorn] = useState(false);

  if (won) {
    return (
      <Stack gap="4" align="center" style={styles.full}>
        <Inline gap="3" align="center" justify="center" wrap="nowrap">
          <ReadToMe
            size="small"
            language={language}
            text={words.won(won.name)}
            label={words.readItToMe}
          />
          <Text role="heading" style={[styles.center, styles.shrink]} aria-live="polite">
            {words.won(won.name)}
          </Text>
        </Inline>
        <Animated.View style={[styles.reveal, !still && moving.popIn]}>
          <Animated.View aria-hidden style={[styles.light, !still && moving.shine]} />
          <Stars places={sparkles} still={still} />
          <PrizePicture prize={won} look={look} />
        </Animated.View>
        <Inline gap="3" justify="center" wrap="wrap">
          {!look.made ? (
            <Link href="/avatar" asChild>
              <Button tone="accent" size="lg">
                {words.makeCharacter}
              </Button>
            </Link>
          ) : (
            <Button
              tone="accent"
              variant={worn ? 'soft' : 'solid'}
              size="lg"
              disabled={worn}
              onPress={() => {
                setWorn(true);
                void ctrl.fetch(saveAvatarLook, wearPrize(look, won));
              }}
            >
              {worn ? words.wearing : words.wear}
            </Button>
          )}
          {onAnother ? (
            <Button tone="accent" variant="soft" size="lg" onPress={onAnother}>
              {words.another}
            </Button>
          ) : null}
        </Inline>
      </Stack>
    );
  }

  // A theme whose prizes are all won gives any prize, so the boxes don't claim the theme.
  const themed = prizes.every((prize) => prize.theme === reason);
  const why =
    reason === 'goal' || reason === 'streak'
      ? words[reason]
      : reason === 'books' || !themed
        ? undefined
        : words.themes[reason];
  return (
    <Stack gap="4" align="center" style={styles.full}>
      <Inline gap="3" align="center" justify="center" wrap="nowrap">
        <ReadToMe
          size="small"
          language={language}
          text={[words.youGotOne, why, words.pickABox].filter(Boolean).join(' ')}
          label={words.readItToMe}
        />
        <Text role="heading" style={[styles.center, styles.shrink]}>
          {words.youGotOne}
        </Text>
      </Inline>
      {why ? (
        <Text role="body" style={styles.center}>
          {why}
        </Text>
      ) : null}
      <Text role="label" style={styles.center}>
        {words.pickABox}
      </Text>
      <View style={styles.boxes}>
        {prizes.map((prize, i) => (
          <Animated.View
            key={i}
            style={[
              styles.boxPlace,
              !still && [moving.bob, { animationDelay: bobDelays[i % boxCount]! }],
            ]}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={words.box(i + 1)}
              onPress={() => {
                setWon(prize);
                if (music && !soundsOff) playClip(heavenly);
                onOpen();
                void ctrl.fetch(winPrize, prize);
              }}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <GiftBox index={i} />
            </Pressable>
          </Animated.View>
        ))}
      </View>
    </Stack>
  );
}

/** Small lights around a prize, which slowly come and go behind it. */
const sparkles = [
  { left: 11, top: 58, size: 20 },
  { left: 45, top: 22, size: 16 },
  { left: 90, top: 46, size: 15 },
  { left: 57, top: 40, size: 11 },
  { left: 85, top: 83, size: 22 },
  { left: 22, top: 88, size: 13 },
  { left: 40, top: 52, size: 9 },
  { left: 10, top: 14, size: 12 },
] as const;

const revealSize = { w: 230, h: 230 } as const;

/** What was won: an accessory by itself (Vanessa, 12-27), hair or an outfit on the child's character. */
function PrizePicture({ prize, look }: { readonly prize: Prize; readonly look: LookValues }) {
  if (prize.kind === 'accessory')
    return (
      <View style={styles.picture}>
        <AccessoryAlone
          accessory={accessories.find((a) => a.name === prize.name)!}
          kid={look.kid}
          skin={skinTones[look.skin]![1]}
          size={revealSize}
        />
      </View>
    );
  return (
    <KidWindow
      look={wearPrize(look, prize)}
      parts="all"
      // Hair by the face, an outfit whole.
      view={closeUp[prize.kind === 'hair' ? 'head' : 'whole'][look.kid]}
      size={revealSize}
    />
  );
}

const bows = ['bow:Blue', 'bow:Red', 'bow:Purple'] as const;

/** A wrapped present with the builder's painted bow on its lid. */
export function GiftBox({ index }: { readonly index: number }) {
  const bow = pieceFor(bows[index % bows.length]!, 'girl')!;
  return (
    <View style={styles.gift} aria-hidden>
      <View style={[styles.box, { backgroundImage: wraps[index % wraps.length] }]}>
        <View style={styles.ribbon} />
        <Text role="headingXl" style={styles.mark}>
          ?
        </Text>
      </View>
      <View style={[styles.lid, { backgroundImage: wraps[index % wraps.length] }]}>
        <View style={styles.ribbon} />
      </View>
      <Image source={bow.source} style={styles.bow} contentFit="contain" accessible={false} />
    </View>
  );
}

/** Wrapping paper, lit from the top left. */
const wraps = [
  'linear-gradient(140deg, #ffd98a, #f6a94a 70%, #dd8a35)',
  'linear-gradient(140deg, #b9f0dc, #5fc9b4 70%, #3fa595)',
  'linear-gradient(140deg, #ffc3dc, #f58fbe 70%, #d96c9f)',
] as const;
const ribbon = 'linear-gradient(90deg, #ffffff, #e2e6fa 60%, #c3caea)';

const bobbing = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
  '30%': { transform: [{ translateY: -5 }, { rotate: '-1.5deg' }] },
  '70%': { transform: [{ translateY: -3 }, { rotate: '1.5deg' }] },
  '100%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
});
const poppingIn = css.keyframes({
  '0%': { opacity: 0, transform: [{ scale: 0.5 }] },
  '70%': { opacity: 1, transform: [{ scale: 1.06 }] },
  '100%': { opacity: 1, transform: [{ scale: 1 }] },
});

/** The light behind a prize swells and settles as slowly as a breath: never a flash. */
const shining = css.keyframes({
  '0%': { opacity: 0.7 },
  '50%': { opacity: 1 },
  '100%': { opacity: 0.7 },
});

const styles = StyleSheet.create({
  picture: { width: revealSize.w, height: revealSize.h },
  full: { width: '100%' },
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  boxes: { flexDirection: 'row', justifyContent: 'center', gap: 10, width: '100%', maxWidth: 380 },
  boxPlace: { flexGrow: 1, flexShrink: 1, maxWidth: 112, alignItems: 'center' },
  pressed: { transform: [{ scale: 0.93 }] },
  gift: { width: 88, height: 116, alignItems: 'center', justifyContent: 'flex-end' },
  box: {
    width: 78,
    height: 62,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    boxShadow: `0 6px 16px ${brand.violetGlow}`,
  },
  lid: {
    position: 'absolute',
    bottom: 56,
    width: 88,
    height: 22,
    borderRadius: 7,
    alignItems: 'center',
    overflow: 'hidden',
    boxShadow: '0 2px 5px rgba(40, 30, 90, 0.35)',
  },
  ribbon: { position: 'absolute', top: 0, bottom: 0, width: 16, backgroundImage: ribbon },
  mark: {
    color: '#ffffff',
    fontSize: 34,
    lineHeight: 42,
    textShadowColor: 'rgba(40, 30, 90, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  bow: { position: 'absolute', top: 0, width: 50, height: 46 },
  reveal: {
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: storybook.gold,
    backgroundColor: storybook.sky,
    boxShadow: `0 0 18px ${storybook.goldGlow}, 0 0 56px 10px ${storybook.goldGlow}`,
  },
  light: {
    ...StyleSheet.absoluteFill,
    backgroundImage: reward.prizeLight,
  },
});
const moving = css.create({
  bob: {
    animationName: bobbing,
    animationDuration: '3.6s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  shine: {
    animationName: shining,
    animationDuration: '4.8s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  popIn: {
    animationName: poppingIn,
    animationDuration: '0.6s',
    animationTimingFunction: 'ease-out',
  },
});
/** Each box bobs in its own time. */
const bobDelays = ['0s', '-1.2s', '-2.4s'] as const;
