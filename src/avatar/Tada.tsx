import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { party, storybook } from '@/theme/palette';
import { glow as lit } from '@/ui/GlowHeading';
import { ReadToMe } from '@/ui/ReadToMe';

import { Confetti } from './Confetti';
import type { LookValues } from './look';
import { canPose, nextPose, type PoseName } from './poses';
import { Stage } from './Stage';

/** What the speaker button says: everything on the screen. Its recording is listed in scripts/narration/app-lines.json. */
const allWords = 'Ta-da! Awesome! Yay! Wow! You did it!';

/** Room for the longest cheer, centered on its spot. */
const cheerWidth = 420;

/** The height of a cheer's line, in its own size. */
const lineHeight = 1.1;

/** The cheers around the kid: where their middles are, as shares of the stage, and their tilt and color. */
const cheers = {
  narrow: [
    { word: 'Awesome!', x: 0.27, y: 0.07, turn: -9, size: 38, color: storybook.gold },
    { word: 'Yay!', x: 0.79, y: 0.08, turn: 9, size: 46, color: party.pink },
    { word: 'Wow!', x: 0.13, y: 0.52, turn: -8, size: 32, color: party.blue },
    { word: 'You\ndid it!', x: 0.86, y: 0.6, turn: 8, size: 30, color: party.mint },
  ],
  wide: [
    { word: 'Awesome!', x: 0.2, y: 0.2, turn: -9, size: 72, color: storybook.gold },
    { word: 'Yay!', x: 0.79, y: 0.18, turn: 9, size: 84, color: party.pink },
    { word: 'Wow!', x: 0.17, y: 0.58, turn: 7, size: 64, color: party.blue },
    { word: 'You did it!', x: 0.81, y: 0.6, turn: -7, size: 60, color: party.mint },
  ],
} as const;

type Cheer = (typeof cheers.narrow)[number];

/** A cheer's own place for a pose, and the cheer over it that it stays clear of on a small phone. */
type Room = { readonly x: number; readonly y: number; readonly under: Cheer['word'] };

/** Cheers that move out of the way of a pose on a narrow screen. */
const madeRoom: Partial<Record<PoseName, Readonly<Record<string, Room>>>> = {
  fist: {
    'Wow!': { x: 0.13, y: 0.44, under: 'You\ndid it!' },
    'You\ndid it!': { x: 0.13, y: 0.22, under: 'Awesome!' },
  },
  book: { 'You\ndid it!': { x: 0.86, y: 0.21, under: 'Yay!' } },
};

const popIn = css.keyframes({
  '0%': { opacity: 0, transform: [{ scale: 0.2 }] },
  '60%': { opacity: 1, transform: [{ scale: 1.1 }] },
  '80%': { transform: [{ scale: 0.97 }] },
  '100%': { opacity: 1, transform: [{ scale: 1 }] },
});
/** How far a cheer bobs up, in pixels. */
const bobUp = 7;
const bob = css.keyframes({
  '0%': { transform: [{ translateY: 0 }] },
  '50%': { transform: [{ translateY: -bobUp }] },
  '100%': { transform: [{ translateY: 0 }] },
});

/** How tall a cheer is before it tilts. */
const heightOf = ({ word, size }: Cheer) => word.split('\n').length * size * lineHeight;

/** About how far the ends of a cheer reach over and under it, tilted: its letters are half as wide as its size. */
const tiltOf = ({ word, size, turn }: Cheer) => {
  const letters = Math.max(...word.split('\n').map((line) => line.length));
  return (letters / 4) * size * Math.sin((Math.abs(turn) * Math.PI) / 180);
};

/**
 * The finished character's big moment: ta-da! The kid strikes a pose on their
 * moonstone with their friend beside them, while confetti flies and cheers
 * pop up around them. `next` is the button that goes on.
 */
export function Tada({
  look,
  next,
  onBack,
}: {
  readonly look: LookValues;
  readonly next: ReactNode;
  readonly onBack: () => void;
}) {
  const still = useReducedMotion();
  const [pose] = useState(() => (canPose(look) ? nextPose() : undefined));
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const wide = stage.w > stage.h * 1.15;
  // The big words shrink for a phone on its side. The small ones shrink on a very small phone
  // and grow on a tablet held upright.
  const fit = wide
    ? Math.max(0.55 * Math.min(1, stage.w / 700), Math.min(1, stage.w / 1100, stage.h / 560))
    : Math.max(0.7, Math.min(1, stage.w / 375, stage.h / 430), Math.min(1.6, stage.w / 430));
  // A tablet has room to keep the top ones clear of the title.
  const down = !wide && fit > 1 ? 0.05 : 0;
  /** How far down an upright screen a cheer starts: at its place, or lower to clear what is over it. */
  const topOf = (word: string): number => {
    const cheer = cheers.narrow.find((each) => each.word === word)!;
    const { y, under } = (pose && madeRoom[pose]?.[word]) || { y: cheer.y, under: undefined };
    const over = under && cheers.narrow.find((each) => each.word === under);
    const edge = over ? topOf(over.word) + heightOf(over) * fit + tiltOf(over) * fit : 0;
    return Math.max(
      edge + tiltOf(cheer) * fit + bobUp + 2,
      (y + down) * stage.h - cheer.size * fit,
    );
  };
  return (
    <View
      style={styles.fill}
      onLayout={({ nativeEvent: { layout } }) => setRoom({ w: layout.width, h: layout.height })}
    >
      {room.w > 0 ? <Confetti {...room} still={still} layer="behind" /> : null}
      <View style={styles.top}>
        <ReadToMe size="small" text={allWords} />
        <Animated.View style={[styles.rising, !still && moving.pop]}>
          <Text role="headingXl" aria-level={1} style={[styles.tada, lit]}>
            Ta-da!
          </Text>
        </Animated.View>
      </View>
      <View
        style={styles.stage}
        onLayout={({ nativeEvent: { layout } }) => setStage({ w: layout.width, h: layout.height })}
      >
        {stage.w > 0 ? (
          <>
            <Stage look={look} {...stage} cheering {...(pose && { pose })} />
            {cheers[wide ? 'wide' : 'narrow'].map(({ word, turn, color, ...cheer }, i) => {
              const size = cheer.size * fit;
              const { x } = (!wide && pose && madeRoom[pose]?.[word]) || cheer;
              return (
                <Animated.View
                  key={word}
                  pointerEvents="none"
                  // The speaker button says them all.
                  aria-hidden
                  style={[
                    styles.cheer,
                    {
                      left: x * stage.w - cheerWidth / 2,
                      top: wide ? Math.max(2, cheer.y * stage.h - size) : topOf(word),
                    },
                    !still && [moving.bob, { animationDelay: `${i * -0.8}s` }],
                  ]}
                >
                  <Animated.View
                    style={!still && [moving.pop, { animationDelay: `${0.45 + i * 0.22}s` }]}
                  >
                    <Text
                      role="heading"
                      style={[
                        styles.cheerText,
                        lit,
                        { color, fontSize: size, lineHeight: size * lineHeight },
                        { transform: [{ rotate: `${turn}deg` }] },
                      ]}
                    >
                      {word}
                    </Text>
                  </Animated.View>
                </Animated.View>
              );
            })}
          </>
        ) : null}
      </View>
      <View style={styles.next}>
        {next}
        <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>Change something</Text>
        </Pressable>
      </View>
      {room.w > 0 ? <Confetti {...room} still={still} layer="front" /> : null}
    </View>
  );
}

const moving = css.create({
  pop: {
    animationName: popIn,
    animationDuration: '0.55s',
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
  },
  bob: {
    animationName: bob,
    animationDuration: '3.2s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});

const styles = StyleSheet.create({
  fill: { flex: 1, overflow: 'hidden' },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingTop: 10,
  },
  // It pops up from its foot, off the kid below.
  rising: { transformOrigin: '50% 100%' },
  tada: { color: storybook.onGlass, fontSize: 58, lineHeight: 68 },
  stage: { flex: 1, minHeight: 160 },
  cheer: { position: 'absolute', width: cheerWidth, alignItems: 'center' },
  cheerText: { textAlign: 'center' },
  next: { alignItems: 'center', gap: 2, paddingBottom: 14 },
  back: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16 },
  backText: { color: storybook.onGlassQuiet, textDecorationLine: 'underline' },
});
