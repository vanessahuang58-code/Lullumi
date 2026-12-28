import { cubicBezier } from 'react-native-reanimated';

/** There and back for good, slowing gently at each end like something afloat. */
export const afloat = {
  animationDirection: 'alternate',
  animationIterationCount: 'infinite',
  animationTimingFunction: cubicBezier(0.37, 0, 0.63, 1),
} as const;
