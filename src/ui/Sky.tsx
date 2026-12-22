import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { css, steps } from 'react-native-reanimated';

import day from '@/assets/brand/sky/day.webp';
import night from '@/assets/brand/sky/night.webp';
import sunrise from '@/assets/brand/sky/sunrise.webp';
import { brand } from '@/theme/palette';

import { useHydrated } from './useHydrated';

/** How long the galaxy takes to turn into day, and day to turn back. */
const dawnSeconds = 5 * 60;

/** Sunrise colors come up over the galaxy in the first half, then stay under the day's. */
const sunriseComes = css.keyframes({
  '0%': { opacity: 0 },
  '50%': { opacity: 1 },
  '100%': { opacity: 1 },
});

const dayComes = css.keyframes({
  '0%': { opacity: 0 },
  '50%': { opacity: 0 },
  '100%': { opacity: 1 },
});

/**
 * The painted galaxy behind the pages, which slowly turns to sunrise, then to
 * day, and back again. It lives behind every screen, so moving between pages
 * never restarts it. Only the colors change, so it runs with reduced motion too.
 */
export function Sky() {
  // The later paintings wait for the page to run, so they never slow its first look.
  const hydrated = useHydrated();
  return (
    <View
      style={[StyleSheet.absoluteFill, styles.sky]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      testID="sky"
    >
      <Painting source={night} />
      {hydrated ? (
        <>
          <Animated.View style={[StyleSheet.absoluteFill, dawn.layer, dawn.sunrise]}>
            <Painting source={sunrise} />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, dawn.layer, dawn.day]}>
            <Painting source={day} />
          </Animated.View>
        </>
      ) : null}
    </View>
  );
}

function Painting({ source }: { readonly source: number }) {
  return (
    <Image
      source={source}
      style={StyleSheet.absoluteFill}
      contentFit="cover"
      accessible={false}
      alt=""
    />
  );
}

const styles = StyleSheet.create({
  sky: { backgroundColor: brand.night, overflow: 'hidden' },
});

const dawn = css.create({
  layer: {
    opacity: 0,
    animationDuration: `${dawnSeconds}s`,
    animationIterationCount: 'infinite',
    animationDirection: 'alternate',
    // One tiny step a second (each half has its own steps): too small to see, and the
    // screen redraws once a second instead of sixty times.
    animationTimingFunction: steps(dawnSeconds / 2),
  },
  sunrise: { animationName: sunriseComes },
  day: { animationName: dayComes },
});
