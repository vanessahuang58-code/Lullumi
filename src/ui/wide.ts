import { Platform, useWindowDimensions } from 'react-native';

import { useHydrated } from './useHydrated';

/** A window with room for more than the phone and tablet layout, such as a laptop's. */
const wideFrom = 1200;

/** Whether there's room beside or below for extras. False until the page runs: the pre-rendered page can't know. */
export function useWide() {
  const { width } = useWindowDimensions();
  return useHydrated() && width >= wideFrom;
}

/**
 * A size that grows with the browser's window, between `least` and `most`:
 * `share` is its percentage of the window's width. The browser works it out, so
 * the pre-rendered page is right from its first look. Phones' apps use `least`.
 */
export const fluid = (least: number, share: number, most: number) =>
  // The browser takes any CSS length where React Native's types want a number.
  Platform.OS === 'web' ? (`clamp(${least}px, ${share}vw, ${most}px)` as unknown as number) : least;
