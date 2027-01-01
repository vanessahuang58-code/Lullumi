import { useReducedMotion } from '@reactive/silk-native';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { swirlShrink, swirlSteps, type MapLayout } from './orbit';

/** How long a tiny planet takes to reach the next one's place. */
const stepSeconds = 4;

/**
 * The stories far ahead (Vanessa, 12-29): tiny planets that swirl on from the
 * arm's last one into the eye of the galaxy, smaller and smaller until they are
 * gone. Each only moves up to the next one's place, over and over, which looks
 * like one endless stream.
 */
export function TinyPlanets({ layout }: { readonly layout: MapLayout }) {
  const still = useReducedMotion();
  const { swirl, unit } = layout;
  const planets = useMemo(() => {
    const count = Math.max(0, (swirl.length - 1) / swirlSteps);
    return Array.from({ length: count }, (_, i) => {
      // The first comes into view, and the last ones melt into the light.
      const shown = (at: number) => Math.min(1, at, (count - at) / 14);
      const places = Array.from({ length: swirlSteps + 1 }, (__, step) => {
        const { x, y } = swirl[i * swirlSteps + step]!;
        const at = i + step / swirlSteps;
        return {
          opacity: shown(at),
          transform: [{ translateX: x }, { translateY: y }, { scale: swirlShrink ** at }],
        };
      });
      const moving = css.create({
        in: {
          animationName: css.keyframes(
            Object.fromEntries(
              places.map((place, step) => [`${(step * 100) / swirlSteps}%`, place]),
            ),
          ),
          animationDuration: `${stepSeconds}s`,
          animationIterationCount: 'infinite',
          animationTimingFunction: 'linear',
        },
      }).in;
      return { place: { ...places[0]!, opacity: shown(i + 1) }, moving };
    });
  }, [swirl]);
  const size = 46 * unit;
  return planets.map(({ place, moving }, i) => (
    <Animated.View
      key={i}
      pointerEvents="none"
      style={[
        styles.planet,
        { width: size, height: size, left: -size / 2, top: -size / 2, borderRadius: size / 2 },
        still ? place : moving,
      ]}
    />
  ));
}

const styles = StyleSheet.create({
  planet: {
    position: 'absolute',
    backgroundImage:
      'radial-gradient(circle closest-side at 34% 28%, #fff6ff 0, rgba(255, 246, 255, 0) 60%), radial-gradient(circle closest-side, #5b46c8 0, #7058d8 55%, #a87df0 80%, #f0c2ff 96%)',
    boxShadow: '0 0 6px 1px rgba(214, 160, 255, 0.55)',
  },
});
