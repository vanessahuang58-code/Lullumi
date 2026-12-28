import { useReducedMotion } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import girl from '@/assets/dashboard/map/girl.webp';
import helmet from '@/assets/dashboard/map/helmet.webp';
import pup from '@/assets/dashboard/map/pup.webp';
import { Image } from '@/ui/Image';

import { afloat } from './afloat';
import type { Flight, Spot } from './orbit';

const girlHeight = 497 / 560;

/** The child and their pup in flight, `size` being the child's length. */
export function Flyers({ flight, size }: { readonly flight: Flight; readonly size: number }) {
  const still = useReducedMotion();
  const height = size * girlHeight;
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        width: size,
        height,
        left: flight.at.x - size / 2,
        top: flight.at.y - height / 2,
        transform: [{ scaleX: flight.left ? -1 : 1 }, { rotate: `${flight.tilt}deg` }],
      }}
    >
      <Animated.View style={[StyleSheet.absoluteFill, !still && motion.arriving]}>
        <Animated.View style={[StyleSheet.absoluteFill, !still && motion.pupAcross]}>
          <Animated.View
            style={[
              {
                position: 'absolute',
                width: size * 0.72,
                height: size * 0.475,
                left: -size * 0.7,
                top: size * 0.42,
              },
              !still && motion.pupUp,
            ]}
          >
            <Image source={pup} accessible={false} style={StyleSheet.absoluteFill} />
          </Animated.View>
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, !still && motion.childAcross]}>
          <Animated.View style={[StyleSheet.absoluteFill, !still && motion.childUp]}>
            <Image source={girl} accessible={false} style={StyleSheet.absoluteFill} />
            <Image
              source={helmet}
              accessible={false}
              style={{
                position: 'absolute',
                width: size * 0.76,
                height: size * 0.76,
                left: size * 0.145,
                top: -size * 0.125,
              }}
            />
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </View>
  );
}

/** The curve their golden wake follows, ending at the child's feet. */
export function wakeOf({ at, tilt, left }: Flight, size: number): readonly Spot[] {
  const angle = (tilt * Math.PI) / 180;
  const side = left ? -1 : 1;
  // From the child's middle, turned and mirrored as they are.
  const place = (x: number, y: number): Spot => ({
    x: at.x + side * size * (x * Math.cos(angle) - y * Math.sin(angle)),
    y: at.y + size * (x * Math.sin(angle) + y * Math.cos(angle)),
  });
  const [from, bend, to] = [place(-2.3, 0.75), place(-1.1, 0.95), place(-0.38, 0.4)];
  return Array.from({ length: 23 }, (_, i) => {
    const t = i / 22;
    const mix = (a: number, b: number, c: number) =>
      (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t * t * c;
    return { x: mix(from.x, bend.x, to.x), y: mix(from.y, bend.y, to.y) };
  });
}

const motion = css.create({
  arriving: {
    animationName: css.keyframes({
      '0%': { opacity: 0, transform: [{ translateX: -150 }, { translateY: 46 }] },
      '100%': { opacity: 1, transform: [{ translateX: 0 }, { translateY: 0 }] },
    }),
    animationDuration: '3.2s',
    animationTimingFunction: cubicBezier(0.16, 0.8, 0.3, 1),
  },
  childUp: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: 6 }, { rotate: '2.4deg' }] },
      '100%': { transform: [{ translateY: -7 }, { rotate: '-2.4deg' }] },
    }),
    animationDuration: '4.2s',
  },
  childAcross: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateX: -7 }] },
      '100%': { transform: [{ translateX: 7 }] },
    }),
    animationDuration: '6.8s',
  },
  pupUp: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateY: -5 }, { rotate: '-3deg' }] },
      '100%': { transform: [{ translateY: 6 }, { rotate: '3deg' }] },
    }),
    animationDuration: '3.7s',
    animationDelay: '-1.4s',
  },
  pupAcross: {
    ...afloat,
    animationName: css.keyframes({
      '0%': { transform: [{ translateX: 6 }] },
      '100%': { transform: [{ translateX: -6 }] },
    }),
    animationDuration: '5.9s',
    animationDelay: '-2s',
  },
});
