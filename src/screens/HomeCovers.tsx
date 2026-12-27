import { Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { exampleBooks } from '@/info/content';
import { stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { fluid, useWide } from '@/ui/wide';

const books = stories.filter((story) => exampleBooks.includes(story.id)).slice(0, 5);

/** A few covers to open right away, under the front page's buttons where a big screen has room. */
export function HomeCovers() {
  if (!useWide()) return null;
  return (
    <View style={styles.shelf}>
      <Text role="label" style={styles.name}>
        Stories to start with
      </Text>
      <View style={styles.row}>
        {books.map(({ id, title, cover }) => (
          <Link key={id} href={{ pathname: '/read', params: { book: id } }} asChild>
            <Pressable
              style={styles.book}
              accessibilityRole="link"
              accessibilityLabel={`Open ${title}`}
            >
              <Image source={cover} style={styles.cover} accessible={false} alt="" />
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shelf: { gap: 12, marginTop: 10 },
  name: { fontSize: fluid(18, 1.4, 25), lineHeight: fluid(25, 1.9, 34), fontWeight: 700 },
  row: { flexDirection: 'row', gap: 14, width: '90%' },
  book: {
    flex: 1,
    borderRadius: 14,
    boxShadow: `0 0 0 1.5px ${brand.glassEdge}, 0 8px 20px ${brand.nightShadow}`,
  },
  cover: { width: '100%', aspectRatio: 3 / 4, borderRadius: 14 },
});
