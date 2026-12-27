import { SilkProvider, Surface, useReducedMotion, useTheme } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import day from '@/assets/brand/sky/day-soft.webp';
import { brand } from '@/theme/palette';
import { themes } from '@/theme/themes';

import { Image } from './Image';
import { Stars } from './Twinkle';
import { VineColumn } from './VineColumn';
import { fluid } from './wide';

/** Where the stars sit on the pane's edge, as percentages of its width and height. */
const stars = [
  { left: 2, top: 1, size: 44 },
  { left: 97, top: 0, size: 30 },
  { left: 100, top: 46, size: 22 },
  { left: 0, top: 72, size: 24 },
  { left: 98, top: 99, size: 40 },
  { left: 24, top: 100, size: 20 },
] as const;

/**
 * A pane over the sky, with a thin silver line and a few twinkling stars round
 * it and, unless `vines` is off, a vine climbing each side. The sky goes from
 * very dark to very light, so the pane lets only a hint of it through: text
 * stays easy to read at any hour. Not blurred, which would redraw the pane each
 * time the sky changes.
 *
 * `daytime` fades the fairy tale above the clouds in over the pane, already
 * blurred and paled, with the light theme's dark words on it.
 */
export function Glass({
  children,
  vines = true,
  daytime = false,
  style,
}: {
  readonly children: ReactNode;
  readonly vines?: boolean;
  readonly daytime?: boolean;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const still = useReducedMotion();
  const { theme } = useTheme();
  return (
    <View style={[styles.pane, style]}>
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.line]} />
      <Surface
        elevation="flat"
        radius="none"
        pointerEvents="none"
        style={[styles.inside, styles.tint]}
      />
      <Daylight shown={daytime} still={still} />
      {vines ? (
        <>
          <VineColumn side="left" />
          <VineColumn side="right" />
        </>
      ) : null}
      <Stars places={stars} still={still} />
      <SilkProvider theme={daytime ? themes.light : theme}>{children}</SilkProvider>
    </View>
  );
}

/** The day world, standing still in the window while a long pane scrolls by. */
function Daylight({ shown, still }: { readonly shown: boolean; readonly still: boolean }) {
  return (
    <Animated.View
      testID="daylight"
      pointerEvents="none"
      style={[
        styles.inside,
        styles.daylight,
        {
          opacity: shown ? 1 : 0,
          transitionProperty: 'opacity',
          transitionDuration: still ? 0 : 600,
          // Quick to get light, since the words turn dark at once.
          transitionTimingFunction: 'ease-out',
        },
      ]}
    >
      <View style={styles.window}>
        <Image
          source={day}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          // Where the castle is, on a phone too.
          contentPosition="right"
          accessible={false}
          alt=""
        />
        <View style={[StyleSheet.absoluteFill, styles.veil]} />
      </View>
    </Animated.View>
  );
}

const radius = 32;
const lineWidth = 2.5;

const styles = StyleSheet.create({
  pane: {
    // Clear of the vines' leaves.
    paddingHorizontal: fluid(20, 2.4, 40),
    paddingVertical: 30,
    borderRadius: radius,
    boxShadow: `0 16px 48px ${brand.nightShadow}`,
  },
  line: {
    borderRadius: radius,
    backgroundImage: brand.lightLine,
    boxShadow: `0 0 18px ${brand.lightLineGlow}`,
  },
  // Covers all of the gradient but the line round the edge.
  inside: {
    position: 'absolute',
    top: lineWidth,
    left: lineWidth,
    right: lineWidth,
    bottom: lineWidth,
    borderRadius: radius - lineWidth,
  },
  tint: { opacity: 0.95 },
  // Clipped this way, not by `overflow`, which would stop the window from staying in view.
  // The margin covers the pane's own soft edge.
  daylight: { margin: -0.5, clipPath: `inset(0 round ${radius - lineWidth}px)` } as ViewStyle,
  window: { position: 'sticky' as 'relative', top: 0, height: '100vh' as '100%' },
  veil: { backgroundColor: brand.dayVeil },
});
