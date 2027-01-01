import { Platform, useWindowDimensions } from 'react-native';

import { useHydrated } from './useHydrated';

/** A window with room for more than the phone and tablet layout, such as a laptop's. */
const wideFrom = 1200;

/** Whether there's room beside or below for extras. False until the page runs: the pre-rendered page can't know. */
export function useWide() {
  return useWiderThan(wideFrom);
}

/** The same for another width than a laptop's. */
export function useWiderThan(least: number) {
  const { width } = useWindowDimensions();
  return useHydrated() && width >= least;
}

/**
 * A size only a browser can work out, such as `50vh`; it takes any CSS length
 * where React Native's types want a number. Phones' apps use `otherwise`.
 */
export const cssSize = <T>(css: string, otherwise: T) =>
  Platform.OS === 'web' ? (css as unknown as number) : otherwise;

/**
 * A size that grows with the browser's window, between `least` and `most`:
 * `share` is its percentage of the window's width. The browser works it out, so
 * the pre-rendered page is right from its first look. Phones' apps use `least`.
 */
export const fluid = (least: number, share: number, most: number) =>
  cssSize(`clamp(${least}px, ${share}vw, ${most}px)`, least);
