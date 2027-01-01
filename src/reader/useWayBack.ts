import { useLocalSearchParams, type Href } from 'expo-router';

import type { ReaderWords } from './readerWords';

/** Where a finished book leads: the map it was opened from (`?from=map`), or the shelf. */
export function useWayBack(copy: ReaderWords): {
  readonly href: Href;
  /** For a button at the end of the book. */
  readonly button: string;
} {
  const { from } = useLocalSearchParams<{ from?: string }>();
  return from === 'map'
    ? { href: '/stories', button: `🪐 ${copy.backToMap}` }
    : { href: '/library', button: copy.shelf };
}
