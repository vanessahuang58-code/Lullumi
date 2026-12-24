import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { crewPictures, type CrewFriend } from './friends';
import { animalMove, moves } from './moves';
import { playFriendSound } from './sounds';

/** The sound word fades in above the friend, then away. */
const pop = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateY: 6 }, { scale: 0.7 }] },
  '20%': { opacity: 1, transform: [{ translateY: 0 }, { scale: 1.05 }] },
  '75%': { opacity: 1, transform: [{ translateY: -2 }, { scale: 1 }] },
  '100%': { opacity: 0, transform: [{ translateY: -8 }, { scale: 1 }] },
});
const bubbleMotion = css.create({
  pop: {
    animationName: pop,
    animationDuration: '1.6s',
    animationTimingFunction: 'ease-out',
    animationFillMode: 'forwards',
  },
});

/**
 * A friend in their cloud alcove, `width` wide. They hop once when they appear
 * (after `delay` seconds, so a row of friends hops in a wave), or do their own
 * move if `showOff`, then sit still. A tap plays their own move (the wolf
 * swishes, the eagle flaps), pops up their sound word, and does `onPress`, if
 * given. No moving when the device asks for less motion.
 */
export function FriendArt({
  friend,
  width,
  delay = 0,
  onPress,
  showOff = false,
}: {
  readonly friend: CrewFriend;
  readonly width: number | `${number}%`;
  readonly delay?: number;
  /** What a tap does besides the hop; without it, a tap only hops. */
  readonly onPress?: () => void;
  /** Do their own move when they appear, not just a hop. */
  readonly showOff?: boolean;
}) {
  const reduced = useReducedMotion();
  const [taps, setTaps] = useState(0);
  const { move, says } = animalMove(friend.animal);
  const firstMove = showOff ? move : 'hop';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        onPress
          ? `Meet ${friend.name} the ${friend.animal.toLowerCase()}`
          : `Tap ${friend.name} to say hi`
      }
      onPress={() => {
        setTaps((n) => n + 1);
        playFriendSound(friend.id);
        onPress?.();
      }}
      style={{ width }}
    >
      {/* A soft shadow on the ground under their feet; it stays put when they hop. */}
      <View style={styles.ground} />
      {/* A new key remounts the picture, which plays the move again. */}
      <Animated.View
        key={taps}
        style={[
          styles.origin,
          !reduced && moves[taps ? move : firstMove],
          !reduced && { animationDelay: `${taps ? 0 : delay}s` },
        ]}
      >
        <Image
          source={crewPictures[friend.id]}
          style={styles.picture}
          contentFit="contain"
          contentPosition="bottom"
          accessible={false}
        />
      </Animated.View>
      {taps > 0 && (
        <Animated.View
          key={`says-${taps}`}
          style={[styles.bubble, !reduced && bubbleMotion.pop]}
          pointerEvents="none"
        >
          <Text style={styles.says}>{says}</Text>
        </Animated.View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  origin: {
    transformOrigin: '50% 100%',
    // The friend is cut out along their own outline, so the shadow follows it too.
    filter: 'drop-shadow(0 6px 6px rgba(10, 6, 30, 0.35))',
  },
  picture: { width: '100%', aspectRatio: 3 / 4 },
  ground: {
    position: 'absolute',
    bottom: -6,
    left: '18%',
    right: '18%',
    height: 14,
    borderRadius: 999,
    backgroundColor: 'rgba(10, 6, 30, 0.28)',
    filter: 'blur(4px)',
  },
  bubble: {
    position: 'absolute',
    top: -10,
    alignSelf: 'center',
    backgroundColor: '#fffaf0',
    borderColor: '#8a5f36',
    borderWidth: 2,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 3,
    boxShadow: '0 3px 6px rgba(10, 6, 30, 0.35)',
  },
  says: { color: '#3b2160', fontWeight: '800', fontSize: 15 },
});
