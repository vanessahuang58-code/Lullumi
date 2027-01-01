import { Pressable, Text, useReducedMotion } from '@reactive/silk-native';
import { useEffect, useLayoutEffect, useState, type ComponentRef, type RefObject } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import arrowPicture from '@/assets/dashboard/tip-arrow.svg';
import { crewPictures, findFriend, mainIds } from '@/crew/friends';
import { mainRoles } from '@/crew/roles';
import type { TimeOfDay } from '@/modes/time';
import { hush } from '@/reading/speech';
import { brand, playful, reward } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { ownGlow } from '@/ui/glowMarks';
import { ReadToMe } from '@/ui/ReadToMe';
import { useEscape } from '@/ui/useEscape';

import { afloat } from './afloat';
import type { Scene } from './arch';
import {
  arrow,
  boxIn,
  isMeasured,
  layTip,
  measuredTargets,
  onScreen,
  tips,
  type Box,
  type MeasuredTarget,
} from './tipList';

/**
 * A first visit's tour of the dashboard: everything goes dim but one thing, and
 * an arrow says in a few words what it does. A tap anywhere shows the next
 * (Vanessa, 12-29).
 */
export function Tips({
  scene,
  time,
  measured,
  onDone,
}: {
  readonly scene: Scene;
  readonly time: TimeOfDay;
  /** What stands where the page puts it, instead of in the scene. */
  readonly measured: Readonly<Record<MeasuredTarget, RefObject<ComponentRef<typeof View> | null>>>;
  readonly onDone: () => void;
}) {
  const still = useReducedMotion();
  const screen = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const { at, say } = tips[index]!;
  const [found, setFound] = useState<Partial<Record<MeasuredTarget, Box>>>({});
  // From the start, so the light is never without a place, and again once a tip gets there.
  useLayoutEffect(() => {
    for (const target of measuredTargets)
      measured[target].current?.measureInWindow((x, y, width, height) =>
        setFound((was) => ({
          ...was,
          [target]: { x: x - 6, y: y - 6, width: width + 12, height: height + 12 },
        })),
      );
  }, [measured, at, screen.width, screen.height]);
  // A tip that is gone stops talking.
  useEffect(() => hush, [at]);
  useEscape(onDone);
  const meeting = at === 'companions';
  const box = isMeasured(at)
    ? found[at]
    : meeting
      ? undefined
      : onScreen(boxIn(scene, at, time), screen);
  const last = index === tips.length - 1;
  const next = () => (last ? onDone() : setIndex(index + 1));
  const lay = box && layTip(box, screen);
  return (
    <View
      style={styles.over}
      role="dialog"
      aria-modal
      aria-label="Tips"
      accessibilityViewIsModal
      testID="tips"
    >
      {!box && <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.dim]} />}
      {box && (
        <Animated.View
          testID="tip-light"
          pointerEvents="none"
          style={[
            styles.light,
            // Its shadow is what dims the rest. Its corners are round, so it takes more than the
            // longer side to reach the far corner of the screen.
            {
              boxShadow: `${glow}, 0 0 0 ${screen.width + screen.height}px ${reward.tipDim}`,
            },
            { left: box.x, top: box.y, width: box.width, height: box.height },
            { borderRadius: Math.min(box.width, box.height) * 0.42 },
            !still && motion.gliding,
          ]}
        />
      )}
      {/* The whole screen shouldn't light up under the mouse. */}
      <View {...ownGlow} style={StyleSheet.absoluteFill}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={last ? 'Start exploring' : 'Next tip'}
          onPress={next}
          style={StyleSheet.absoluteFill}
        />
      </View>
      {lay && (
        <Animated.View
          key={`arrow ${at}`}
          pointerEvents="none"
          style={[styles.arrow, lay.arrow, !still && motion.nudging]}
        >
          <Image
            source={arrowPicture}
            accessible={false}
            style={[
              StyleSheet.absoluteFill,
              { transform: [{ scaleX: lay.fromRight ? 1 : -1 }, { scaleY: lay.above ? 1 : -1 }] },
            ]}
          />
        </Animated.View>
      )}
      {(lay || meeting) && (
        <View style={styles.middle} pointerEvents="box-none">
          <Animated.View
            key={`words ${at}`}
            testID="tip-words"
            pointerEvents="box-none"
            style={[
              styles.words,
              lay ? [styles.placed, lay.words] : { width: Math.min(340, screen.width - 32) },
              !still && motion.popping,
            ]}
          >
            <View style={styles.row} pointerEvents="box-none">
              <ReadToMe size="small" text={meeting ? `${say} ${introductions}` : say} />
              <View pointerEvents="none" style={styles.fill} accessibilityLiveRegion="polite">
                <Text style={styles.say}>{say}</Text>
              </View>
            </View>
            {meeting && <Companions />}
            <View style={styles.row} pointerEvents="none">
              <View style={styles.dots}>
                {tips.map((tip, i) => (
                  <View key={tip.at} style={[styles.dot, i <= index && styles.lit]} />
                ))}
              </View>
              <Text style={styles.hint}>{last ? 'Tap to start!' : 'Tap for next'}</Text>
            </View>
            {!last && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close the tips"
                onPress={onDone}
                style={styles.close}
              >
                <Text style={styles.x}>✕</Text>
              </Pressable>
            )}
          </Animated.View>
        </View>
      )}
    </View>
  );
}

const companions = mainIds.map((id) => ({
  id,
  name: findFriend(id)!.name,
  role: mainRoles[id],
}));
const introductions = companions.map(({ name, role }) => `${name}. ${role}.`).join(' ');

/** The four main friends, two by two, each with a name and what they're like. */
function Companions() {
  return (
    <View style={styles.companions} pointerEvents="none">
      {companions.map(({ id, name, role }) => (
        <View key={id} style={styles.companion}>
          <Image
            source={crewPictures[id]}
            accessible={false}
            contentFit="contain"
            style={styles.portrait}
          />
          <Text style={styles.name}>{name}</Text>
          <Text style={[styles.hint, styles.role]}>{role}</Text>
        </View>
      ))}
    </View>
  );
}

/** The bright ring round what a tip is about. */
const glow = `0 0 0 3px ${brand.goldEdge}, 0 0 26px 10px ${reward.wonGlow}`;

const letters = { fontFamily: playful, color: reward.titleEdge } as const;

const styles = StyleSheet.create({
  over: { ...StyleSheet.absoluteFill, zIndex: 2, overflow: 'hidden' },
  light: { position: 'absolute' },
  arrow: { position: 'absolute', width: arrow.width, height: arrow.height },
  dim: { backgroundColor: reward.tipDim },
  /** Words that point at nothing stand in the middle of this. */
  middle: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  placed: { position: 'absolute' },
  words: {
    gap: 12,
    padding: 16,
    borderRadius: 26,
    borderWidth: 3,
    borderColor: reward.tipEdge,
    backgroundColor: brand.moonlight,
    boxShadow: `0 0 26px 4px ${brand.violetGlow}`,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  fill: { flex: 1, paddingRight: 14 },
  say: { ...letters, fontSize: 20, lineHeight: 26, fontWeight: 600 },
  companions: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12 },
  companion: { width: '50%', alignItems: 'center' },
  portrait: { width: 96, height: 96 },
  name: { ...letters, fontSize: 20, lineHeight: 26, fontWeight: 700 },
  role: { textAlign: 'center' },
  dots: { flex: 1, flexDirection: 'row', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: reward.track },
  lit: { backgroundColor: reward.star },
  hint: { ...letters, fontSize: 15, lineHeight: 20 },
  close: {
    position: 'absolute',
    top: -20,
    right: -12,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: reward.tipEdge,
    backgroundColor: reward.titleEdge,
  },
  x: { fontFamily: playful, fontSize: 18, lineHeight: 24, color: brand.moonlight },
});

const motion = css.create({
  gliding: {
    transitionProperty: ['left', 'top', 'width', 'height', 'borderRadius'],
    transitionDuration: '0.45s',
    transitionTimingFunction: 'ease-in-out',
  },
  nudging: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: -3 }] },
      '100%': { transform: [{ translateY: 4 }] },
    }),
    animationDuration: '0.8s',
  },
  popping: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 0.85 }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }] },
    }),
    animationDuration: '0.35s',
    animationTimingFunction: cubicBezier(0.3, 1.4, 0.5, 1),
  },
});
