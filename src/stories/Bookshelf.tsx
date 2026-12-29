import { Inline } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import type { Mood, Story } from './catalog';
import { StoryCard } from './StoryCard';

/**
 * Stories as rows of books that wrap to fit the screen: two across on a phone,
 * five on a tablet or computer. Each opens to be read for `mood`.
 */
export function Bookshelf({
  stories,
  mood,
}: {
  readonly stories: readonly Story[];
  readonly mood: Mood;
}) {
  return (
    <Inline gap="4" wrap="wrap" align="start" style={styles.shelf}>
      {stories.map((story) => (
        <View key={story.id} style={styles.book}>
          <StoryCard story={story} mood={mood} />
        </View>
      ))}
      {/* Empty slots keep the last row's books the same size as the rest. */}
      {[1, 2, 3, 4].map((slot) => (
        <View key={slot} style={[styles.book, styles.slot]} />
      ))}
    </Inline>
  );
}

const styles = StyleSheet.create({
  shelf: { rowGap: 24 },
  book: { flexBasis: 130, flexGrow: 1, maxWidth: 220 },
  slot: { height: 0 },
});
