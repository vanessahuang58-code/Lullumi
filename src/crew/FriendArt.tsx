import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import Animated, { css } from 'react-native-reanimated';

import { crewPictures, type CrewFriend } from './friends';
import { hasLowPoly, LowPolyFriend } from './LowPolyFriend';

/** One little hop: up, a squish as they land, and sit back down. */
const hop = css.keyframes({
  '0%': { transform: [{ translateY: 0 }] },
  '35%': { transform: [{ translateY: -28 }, { scaleX: 0.97 }, { scaleY: 1.04 }] },
  '65%': { transform: [{ translateY: 0 }, { scaleX: 1.05 }, { scaleY: 0.95 }] },
  '82%': { transform: [{ translateY: -5 }] },
  '100%': { transform: [{ translateY: 0 }] },
});
const motion = css.create({
  hop: { animationName: hop, animationDuration: '0.8s', animationTimingFunction: 'ease-out' },
});

/**
 * A friend's picture, `height` tall: the low-poly painting where we have one,
 * otherwise their drawn portrait. They hop once when they appear (after `delay`
 * seconds, so friends side by side take turns), then sit still; a tap makes them
 * hop again. No hops when the device asks for less motion.
 */
export function FriendArt({
  friend,
  height,
  delay = 0,
}: {
  readonly friend: CrewFriend;
  readonly height: number;
  readonly delay?: number;
}) {
  const reduced = useReducedMotion();
  // Each tap remounts the picture, which plays the hop again.
  const [hops, setHops] = useState(0);
  const art = hasLowPoly(friend.id) ? (
    <LowPolyFriend id={friend.id} height={height} />
  ) : (
    <Image
      source={crewPictures[friend.id]}
      style={{ width: height, height, borderRadius: height / 2 }}
      accessible={false}
    />
  );
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Make ${friend.name} hop`}
      onPress={() => setHops((n) => n + 1)}
    >
      <Animated.View
        key={hops}
        style={[
          { transformOrigin: '50% 100%' },
          !reduced && motion.hop,
          !reduced && { animationDelay: `${hops ? 0 : delay}s` },
        ]}
      >
        {art}
      </Animated.View>
    </Pressable>
  );
}
