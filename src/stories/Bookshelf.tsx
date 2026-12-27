import { Inline } from '@reactive/silk-native';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { useWide } from '@/ui/wide';

import type { Story } from './catalog';
import { StoryCard } from './StoryCard';

/**
 * Stories as rows of books that wrap to fit the screen: two across on a phone,
 * five on a tablet or computer.
 */
export function Bookshelf({ stories }: { readonly stories: readonly Story[] }) {
  return (
    <Inline gap="4" wrap="wrap" align="start" style={styles.shelf}>
      {stories.map((story) => (
        <View key={story.id} style={styles.book}>
          <StoryCard story={story} />
        </View>
      ))}
      {/* Empty slots keep the last row's books the same size as the rest. */}
      {[1, 2, 3, 4].map((slot) => (
        <View key={slot} style={[styles.book, styles.slot]} />
      ))}
    </Inline>
  );
}

/** The least room a book in a `BookPeek` gets, its gap included, and the share of the window they divide. */
const bookRoom = 190;
const rowShare = 0.8;

/**
 * The first few stories. On a laptop they make one full row, as many as fit,
 * so no book is left over on a second one; on a phone they wrap.
 */
export function BookPeek({ stories }: { readonly stories: readonly Story[] }) {
  const wide = useWide();
  const { width } = useWindowDimensions();
  if (!wide) return <Bookshelf stories={stories} />;
  const fit = Math.floor((width * rowShare) / bookRoom);
  return (
    <Inline gap="4" wrap="nowrap" align="start">
      {stories.slice(0, fit).map((story) => (
        <View key={story.id} style={styles.inRow}>
          <StoryCard story={story} />
        </View>
      ))}
    </Inline>
  );
}

const styles = StyleSheet.create({
  inRow: { flex: 1, maxWidth: 280 },
  shelf: { rowGap: 24 },
  book: { flexBasis: 130, flexGrow: 1, maxWidth: 220 },
  slot: { height: 0 },
});
