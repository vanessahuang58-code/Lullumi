import { Image } from '@/ui/Image';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import spark from '@/assets/brand/frame/spark.png';
import violet from '@/assets/brand/frame/spark-violet.png';
import gold from '@/assets/dashboard/map/gold-spark.svg';
import star from '@/assets/brand/frame/star.png';

/** `gold` is for paper, where the white ones don't show. */
const lights = { star, spark, violet, gold };

/** One glowing light, centered on its place, that softly fades on and off. Taps go through it. */
export function Twinkle({
  light,
  size,
  seconds,
  wait,
  still,
  style,
}: {
  readonly light: keyof typeof lights;
  readonly size: number;
  /** How long it takes to come on or go off. */
  readonly seconds: number;
  /** How far into its first turn it starts, so the lights never change together. */
  readonly wait: number;
  /** Holds it lit. */
  readonly still: boolean;
  /** Where its middle goes. */
  readonly style: StyleProp<ViewStyle>;
}) {
  return (
    <Animated.View
      testID="twinkle"
      pointerEvents="none"
      style={[
        styles.light,
        { width: size, height: size, margin: -size / 2 },
        style,
        still
          ? twinkle.still
          : [twinkle.turning, { animationDuration: `${seconds}s`, animationDelay: `${-wait}s` }],
      ]}
    >
      <Image source={lights[light]} accessible={false} alt="" style={StyleSheet.absoluteFill} />
    </Animated.View>
  );
}

/** A few stars, placed as percentages of their parent's width and height, each fading at its own time. */
export function Stars({
  light = 'star',
  places,
  still,
}: {
  readonly light?: keyof typeof lights;
  readonly places: readonly {
    readonly left: number;
    readonly top: number;
    readonly size: number;
  }[];
  readonly still: boolean;
}) {
  return places.map(({ left, top, size }, i) => (
    <Twinkle
      key={i}
      light={light}
      size={size}
      seconds={3 + i * 0.4}
      wait={i * 2.3}
      still={still}
      style={{ left: `${left}%`, top: `${top}%` }}
    />
  ));
}

const styles = StyleSheet.create({ light: { position: 'absolute' } });

const twinkle = css.create({
  still: { opacity: 0.85 },
  turning: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ scale: 0.7 }] },
      '15%': { opacity: 0, transform: [{ scale: 0.7 }] },
      '85%': { opacity: 1, transform: [{ scale: 1 }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }] },
    }),
    animationDirection: 'alternate',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});
