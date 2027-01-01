import { useLocalSearchParams, type Href } from 'expo-router';

import type { ReaderWords } from './readerWords';

/** Whether the book was opened from its planet on the map, which already told what it is about. */
export function useFromMap(): boolean {
  return useLocalSearchParams<{ from?: string }>().from === 'map';
}

/** Where a finished book leads: the map it was opened from, or the shelf. */
export function useWayBack(copy: ReaderWords): {
  readonly href: Href;
  /** For a button at the end of the book. */
  readonly button: string;
} {
  return useFromMap()
    ? { href: '/stories', button: `🪐 ${copy.backToMap}` }
    : { href: '/library', button: copy.shelf };
}
