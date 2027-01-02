import { useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter, type Href } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import rays from '@/assets/dashboard/rays.webp';
import { GoalCard } from '@/goals/GoalCard';
import { goalInfo, goalsNow, nextGoal } from '@/goals/goalInfo';
import { getGoals, weekOf } from '@/goals/goals';
import { useClock } from '@/modes/useMode';
import { hush } from '@/reading/speech';
import { brand, playful, quill, reward } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Livens } from '@/ui/Livens';
import { SparkButton, SparkLink } from '@/ui/SparkLink';

import { afloat } from './afloat';
import { useEscape } from '@/ui/useEscape';

import { GoalScroll } from './GoalScroll';

/** The goal the child is going for; none once they reached them all. */
function useMyGoal() {
  const goals = useSuspense(getGoals);
  const week = useClock(weekOf);
  return nextGoal(goalsNow(goals, week), goals.picked);
}

/**
 * The little box the child's goal waits in: light streams out of it and it
 * shakes now and then, as if about to burst (Vanessa, 12-29).
 */
export function GoalBox({
  snug,
  onOpen,
}: {
  /** For the narrowest phones, where the corners leave little room. */
  readonly snug: boolean;
  readonly onOpen: () => void;
}) {
  const still = useReducedMotion();
  const next = useMyGoal();
  return (
    <Animated.View style={next && !still && motion.shaking}>
      <Animated.View
        pointerEvents="none"
        style={[styles.light, !still && motion.swelling]}
        testID="goal-light"
      >
        <Animated.View style={[StyleSheet.absoluteFill, !still && motion.turning]}>
          <Image source={rays} accessible={false} style={StyleSheet.absoluteFill} />
        </Animated.View>
      </Animated.View>
      <Livens round={24}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={next ? `My goals. Next: ${next.title}` : 'My goals'}
          onPress={onOpen}
          style={[styles.box, snug && styles.snug]}
        >
          <Text style={styles.target} accessible={false}>
            🎯
          </Text>
          <Text style={[styles.title, snug && styles.snugTitle]} numberOfLines={1}>
            My goals
          </Text>
        </Pressable>
      </Livens>
    </Animated.View>
  );
}

/** The box burst open: the goal, over the whole planet. */
export function OpenGoal({ onClose }: { readonly onClose: () => void }) {
  const still = useReducedMotion();
  const router = useRouter();
  const next = useMyGoal();
  const go = next && (goalInfo[next.goal].href as Href);
  const { toCheer } = useSuspense(getGoals);
  // A goal just reached is checked off on the scroll, before anything else.
  const [all, setAll] = useState(false);
  if (!all && toCheer.length > 0) setAll(true);
  const toGoal = () => {
    hush();
    if (go) router.navigate(go);
  };
  const toAll = () => setAll(true);
  useEscape(onClose);
  // A goal still being read stops with the box.
  useEffect(() => hush, []);
  if (all) return <GoalScroll onClose={onClose} />;
  return (
    <View style={styles.over} accessibilityViewIsModal>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close my goal"
        onPress={onClose}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View pointerEvents="none" style={[styles.burst, !still && motion.bursting]}>
        <Animated.View style={[StyleSheet.absoluteFill, !still && motion.turning]}>
          <Image source={rays} accessible={false} style={StyleSheet.absoluteFill} />
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.card, !still && motion.popping]}>
        <Text accessibilityRole="header" aria-level={1} style={styles.heading}>
          {next ? 'My goal' : 'You reached them all!'}
        </Text>
        {next && go && (
          <Roomy onPress={toGoal}>
            <Animated.View style={!still && motion.jiggling}>
              <Animated.View
                pointerEvents="none"
                style={[styles.shine, !still && motion.shining]}
              />
              <GoalCard family={quill} now={next} on onPick={toGoal} />
            </Animated.View>
          </Roomy>
        )}
        <View style={styles.row}>
          {next && go && (
            <Roomy onPress={toGoal} style={styles.half}>
              <SparkLink family={quill} half href={go}>
                {goalInfo[next.goal].go}
              </SparkLink>
            </Roomy>
          )}
          <Roomy onPress={toAll} style={styles.half}>
            <SparkButton family={quill} half gold onPress={toAll}>
              All my goals
            </SparkButton>
          </Roomy>
        </View>
      </Animated.View>
    </View>
  );
}

/**
 * Forgives a near miss: a tap just beside what is inside counts as a tap on
 * it, instead of closing the box (Vanessa, 2027-01-01).
 */
function Roomy({
  onPress,
  style,
  children,
}: {
  readonly onPress: () => void;
  readonly style?: ViewStyle;
  readonly children: ReactNode;
}) {
  return (
    <View style={style}>
      <Pressable
        accessibilityElementsHidden
        aria-hidden
        tabIndex={-1}
        onPress={onPress}
        style={styles.room}
      />
      {children}
    </View>
  );
}

/** Between the goal and its buttons. The room around each meets its neighbour's halfway. */
const gap = 20;
const lightSize = 210;
const styles = StyleSheet.create({
  light: {
    position: 'absolute',
    width: lightSize,
    height: lightSize,
    left: '50%',
    top: '50%',
    marginLeft: -lightSize / 2,
    marginTop: -lightSize / 2,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 48,
    paddingHorizontal: 12,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: reward.wonPaper,
    backgroundImage: reward.gold,
    boxShadow: `0 0 18px 5px ${reward.wonGlow}`,
  },
  snug: { gap: 2, paddingHorizontal: 7 },
  target: { fontSize: 22, lineHeight: 30 },
  title: {
    fontFamily: playful,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: 700,
    color: reward.titleEdge,
  },
  snugTitle: { fontSize: 14 },
  over: {
    ...StyleSheet.absoluteFill,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: 'rgba(20, 12, 70, 0.55)',
  },
  burst: { position: 'absolute', width: 900, height: 900 },
  card: { gap, width: '100%', maxWidth: 460 },
  // Brighter than the card's own light, so the goal is what a child looks at (Vanessa, 12-29).
  shine: {
    ...StyleSheet.absoluteFill,
    borderRadius: 26,
    opacity: 0.7,
    boxShadow: '0 0 20px 7px #fff3c4, 0 0 64px 22px rgba(255, 205, 96, 0.8)',
  },
  heading: {
    fontFamily: quill,
    fontSize: 42,
    lineHeight: 52,
    fontWeight: 700,
    textAlign: 'center',
    color: brand.moonlight,
  },
  room: { position: 'absolute', top: -gap / 2, right: -gap / 2, bottom: -gap / 2, left: -gap / 2 },
  row: { flexDirection: 'row', justifyContent: 'center', gap },
  half: { flex: 1, maxWidth: 220 },
});

const tilt = (deg: number, scale = 1) => ({
  transform: [{ rotate: `${deg}deg` }, { scale }],
});
const motion = css.create({
  // Still for most of its five seconds, so it asks for a look without nagging.
  shaking: {
    animationName: css.keyframes({
      '0%': tilt(0),
      '78%': tilt(0),
      '81%': tilt(-3, 1.03),
      '84%': tilt(3, 1.05),
      '87%': tilt(-3.5, 1.06),
      '90%': tilt(3.5, 1.07),
      '93%': tilt(-2, 1.05),
      '96%': tilt(1.5, 1.02),
      '100%': tilt(0),
    }),
    animationDuration: '5s',
    animationIterationCount: 'infinite',
  },
  swelling: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { opacity: 0.7, transform: [{ scale: 0.88 }] },
      '100%': { opacity: 1, transform: [{ scale: 1.1 }] },
    }),
    animationDuration: '1.6s',
  },
  turning: {
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '0deg' }] },
      '100%': { transform: [{ rotate: '360deg' }] },
    }),
    animationDuration: '24s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'linear',
  },
  bursting: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 0.1 }] },
      '35%': { opacity: 1, transform: [{ scale: 1.15 }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }] },
    }),
    animationDuration: '0.8s',
    animationTimingFunction: 'ease-out',
  },
  // Once, as the box lands.
  jiggling: {
    animationName: css.keyframes({
      '0%': tilt(0),
      '18%': tilt(-2.2, 1.03),
      '36%': tilt(2.2, 1.045),
      '54%': tilt(-1.6, 1.035),
      '72%': tilt(1, 1.02),
      '100%': tilt(0),
    }),
    animationDuration: '0.8s',
    animationDelay: '0.45s',
  },
  shining: {
    animationName: css.keyframes({
      '0%': { opacity: 0 },
      '45%': { opacity: 1 },
      '100%': { opacity: 0.7 },
    }),
    animationDuration: '1.3s',
    animationDelay: '0.3s',
    animationFillMode: 'backwards',
  },
  popping: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ translateY: 220 }, { scale: 0.2 }] },
      '100%': { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
    }),
    animationDuration: '0.5s',
    animationTimingFunction: cubicBezier(0.3, 1.4, 0.5, 1),
  },
});
