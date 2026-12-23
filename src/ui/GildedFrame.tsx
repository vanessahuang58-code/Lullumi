import { useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import corner from '@/assets/brand/frame/corner.png';
import crest from '@/assets/brand/frame/crest.png';
import twinkle from '@/assets/brand/frame/twinkle.png';
import { brand } from '@/theme/palette';

/** How far the frame reaches outside what it frames. */
const reach = 10;

/** The corner picture's size, and how far from its edges the gold rail runs (scripts/gilded-frame.mjs). */
const cornerSize = 118;
const railInset = 10;

/** Where light catches the gold, and when, so the glints never come all at once. */
const glints = [
  { top: -4, left: '24%', size: 26, wait: 0 },
  { top: 2, left: 6, size: 30, wait: 2.6 },
  { top: '38%', right: -3, size: 24, wait: 1.3 },
  { bottom: -2, left: '62%', size: 28, wait: 3.7 },
  { bottom: '22%', left: -3, size: 22, wait: 4.8 },
  { top: -5, right: '18%', size: 22, wait: 5.6 },
  { bottom: 4, right: 8, size: 28, wait: 0.7 },
] as const;

/**
 * A shiny gold frame round its parent, with a vine twined through the corners
 * and a star at the top. Glints of light twinkle along it, one after another;
 * they hold still when the device asks for reduced motion. It only decorates:
 * taps go through, and screen readers skip it.
 */
export function GildedFrame({ radius }: { readonly radius: number }) {
  const still = useReducedMotion();
  return (
    <View
      style={styles.frame}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      testID="gilded-frame"
    >
      <View style={[styles.rail, { borderRadius: radius }]} />
      {([1, -1] as const).flatMap((down) =>
        ([1, -1] as const).map((across) => (
          <Image
            key={`${down} ${across}`}
            source={corner}
            accessible={false}
            alt=""
            style={[
              styles.corner,
              {
                [down > 0 ? 'top' : 'bottom']: 0,
                [across > 0 ? 'left' : 'right']: 0,
                transform: [{ scaleX: across }, { scaleY: down }],
              },
            ]}
          />
        )),
      )}
      <Image source={crest} accessible={false} alt="" style={styles.crest} />
      {glints.map(({ size, wait, ...place }) => (
        <Animated.View
          key={wait}
          style={[
            { position: 'absolute', width: size, height: size, ...place },
            still ? shine.still : [shine.glint, { animationDelay: `${wait}s` }],
          ]}
        >
          <Image source={twinkle} accessible={false} alt="" style={StyleSheet.absoluteFill} />
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { position: 'absolute', top: -reach, right: -reach, bottom: -reach, left: -reach },
  // Rings of light and dark gold between two ink lines, like a rounded, polished molding.
  rail: {
    position: 'absolute',
    top: railInset,
    right: railInset,
    bottom: railInset,
    left: railInset,
    boxShadow: [
      `inset 0 0 0 1px ${brand.frameInk}`,
      `inset 0 0 0 2.5px ${brand.gilt}`,
      `inset 0 0 0 4px ${brand.giltShine}`,
      `inset 0 0 0 5.5px ${brand.honey}`,
      `inset 0 0 0 6.5px ${brand.gilt}`,
      `inset 0 0 0 7.5px ${brand.frameInk}`,
      `0 0 18px ${brand.starGlow}`,
    ].join(', '),
  },
  corner: { position: 'absolute', width: cornerSize, height: cornerSize },
  crest: { position: 'absolute', top: -4, alignSelf: 'center', width: 126, height: 36 },
});

const shine = css.create({
  still: { opacity: 0.7 },
  glint: {
    opacity: 0,
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 0.3 }, { rotate: '0deg' }] },
      '9%': { opacity: 1, transform: [{ scale: 1 }, { rotate: '20deg' }] },
      '20%': { opacity: 0, transform: [{ scale: 0.3 }, { rotate: '45deg' }] },
      '100%': { opacity: 0, transform: [{ scale: 0.3 }, { rotate: '45deg' }] },
    }),
    animationDuration: '6.5s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});
