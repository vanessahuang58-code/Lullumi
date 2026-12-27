import { useController } from '@data-client/react';
import { Pressable, Stack, Text, useReducedMotion } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { findFriend } from '@/crew/friends';
import { stickerArt, stickerFriends, type StickerFriend } from '@/stickers/art';
import { chooseFriend } from '@/stickers/stickers';
import { brand, modeColors } from '@/theme/palette';
import { Image } from '@/ui/Image';

/** Capsules in the machine: one per capsule color. */
const capsuleCount = modeColors.capsules.length;

const machineHeight = 230;
const capsuleSize = 48;
/** How far the claw drops to reach a capsule. */
const dropPx = machineHeight - capsuleSize - 64;

/** Each part of a grab, in milliseconds: slide over, drop, lift. */
const slideMs = 700;
const dropMs = 600;
const liftMs = 700;
/** A spring that settles without a bounce in about `duration` ms. */
const settle = (duration: number) => ({ duration, dampingRatio: 1 });

/** What the machine says, in the book's language. */
export interface ClawWords {
  readonly pickACapsule: string;
  readonly capsule: (number: number) => string;
  readonly won: (friend: string) => string;
}

type Phase =
  | { readonly at: 'ready' }
  | { readonly at: 'grabbing'; readonly slot: number }
  | { readonly at: 'won'; readonly slot: number };

/**
 * The galaxy claw machine: a little game after every finished book. The child
 * taps a capsule, the claw slides over, drops, and lifts it out. Every grab
 * wins: the friend inside is on the child's new sticker. No coins, no tries to run out of.
 */
export function ClawMachine({ words }: { readonly words: ClawWords }) {
  const ctrl = useController();
  const reduced = useReducedMotion();
  const [prizes] = useState(() => someFriends(capsuleCount));
  const [phase, setPhase] = useState<Phase>({ at: 'ready' });
  const [width, setWidth] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const clawX = useSharedValue(0.5);
  const drop = useSharedValue(0);
  const carried = useSharedValue(0);

  const slotX = (slot: number) => (slot + 0.5) / capsuleCount;

  function grab(slot: number) {
    if (phase.at !== 'ready') return;
    const win = () => {
      setPhase({ at: 'won', slot });
      void ctrl.fetch(chooseFriend, prizes[slot]!);
    };
    if (reduced) {
      win();
      return;
    }
    setPhase({ at: 'grabbing', slot });
    clawX.value = withSpring(slotX(slot), settle(slideMs));
    const later = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));
    later(slideMs, () => {
      drop.value = withSpring(1, settle(dropMs));
    });
    later(slideMs + dropMs, () => {
      carried.value = 1;
      drop.value = withSpring(0, settle(liftMs));
    });
    later(slideMs + dropMs + liftMs, win);
  }

  const clawStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: clawX.value * width - 20 }],
  }));
  const stringStyle = useAnimatedStyle(() => ({ height: 16 + drop.value * dropPx }));
  const liftedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: carried.value * (drop.value - 1) * dropPx }],
  }));

  const won = phase.at === 'won' ? prizes[phase.slot] : undefined;
  return (
    <Stack gap="3" align="center" style={styles.full}>
      <Text role="label" style={styles.center}>
        {won ? wonText(won, words) : words.pickACapsule}
      </Text>
      <View
        style={styles.machine}
        onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)}
      >
        <View style={styles.rail} />
        <Animated.View style={[styles.claw, clawStyle]} pointerEvents="none">
          <Animated.View style={[styles.string, stringStyle]} />
          <View style={styles.head} />
          <View style={styles.prongs}>
            <View style={[styles.prong, styles.prongLeft]} />
            <View style={[styles.prong, styles.prongRight]} />
          </View>
        </Animated.View>
        <View style={styles.floor}>
          {prizes.map((prize, slot) => {
            const picked = phase.at !== 'ready' && phase.slot === slot;
            const open = phase.at === 'won' && phase.slot === slot;
            return (
              <Animated.View key={slot} style={[styles.slot, picked && liftedStyle]}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={open ? wonText(prize, words) : words.capsule(slot + 1)}
                  disabled={phase.at !== 'ready'}
                  onPress={() => grab(slot)}
                  style={[
                    styles.capsule,
                    { backgroundColor: modeColors.capsules[slot] },
                    phase.at === 'won' && !open && styles.dim,
                    open && styles.open,
                  ]}
                >
                  {open ? (
                    <Image
                      source={stickerArt[prize][0]}
                      style={styles.friend}
                      contentFit="contain"
                      accessible={false}
                    />
                  ) : (
                    <Text role="headingLg" accessible={false}>
                      ?
                    </Text>
                  )}
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </View>
    </Stack>
  );
}

const wonText = (friend: StickerFriend, words: ClawWords) =>
  words.won(findFriend(friend)?.name ?? '');

/** A different friend for each capsule. */
function someFriends(count: number): readonly StickerFriend[] {
  const left = [...stickerFriends];
  return Array.from({ length: count }, () =>
    left.splice(Math.floor(Math.random() * left.length), 1),
  ).flat();
}

const styles = StyleSheet.create({
  full: { width: '100%' },
  center: { textAlign: 'center' },
  machine: {
    width: '100%',
    maxWidth: 340,
    height: machineHeight,
    borderRadius: 24,
    borderWidth: 4,
    borderColor: brand.honey,
    backgroundColor: brand.night,
    overflow: 'hidden',
  },
  rail: {
    height: 8,
    marginTop: 10,
    marginHorizontal: 12,
    borderRadius: 4,
    backgroundColor: modeColors.clawRail,
  },
  claw: { position: 'absolute', top: 14, left: 0, width: 40, alignItems: 'center' },
  string: { width: 3, backgroundColor: modeColors.clawString },
  head: { width: 28, height: 10, borderRadius: 5, backgroundColor: brand.honey },
  prongs: { flexDirection: 'row', gap: 14 },
  prong: { width: 4, height: 16, borderRadius: 2, backgroundColor: brand.honey },
  prongLeft: { transform: [{ rotate: '20deg' }] },
  prongRight: { transform: [{ rotate: '-20deg' }] },
  floor: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12,
    flexDirection: 'row',
  },
  slot: { flex: 1, alignItems: 'center' },
  capsule: {
    width: capsuleSize,
    height: capsuleSize,
    borderRadius: capsuleSize / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: brand.moonlight,
    boxShadow: `0 0 10px 2px ${brand.starGlow}`,
  },
  friend: { width: 60, height: 60 },
  dim: { opacity: 0.45 },
  open: { backgroundColor: brand.moonlight, borderColor: brand.honey },
});
