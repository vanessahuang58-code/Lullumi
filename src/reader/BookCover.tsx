import { Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { playful } from '@/theme/palette';
import { Image } from '@/ui/Image';

import type { Picture } from './books';
import type { BookTone } from './bookTones';
import { PageFrame } from './PageFrame';

/** The front of a closed book, for `OpenBook` to open: its painting set in the cloth, and its title. */
export function BookCover({
  tone,
  picture,
  title,
  lettering = playful,
}: {
  /** Its book's colors. */
  readonly tone: BookTone;
  readonly picture: Picture;
  readonly title: string;
  /** The title's font. */
  readonly lettering?: string;
}) {
  return (
    <View style={StyleSheet.absoluteFill}>
      <View style={styles.picture}>
        <Image
          source={picture}
          contentFit="cover"
          accessible={false}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.plate}>
          <Text style={[styles.title, { fontFamily: lettering }]}>{title}</Text>
        </View>
      </View>
      <PageFrame tone={tone} large dim={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  picture: {
    position: 'absolute',
    top: 38,
    bottom: 38,
    left: 30,
    right: 30,
    borderRadius: 14,
    overflow: 'hidden',
  },
  // At the top: a book with many words on its first page is taller than the screen.
  plate: {
    margin: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(30, 16, 92, 0.86)',
  },
  title: {
    fontWeight: 600,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
    color: '#ffffff',
  },
});
