import { useReducedMotion } from '@reactive/silk-native';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import check from '@/assets/goals/check.svg';
import { reward } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Twinkle } from '@/ui/Twinkle';

/** When each part begins, in ms: the check mark, the crumbling, and the goals under it moving up. */
const beats = { check: 1500, crumble: 3100, close: 4500, gone: 5200 } as const;

/** How many pieces a goal crumbles into. */
const across = 14;
const down = 4;

/** A number from 0 to 1 that is always the same for a piece, so pieces scatter unevenly. */
const uneven = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * A goal the child just reached: it gets a check mark, crumbles into golden
 * dust from left to right, and what is under it moves up (Vanessa, 12-29).
 */
export function GoalDone({
  ready,
  onGone,
  children,
}: {
  /** Whether the child can see it yet; it waits until then. */
  readonly ready: boolean;
  readonly onGone: () => void;
  readonly children: ReactNode;
}) {
  const still = useReducedMotion();
  const [size, setSize] = useState<{ readonly width: number; readonly height: number }>();
  const [beat, setBeat] = useState<'wait' | 'check' | 'crumble' | 'close'>('wait');
  useEffect(() => {
    if (!ready) return;
    // Once the check mark shows, the child has seen it: closing early doesn't bring it back.
    let seen = false;
    const gone = () => {
      seen = false;
      onGone();
    };
    const timers = [
      setTimeout(() => {
        seen = true;
        setBeat('check');
      }, beats.check),
      setTimeout(() => setBeat('crumble'), beats.crumble),
      setTimeout(() => setBeat('close'), beats.close),
      setTimeout(gone, beats.gone),
    ];
    return () => {
      timers.forEach(clearTimeout);
      if (seen) gone();
    };
    // Once for each goal, whatever the parent passes later.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  const checked = beat !== 'wait';
  const crumbling = beat === 'crumble' || beat === 'close';
  const whole = (
    <View>
      <View style={styles.beside}>{children}</View>
      {checked && (
        <Animated.View pointerEvents="none" style={[styles.check, !still && motion.stamping]}>
          <Image source={check} accessible={false} style={StyleSheet.absoluteFill} />
        </Animated.View>
      )}
    </View>
  );
  return (
    <Animated.View
      style={[
        !still && motion.closing,
        crumbling && size && { height: beat === 'close' ? 0 : size.height },
      ]}
    >
      <View
        onLayout={({ nativeEvent: { layout } }) => {
          if (!crumbling) setSize({ width: layout.width, height: layout.height });
        }}
        style={crumbling && !still && styles.hidden}
      >
        <Animated.View style={still && [motion.fading, crumbling && { opacity: 0 }]}>
          {whole}
        </Animated.View>
      </View>
      {/* Laid out behind the goal from the check mark on, so its pictures are there when it crumbles. */}
      {checked && !still && size && (
        <View
          pointerEvents="none"
          accessibilityElementsHidden
          aria-hidden
          importantForAccessibility="no-hide-descendants"
          style={[StyleSheet.absoluteFill, { height: size.height }, !crumbling && styles.hidden]}
        >
          {pieces(size).map(({ left, top, width, height, n, col }) => (
            <Animated.View
              key={n}
              style={[
                styles.piece,
                { left, top, width, height },
                crumbling && [
                  blowing[n % blowing.length],
                  { animationDelay: `${Math.round(col * 38 + uneven(n) * 170)}ms` },
                ],
              ]}
            >
              <View style={{ position: 'absolute', left: -left, top: -top, width: size.width }}>
                {whole}
              </View>
            </Animated.View>
          ))}
          {Array.from({ length: 22 }, (_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.spark,
                { left: `${(i / 22) * 100}%`, top: `${15 + uneven(i + 40) * 70}%` },
                crumbling && [
                  motion.sparkling,
                  { animationDelay: `${Math.round((i / 22) * 620 + uneven(i) * 120)}ms` },
                ],
              ]}
            >
              <Twinkle
                light={i % 3 ? 'star' : 'spark'}
                size={18 + uneven(i + 7) * 26}
                seconds={1}
                wait={0}
                still
                style={styles.middle}
              />
            </Animated.View>
          ))}
        </View>
      )}
    </Animated.View>
  );
}

function pieces({ width, height }: { readonly width: number; readonly height: number }) {
  const [w, h] = [width / across, height / down];
  return Array.from({ length: across * down }, (_, n) => {
    const col = n % across;
    return { n, col, left: col * w, top: Math.floor(n / across) * h, width: w, height: h };
  });
}

const styles = StyleSheet.create({
  /** Room for the check mark, so it never covers the words. */
  beside: { paddingRight: 60 },
  check: {
    position: 'absolute',
    right: 4,
    top: '50%',
    width: 58,
    height: 58,
    marginTop: -29,
    borderRadius: 29,
    boxShadow: `0 0 18px 6px ${reward.wonGlow}`,
  },
  hidden: { opacity: 0 },
  piece: { position: 'absolute', overflow: 'hidden' },
  spark: { position: 'absolute', width: 1, height: 1, opacity: 0 },
  middle: { left: 0, top: 0 },
});

/** Eight ways a piece drifts off: up and to the right, getting smaller, like dust in a breeze. */
const blowing = Object.values(
  css.create(
    Object.fromEntries(
      Array.from({ length: 8 }, (_, i) => [
        `way${i}`,
        {
          animationName: css.keyframes({
            '0%': {
              opacity: 1,
              transform: [{ translateX: 0 }, { translateY: 0 }, { rotate: '0deg' }, { scale: 1 }],
            },
            '25%': {
              opacity: 1,
              transform: [
                { translateX: 3 + uneven(i) * 8 },
                { translateY: (uneven(i + 9) - 0.6) * 12 },
                { rotate: `${(uneven(i + 3) - 0.5) * 50}deg` },
                { scale: 0.72 },
              ],
            },
            '100%': {
              opacity: 0,
              transform: [
                { translateX: 40 + uneven(i + 5) * 80 },
                { translateY: -20 - uneven(i + 11) * 80 },
                { rotate: `${(uneven(i + 3) - 0.5) * 320}deg` },
                { scale: 0.08 },
              ],
            },
          }),
          animationDuration: '0.85s',
          animationFillMode: 'both',
          animationTimingFunction: 'ease-in',
        } as const,
      ]),
    ),
  ),
);

const motion = css.create({
  stamping: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 2.6 }, { rotate: '-25deg' }] },
      '55%': { opacity: 1, transform: [{ scale: 0.86 }, { rotate: '4deg' }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }, { rotate: '0deg' }] },
    }),
    animationDuration: '0.5s',
    animationTimingFunction: cubicBezier(0.3, 1.2, 0.5, 1),
  },
  sparkling: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ translateY: 0 }, { scale: 0.3 }] },
      '35%': { opacity: 1, transform: [{ translateY: -10 }, { scale: 1.1 }] },
      '100%': { opacity: 0, transform: [{ translateY: -52 }, { scale: 0.2 }] },
    }),
    animationDuration: '1s',
    animationTimingFunction: 'ease-out',
  },
  closing: {
    transitionProperty: 'height',
    transitionDuration: '0.6s',
    transitionTimingFunction: 'ease-in-out',
  },
  fading: { transitionProperty: 'opacity', transitionDuration: '0.8s' },
});
