import { Inline } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import type { Story } from './catalog';
import { StoryCard } from './StoryCard';

/**
 * Stories as rows of books that wrap to fit the screen: two across on a phone,
 * four on a tablet.
 */
export function Bookshelf({ stories }: { readonly stories: readonly Story[] }) {
  return (
    <Inline gap="4" wrap="wrap" align="start" style={styles.shelf}>
      {stories.map((story) => (
        <StoryCard key={story.id} story={story} style={styles.book} />
      ))}
      {/* Empty slots keep the last row's books the same size as the rest. */}
      {[1, 2, 3].map((slot) => (
        <View key={slot} style={[styles.book, styles.slot]} />
      ))}
    </Inline>
  );
}

const styles = StyleSheet.create({
  shelf: { rowGap: 24 },
  book: { flexBasis: 140, flexGrow: 1, maxWidth: 220 },
  slot: { height: 0 },
});
