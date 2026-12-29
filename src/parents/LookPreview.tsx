import { Text } from '@reactive/silk-native';
import type { ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import lookOne from '@/assets/dashboard/look-1.webp';
import lookTwo from '@/assets/dashboard/look-2.webp';
import type { BookLook } from '@/reader/settings';
import { brand } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { useWide } from '@/ui/wide';

import { sky } from './sky';

/** How each look of a book is named and told, with what a phone does differently. */
export const looks: Readonly<
  Record<BookLook, { readonly name: string; readonly about: string; readonly phone: string }>
> = {
  picture: { name: '1 page', about: 'One picture, with its words under it.', phone: '' },
  open: {
    name: '2 pages',
    about: 'Two pages side by side, each with its own picture.',
    phone: ' On a phone, one sits under the other.',
  },
  chapter: {
    name: 'More words',
    about: 'The words of two pages, with one picture.',
    phone: ' On a phone, the words sit under it.',
  },
};

/** A small open book showing the look that is picked, with a real page of ours in it. */
export function LookPreview({ look, name }: { readonly look: BookLook; readonly name: string }) {
  const wide = useWide();
  const first =
    'I am a bagel. I have a hole in my middle. I keep all my plans in there. I have a lot of plans!';
  const second = `Every Sunday, ${name} sits down for breakfast. And I tell everyone what to do. We do it my way!`;
  const words = (text: string) => <Text style={styles.tinyWords}>{text}</Text>;
  const page = (picture: ImageSource | number, text: string) => (
    <View style={styles.leaf}>
      <Image source={picture} style={styles.painting} />
      {words(text)}
    </View>
  );
  return (
    <View style={styles.preview} accessibilityLiveRegion="polite">
      <View aria-hidden style={styles.stage}>
        <View style={[styles.book, look === 'picture' && styles.bookOfOne]}>
          {look === 'chapter' ? (
            <>
              <View style={[styles.leaf, styles.allWords]}>
                {words(first)}
                {words(second)}
              </View>
              <View style={styles.leaf}>
                <Image source={lookOne} style={styles.painting} />
              </View>
            </>
          ) : (
            <>
              {page(lookOne, first)}
              {look === 'open' ? page(lookTwo, second) : null}
            </>
          )}
          {look === 'picture' ? null : <View style={styles.spine} />}
        </View>
      </View>
      <View style={styles.caption}>
        <Text style={styles.label}>{looks[look].name}</Text>
        <Text style={styles.help}>
          {looks[look].about}
          {wide ? null : looks[look].phone}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  preview: {
    width: '100%',
    gap: 14,
    padding: 16,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: sky.line,
    backgroundColor: sky.glass,
  },
  // The same height for all three, so nothing below moves when the choice changes.
  stage: { height: 196, alignItems: 'center', justifyContent: 'center' },
  caption: { minHeight: 71 },
  book: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 262,
    borderRadius: 10,
    backgroundColor: '#f7ecd6',
    boxShadow: '0 10px 28px rgba(8, 6, 32, 0.55), 0 0 26px rgba(150, 138, 255, 0.28)',
  },
  bookOfOne: { width: 142 },
  leaf: { flex: 1, gap: 6, padding: 9 },
  allWords: { gap: 8, justifyContent: 'center' },
  painting: { width: '100%', aspectRatio: 1, borderRadius: 6 },
  tinyWords: { fontSize: 8, lineHeight: 11, color: '#3b2f55' },
  spine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: 1,
    backgroundColor: 'rgba(80, 60, 110, 0.28)',
  },
  label: { fontSize: 18, lineHeight: 25, fontWeight: 600, color: brand.moonlight },
  help: { fontSize: 16, lineHeight: 23, color: sky.quiet },
});
