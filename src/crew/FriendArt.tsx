import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { crewPictures, type CrewFriend } from './friends';

/** One little hop: up, a squish as they land, and sit back down. */
const hop = css.keyframes({
  '0%': { transform: [{ translateY: 0 }] },
  '35%': { transform: [{ translateY: -18 }, { scaleX: 0.97 }, { scaleY: 1.04 }] },
  '65%': { transform: [{ translateY: 0 }, { scaleX: 1.04 }, { scaleY: 0.96 }] },
  '82%': { transform: [{ translateY: -4 }] },
  '100%': { transform: [{ translateY: 0 }] },
});
const motion = css.create({
  hop: { animationName: hop, animationDuration: '0.8s', animationTimingFunction: 'ease-out' },
});

/**
 * A friend in their cloud alcove, `width` wide. They hop once when they appear
 * (after `delay` seconds, so a row of friends hops in a wave), then sit still;
 * a tap makes them hop again (and does `onPress`, if given). No hops when the
 * device asks for less motion.
 */
export function FriendArt({
  friend,
  width,
  delay = 0,
  onPress,
}: {
  readonly friend: CrewFriend;
  readonly width: number | `${number}%`;
  readonly delay?: number;
  /** What a tap does besides the hop; without it, a tap only hops. */
  readonly onPress?: () => void;
}) {
  const reduced = useReducedMotion();
  const [taps, setTaps] = useState(0);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        onPress
          ? `Meet ${friend.name} the ${friend.animal.toLowerCase()}`
          : `Make ${friend.name} hop`
      }
      onPress={() => {
        setTaps((n) => n + 1);
        onPress?.();
      }}
      style={{ width }}
    >
      {/* A new key remounts the picture, which plays the hop again. */}
      <Animated.View
        key={taps}
        style={[
          styles.origin,
          !reduced && motion.hop,
          !reduced && { animationDelay: `${taps ? 0 : delay}s` },
        ]}
      >
        <Image
          source={crewPictures[friend.id]}
          style={styles.picture}
          contentFit="cover"
          contentPosition="center"
          accessible={false}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  origin: { transformOrigin: '50% 100%' },
  picture: { width: '100%', aspectRatio: 3 / 4, borderRadius: 18 },
});
