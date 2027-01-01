import { useController, useSuspense } from '@data-client/react';
import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useRouter, type Href } from 'expo-router';
import { Fragment, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import paper from '@/assets/dashboard/scroll/paper.webp';
import roller from '@/assets/dashboard/scroll/roller.webp';
import { useSoundsOff } from '@/crew/sounds';
import { goalInfo, goalNow, goalTabs, type GoalNow } from '@/goals/goalInfo';
import { getGoals, pickGoal, weekOf, type GoalId } from '@/goals/goals';
import { goalSound, goalWords, winWords } from '@/goals/goalVoice';
import { useClock } from '@/modes/useMode';
import { hush, say } from '@/reading/speech';
import { quill } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Livens } from '@/ui/Livens';
import { ReadToMe } from '@/ui/ReadToMe';
import { StarIcon } from '@/ui/StarIcon';

import { goalPictures } from './goalPictures';

/**
 * The child's goals of now on an old scroll in front of everything: two or
 * three, each with a picture and a line between them. A kid's voice reads the
 * top one by itself, and each has a small button to hear it (Vanessa, 12-29).
 * Tapping one goes to do it.
 */
export function GoalScroll({
  next,
  onClose,
}: {
  /** The goal the child is going for; none once they reached them all. */
  readonly next: GoalId | undefined;
  readonly onClose: () => void;
}) {
  const still = useReducedMotion();
  const window = useWindowDimensions();
  /** How many of the scroll's three pictures are here; its words wait for them. */
  const [here, setHere] = useState(0);
  const arrive = () => setHere((n) => n + 1);
  const ready = here >= 3;
  useEffect(() => {
    const late = setTimeout(() => setHere(3), 3000);
    return () => clearTimeout(late);
  }, []);
  const goals = useSuspense(getGoals);
  const week = useClock(weekOf);
  const tab = goalTabs.find(({ goals: ids }) => next && ids.includes(next)) ?? goalTabs.at(-1)!;
  const list = tab.goals.map((goal) => goalNow(goals, goal, week));
  // The one on top as the scroll opens, past any that are done.
  const [top] = useState(() => list.find(({ done }) => !done));
  const soundsOff = useSoundsOff();
  useEffect(() => {
    if (top === undefined || soundsOff) return;
    return say(goalWords(top), { sound: goalSound(top) });
  }, [top, soundsOff]);
  // Any goal still being read stops with the scroll.
  useEffect(() => hush, []);
  // Three goals make it a fifth taller than it is wide, and all of it should show.
  const width = Math.min(window.width - 12, 720, Math.max(300, window.height * 0.8));
  const rod = width * rodShape;
  return (
    <View style={styles.over} accessibilityViewIsModal>
      <Pressable
        accessibilityElementsHidden
        aria-hidden
        tabIndex={-1}
        onPress={onClose}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        style={styles.scroller}
        contentContainerStyle={styles.middle}
        pointerEvents="box-none"
      >
        <Animated.View style={[{ width }, ready ? !still && motion.dropping : styles.waiting]}>
          <Rod width={width} onHere={arrive} />
          <Animated.View
            style={[
              styles.sheet,
              { width: width * 0.784, marginVertical: rod * -0.42 },
              ready && !still && motion.unrolling,
            ]}
          >
            <Image
              source={paper}
              onLoad={arrive}
              accessible={false}
              contentFit="fill"
              style={StyleSheet.absoluteFill}
            />
            <View style={{ paddingVertical: rod * 0.5, paddingHorizontal: width * 0.035 }}>
              <Text
                accessibilityRole="header"
                aria-level={1}
                style={[styles.title, { fontSize: width * 0.075, lineHeight: width * 0.1 }]}
              >
                My Goals
              </Text>
              {list.map((now, i) => (
                <Fragment key={now.goal}>
                  {i > 0 && <Line />}
                  <GoalRow now={now} size={width} />
                </Fragment>
              ))}
            </View>
          </Animated.View>
          <Rod width={width} onHere={arrive} />
          <View style={[styles.close, { top: rod * 0.86, right: width * 0.075 }]}>
            <Livens round={24}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close my goals"
                onPress={onClose}
                style={styles.x}
              >
                <Text style={styles.xWord}>✕</Text>
              </Pressable>
            </Livens>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function GoalRow({ now, size }: { readonly now: GoalNow; readonly size: number }) {
  const ctrl = useController();
  const router = useRouter();
  const { goal, title, at, of, done, gives } = now;
  const picture = size * 0.165;
  const win = winWords(now);
  const go = () => {
    hush();
    void ctrl.fetch(pickGoal, goal);
    router.push(goalInfo[goal].href as Href);
  };
  return (
    <View style={styles.goal}>
      <View style={styles.words}>
        <Livens round={18} grow={1.02} light="#f2b03c">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${title}. ${win}. ${at} of ${of} done`}
            disabled={done}
            onPress={go}
            style={[styles.row, { gap: size * 0.03, paddingVertical: size * 0.016 }]}
          >
            <View style={[styles.frame, { borderRadius: picture }]}>
              <Image
                source={goalPictures[goal]}
                accessible={false}
                style={{ width: picture, height: picture, borderRadius: picture / 2 }}
              />
            </View>
            <View style={styles.words}>
              <Text
                style={[
                  styles.ink,
                  { fontSize: Math.max(19, size * 0.046), lineHeight: Math.max(22, size * 0.054) },
                ]}
              >
                {title}
              </Text>
              <View style={styles.win}>
                {done || gives === 'star' ? (
                  <StarIcon size={22} />
                ) : (
                  <Text style={styles.gift}>🎁</Text>
                )}
                <Text style={[styles.ink, styles.small, { fontSize: Math.max(16, size * 0.032) }]}>
                  {of > 1 && !done ? `${win}: ${at}\u00a0of\u00a0${of}` : win}
                </Text>
              </View>
            </View>
          </Pressable>
        </Livens>
      </View>
      <View>
        <ReadToMe
          size="tiny"
          text={goalWords(now)}
          sound={goalSound(now)}
          label={`Read this goal out loud: ${title}`}
        />
      </View>
    </View>
  );
}

/** One of the scroll's two rods, with golden ends of stars and moons. */
function Rod({ width, onHere }: { readonly width: number; readonly onHere: () => void }) {
  return (
    <Image
      source={roller}
      onLoad={onHere}
      accessible={false}
      style={[styles.rod, { width, height: width * rodShape }]}
    />
  );
}

/** A line of ink between two goals, with a star on it. */
function Line() {
  return (
    <View style={styles.line}>
      <View
        style={[styles.stroke, { backgroundImage: `linear-gradient(90deg, transparent, ${ink})` }]}
      />
      <Text accessible={false} style={styles.star}>
        ✦
      </Text>
      <View
        style={[styles.stroke, { backgroundImage: `linear-gradient(270deg, transparent, ${ink})` }]}
      />
    </View>
  );
}

/** How tall a rod is, for one 1 wide. */
const rodShape = 230 / 1200;
const ink = '#5a2d16';

const styles = StyleSheet.create({
  over: { ...StyleSheet.absoluteFill, zIndex: 2, backgroundColor: 'rgba(20, 12, 70, 0.6)' },
  waiting: { opacity: 0 },
  scroller: { flex: 1 },
  middle: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 6 },
  rod: { zIndex: 1 },
  sheet: { alignSelf: 'center', overflow: 'hidden' },
  title: { fontFamily: quill, textAlign: 'center', color: ink },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 },
  frame: { borderWidth: 3, borderColor: '#d9982f', boxShadow: '0 2px 8px rgba(90, 45, 22, 0.45)' },
  words: { flex: 1, gap: 2 },
  ink: { fontFamily: quill, color: ink },
  win: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  small: { lineHeight: 26, flexShrink: 1 },
  gift: { fontSize: 19, lineHeight: 26 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8 },
  stroke: { flex: 1, height: 2 },
  star: { color: ink, fontSize: 14, lineHeight: 18 },
  close: { position: 'absolute', zIndex: 2 },
  x: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff3cf',
    backgroundImage: 'linear-gradient(180deg, #8a5cff, #5a35c8)',
  },
  xWord: { color: '#ffffff', fontSize: 20, lineHeight: 26, fontWeight: 700 },
});

const motion = css.create({
  dropping: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ translateY: -60 }, { scale: 0.8 }] },
      '100%': { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
    }),
    animationDuration: '0.4s',
    animationTimingFunction: cubicBezier(0.3, 1.3, 0.5, 1),
  },
  unrolling: {
    animationName: css.keyframes({ '0%': { maxHeight: 60 }, '100%': { maxHeight: 900 } }),
    animationDuration: '1.1s',
    animationDelay: '0.25s',
    animationFillMode: 'backwards',
    animationTimingFunction: 'ease-in-out',
  },
});
