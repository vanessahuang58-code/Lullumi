import { useLocalSearchParams, type Href } from 'expo-router';

import type { ReaderWords } from './readerWords';

/** Where a book goes back to: the map it was opened from (`?from=map`), or the shelf. */
export function useWayBack(copy: ReaderWords): {
  readonly href: Href;
  readonly label: string;
  /** For a button at the end of the book. */
  readonly button: string;
} {
  const { from } = useLocalSearchParams<{ from?: string }>();
  return from === 'map'
    ? { href: '/stories', label: copy.backToMap, button: `🪐 ${copy.backToMap}` }
    : { href: '/library', label: copy.backToShelf, button: copy.shelf };
}
