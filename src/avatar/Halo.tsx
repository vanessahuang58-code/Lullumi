import { useReducedMotion } from '@reactive/silk-native';
import Animated, { css } from 'react-native-reanimated';

import { Image } from '@/ui/Image';

import { haloReach, halos, kidSize } from './art';
import type { Kid } from './options';

/** Light around a whole kid's body that swells and fades like a hum (Vanessa, 12-30). Goes behind the kid. */
export function Halo({ kid, scale }: { readonly kid: Kid; readonly scale: number }) {
  const still = useReducedMotion();
  const w = kidSize[kid].w * scale;
  const h = kidSize[kid].h * scale;
  const reach = h * haloReach;
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: -reach,
          top: -reach,
          width: w + reach * 2,
          height: h + reach * 2,
          opacity: 0.75,
        },
        !still && humming,
      ]}
    >
      <Image
        source={halos[kid]}
        accessible={false}
        contentFit="fill"
        style={{ width: '100%', height: '100%' }}
      />
    </Animated.View>
  );
}

const humming = {
  animationName: css.keyframes({
    '0%': { opacity: 0.4, transform: [{ scale: 0.99 }] },
    '50%': { opacity: 0.95, transform: [{ scale: 1.02 }] },
    '100%': { opacity: 0.4, transform: [{ scale: 0.99 }] },
  }),
  animationDuration: '3.6s',
  animationTimingFunction: 'ease-in-out',
  animationIterationCount: 'infinite',
} as const;
