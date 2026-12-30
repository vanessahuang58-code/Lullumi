import { Button, Dialog, SilkProvider, Text } from '@reactive/silk-native';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AccountPerks, hairstylesWithAccount } from '@/account/AccountPerks';
import { SignUpButton } from '@/account/SignUpButton';
import type { Book } from '@/reader/books';
import { brand } from '@/theme/palette';
import { themes } from '@/theme/themes';

import { HeroCloseUp } from './HeroCast';
import { heroHair, type HeroLookValues } from './look';

/** How many other hairstyles show on the child, to hint at all there are. */
const hints = 3;

/**
 * After a book that starred their child, shows a grown-up what a free account
 * adds: the hero they just made, kept, and how much more there is to pick. The
 * story is over by then, and one tap closes it.
 */
export function KeepHeroDialog({
  book,
  name,
  look,
  open,
  onClose,
}: {
  readonly book: Book;
  readonly name: string;
  readonly look: HeroLookValues;
  readonly open: boolean;
  readonly onClose: () => void;
}) {
  // Never open on the first render, so reading the window's size is safe.
  const { width, height } = useWindowDimensions();
  const wide = width >= 720;
  const art = book.cast;
  if (!art) return null;
  const faceSize = wide ? 64 : 46;
  const others = heroHair.filter((hair) => hair !== look.hair && hair !== 'none').slice(0, hints);
  return (
    <SilkProvider theme={themes.light}>
      <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
        <Dialog.Content
          testID="keep-hero"
          style={[styles.panel, { width: Math.min(width - 24, 860), maxHeight: height - 24 }]}
        >
          <View style={[styles.body, wide && styles.bodyWide]}>
            <View style={[styles.art, wide && styles.artWide]}>
              <View style={styles.hero}>
                <HeroCloseUp art={art} look={look} show="whole" size={wide ? 250 : 116} />
              </View>
              <View style={[styles.more, wide && styles.moreWide]}>
                {others.map((hair) => (
                  <HeroCloseUp
                    key={hair}
                    art={art}
                    look={{ ...look, hair }}
                    show="face"
                    size={faceSize}
                  />
                ))}
                <View style={[styles.count, { width: faceSize, height: faceSize }]}>
                  <Text role="label" style={styles.countWords}>
                    {hairstylesWithAccount}+
                  </Text>
                </View>
              </View>
            </View>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.words}>
              <Text role="bodySm" tone="secondary">
                For grown-ups
              </Text>
              <Dialog.Title size={wide ? 'lg' : 'md'}>{`Keep ${name}, the hero`}</Dialog.Title>
              <Text role="body" style={styles.lead}>
                {`${name} looked great in there! With a free account, ${name}’s hero is saved for the next book, and there’s so much more to try.`}
              </Text>
              <AccountPerks />
            </ScrollView>
          </View>
          <View style={styles.foot}>
            <Button variant="ghost" tone="neutral" size="lg" onPress={onClose}>
              Maybe later
            </Button>
            <SignUpButton onPress={onClose} />
          </View>
        </Dialog.Content>
      </Dialog.Root>
    </SilkProvider>
  );
}

const styles = StyleSheet.create({
  panel: { maxWidth: 860, padding: 0, gap: 0, borderRadius: 26, overflow: 'hidden' },
  body: { flexShrink: 1 },
  bodyWide: { flexDirection: 'row' },
  art: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    padding: 12,
    backgroundColor: brand.bandViolet,
    backgroundImage: brand.bandVioletGlow,
  },
  artWide: { width: '40%', flexDirection: 'column', gap: 20, padding: 20 },
  hero: {
    borderRadius: 24,
    boxShadow: `0 0 0 2px ${brand.silverEdge}, 0 0 30px ${brand.silverGlow}`,
  },
  more: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, flexShrink: 1 },
  moreWide: { justifyContent: 'center' },
  count: {
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: brand.silverEdge,
  },
  countWords: { color: brand.moonlight },
  scroll: { flexShrink: 1, flexGrow: 1 },
  words: { padding: 24, paddingBottom: 18 },
  lead: { marginTop: 4, marginBottom: 16 },
  foot: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
});
