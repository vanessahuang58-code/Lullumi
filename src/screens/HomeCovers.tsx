import { Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { bookToTry, starringBooks } from '@/info/content';
import { stories } from '@/stories/catalog';
import { ShelfRow, type ShelfBook } from '@/stories/ShelfRow';
import { fluid, useWiderThan } from '@/ui/wide';

const books = starringBooks.flatMap((id): ShelfBook[] => {
  const story = stories.find((one) => one.id === id);
  return story ? [{ story, href: id === bookToTry ? '/try' : undefined }] : [];
});

/** From here the front page's buttons stand beside its picture, with room under them. */
const besideFrom = 800;

/** Books that star the visitor's child, under the front page's buttons. */
export function HomeCovers() {
  if (!useWiderThan(besideFrom)) return null;
  return (
    <View style={styles.shelf}>
      <ShelfRow
        coversOnly
        name="Stories to start with"
        title={
          <Text role="label" style={styles.name}>
            Stories to start with
          </Text>
        }
        books={books}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shelf: { marginTop: 10, width: '90%' },
  name: { fontSize: fluid(18, 1.4, 25), lineHeight: fluid(25, 1.9, 34), fontWeight: 700 },
});
