import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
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
  mat = true,
}: {
  readonly friend: CrewFriend;
  readonly width: number | `${number}%`;
  readonly delay?: number;
  /** What a tap does besides the hop; without it, a tap only hops. */
  readonly onPress?: () => void;
  /** Do their own move when they appear, not just a hop. */
  readonly showOff?: boolean;
  /** Stand on a glowing halo placemat; off when the page draws one that stays put. */
  readonly mat?: boolean;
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
      {/* A softly glowing halo placemat under their feet; it stays put when they hop. */}
      {mat && <HaloMat />}
      <View>
        {/* A soft shadow on the ground under their feet; it stays put when they hop. */}
        <View style={styles.ground} pointerEvents="none" />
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
      </View>
      {mat && <View style={styles.matRoom} />}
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

/**
 * The oval of soft light a friend stands on (Vanessa, 12-24). Sits at the
 * bottom of its parent, which should be as wide as the friend.
 */
export function HaloMat() {
  return (
    <View style={styles.mat} pointerEvents="none">
      <View style={styles.matHaze} />
      <View style={styles.matDisc} />
      <View style={styles.matCore} />
    </View>
  );
}

const styles = StyleSheet.create({
  origin: {
    transformOrigin: '50% 100%',
    // The friend is cut out along their own outline, so the shadow follows it too.
    filter: 'drop-shadow(0 8px 10px rgba(10, 6, 30, 0.4))',
  },
  // The shadow they cast on the ground (Vanessa, 12-26: "give it a shadow even
  // to look more realistic"): a dark oval centred on the line their feet stand on.
  ground: {
    position: 'absolute',
    bottom: '-3.75%',
    left: '18%',
    right: '18%',
    aspectRatio: 6,
    borderRadius: '50%',
    backgroundColor: 'rgba(10, 6, 30, 0.5)',
    filter: 'blur(7px)',
  },
  picture: { width: '100%', aspectRatio: 3 / 4 },
  // The placemat is an oval of light: a soft haze, a glassy disc with a bright
  // rim and a glowing middle.
  mat: {
    position: 'absolute',
    bottom: 0,
    left: '2%',
    right: '2%',
    aspectRatio: 3.6,
  },
  matHaze: {
    position: 'absolute',
    top: '-10%',
    bottom: '-10%',
    left: 0,
    right: 0,
    borderRadius: '50%',
    backgroundColor: 'rgba(120, 214, 255, 0.45)',
    filter: 'blur(14px)',
  },
  matDisc: {
    position: 'absolute',
    top: '8%',
    bottom: '8%',
    left: '7%',
    right: '7%',
    borderRadius: '50%',
    borderWidth: 1,
    borderColor: 'rgba(235, 252, 255, 0.95)',
    backgroundColor: 'rgba(110, 210, 255, 0.28)',
    boxShadow: '0 0 18px 6px rgba(120, 220, 255, 0.6), inset 0 0 12px 3px rgba(200, 245, 255, 0.7)',
  },
  matCore: {
    position: 'absolute',
    top: '22%',
    bottom: '22%',
    left: '18%',
    right: '18%',
    borderRadius: '50%',
    backgroundColor: 'rgba(225, 250, 255, 0.8)',
    filter: 'blur(9px)',
  },
  // Room under the picture so the placemat sits round their feet.
  matRoom: { width: '100%', aspectRatio: 10 },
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
