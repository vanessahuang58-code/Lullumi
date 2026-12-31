import { Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { Story } from '@/stories/catalog';
import { playful, reward, schemeSurfaces } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Livens } from '@/ui/Livens';
import { cssSize, fluid } from '@/ui/wide';

const round = 26;

/** A book the finder picked: a tap opens it. */
export function FoundBook({
  story: { id, title, cover, pages },
  upright,
}: {
  readonly story: Story;
  /** Its words go under the cover, for books side by side. */
  readonly upright: boolean;
}) {
  return (
    <Livens round={round} grow={1.02} style={upright && styles.third}>
      <Link href={{ pathname: '/read', params: { book: id } }} asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`Open ${title}, ${pages} pages`}
          style={upright ? styles.upright : styles.row}
        >
          <Image
            source={cover}
            style={upright ? styles.bigCover : styles.cover}
            accessible={false}
          />
          <View style={!upright && styles.words}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.pages}>{pages} pages</Text>
          </View>
        </Pressable>
      </Link>
    </Livens>
  );
}

const words = { fontFamily: playful, color: schemeSurfaces.light.textPrimary } as const;

const card = {
  gap: 14,
  padding: 8,
  borderRadius: round,
  backgroundColor: reward.lightPanel,
  boxShadow: reward.cardGlow,
} as const;

const styles = StyleSheet.create({
  row: { ...card, flexDirection: 'row', alignItems: 'center' },
  third: { flex: 1 },
  upright: { ...card, flex: 1 },
  cover: { width: 96, height: 128, borderRadius: 18 },
  // Short enough that the words under it stay on the screen.
  bigCover: { width: '100%', height: cssSize('48vh', 260), borderRadius: 18 },
  words: { flex: 1 },
  title: {
    ...words,
    fontSize: fluid(21, 1.9, 28),
    lineHeight: fluid(26, 2.3, 34),
    fontWeight: 600,
  },
  pages: { ...words, fontSize: fluid(16, 1.4, 20), lineHeight: 24, fontWeight: 500 },
});
