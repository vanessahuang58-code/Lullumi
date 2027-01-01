import { Button, Pressable, useReducedMotion } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { GiftBox } from '@/prizes/MysteryPrize';
import { PrizeShelf, usePrizeWaiting } from '@/prizes/PrizeShelf';
import { reward } from '@/theme/palette';
import { buttonGlow } from '@/ui/buttonGlow';
import { Livens } from '@/ui/Livens';

import { afloat } from './afloat';
import type { Scene } from './arch';

/** How wide and tall the drawn present is. */
const box = { width: 88, height: 116 };

/** A present that waits beside the child, so it never hides them: a tap opens the mystery boxes. */
export function Present({ scene }: { readonly scene: Scene }) {
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);
  const waiting = usePrizeWaiting();
  // Opening the last one leaves the prize on show until the child goes back.
  if (!waiting && !open) return null;
  if (open)
    return (
      <View style={styles.over}>
        <View style={styles.card}>
          <PrizeShelf />
          <Button
            tone="accent"
            variant="solid"
            style={[buttonGlow.bright, styles.back]}
            onPress={() => setOpen(false)}
          >
            Back to my planet
          </Button>
        </View>
      </View>
    );
  const { child, feet } = scene;
  const scale = (child * 0.27) / box.height;
  return (
    <Animated.View
      style={[
        styles.spot,
        {
          width: box.width * scale,
          height: box.height * scale,
          left: Math.max(6, feet.x - child * 0.74),
          top: feet.y - box.height * scale,
        },
        !still && motion.hopping,
      ]}
    >
      <Livens round={20} style={StyleSheet.absoluteFill}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open my present"
          onPress={() => setOpen(true)}
          style={styles.button}
        >
          <View style={{ transformOrigin: 'top left', transform: [{ scale }], ...box }}>
            <GiftBox index={2} />
          </View>
        </Pressable>
      </Livens>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  spot: { position: 'absolute' },
  button: { flex: 1, borderRadius: 20, boxShadow: `0 0 34px 8px ${reward.star}` },
  over: {
    ...StyleSheet.absoluteFill,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: 'rgba(20, 12, 70, 0.55)',
  },
  back: { alignSelf: 'center' },
  card: { gap: 14, alignItems: 'center', maxWidth: 520 },
});

const motion = css.create({
  hopping: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 0 }] },
      '100%': { transform: [{ translateY: -7 }] },
    }),
    animationDuration: '1.6s',
  },
});
