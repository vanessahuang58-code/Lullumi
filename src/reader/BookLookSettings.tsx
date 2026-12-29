import { a11yState, Inline, Pressable, Stack, Text, useTheme } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { GlowHeading } from '@/ui/GlowHeading';
import { InfoTip } from '@/ui/InfoTip';

import { bookLookOf, bookLooks, type BookLook, type ReaderSettings } from './settings';

const names: Readonly<Record<BookLook, string>> = {
  picture: 'Picture book',
  open: 'Open book',
  chapter: 'Chapter book',
};

const notes: Readonly<Record<BookLook, string>> = {
  picture: '1 page, 1 picture',
  open: '2 pages, 2 pictures',
  chapter: '2 pages, 1 picture',
};

const about =
  'It’s up to you. Until you pick, it’s our pick for your child’s grade: one page up to 2nd grade, an open book from 3rd. On a phone, two pages sit one under the other. Our longest books already have a lot of words on each page, so they always show one page at a time.';

/** How books look, for a grown-up to pick: three small drawings of a book on screen. */
export function BookLookSettings({
  settings,
  onChange,
}: {
  readonly settings: Pick<ReaderSettings, 'bookLook' | 'grade'>;
  readonly onChange: (look: BookLook) => void;
}) {
  const picked = bookLookOf(settings);
  const ourPick = bookLookOf({ ...settings, bookLook: null });
  const { semantic } = useTheme().theme;
  const { accent, neutral } = semantic.color.tones;
  return (
    <Stack gap="3">
      <Inline gap="2" align="center" wrap="nowrap">
        <GlowHeading level="2" size="md">
          How books look
        </GlowHeading>
        <InfoTip label="About how books look">{about}</InfoTip>
      </Inline>
      <Inline
        gap="2"
        wrap="wrap"
        align="stretch"
        accessibilityRole="radiogroup"
        accessibilityLabel="How books look"
      >
        {bookLooks.map((look) => {
          const selected = look === picked;
          return (
            <Pressable
              key={look}
              accessibilityRole="radio"
              accessibilityLabel={`${names[look]}: ${notes[look]}${look === ourPick ? ', our pick' : ''}`}
              {...a11yState({ checked: selected })}
              onPress={() => onChange(look)}
              style={[
                styles.card,
                { borderColor: selected ? accent.solid : neutral.border },
                selected && { backgroundColor: accent.subtle },
              ]}
            >
              <LittleBook look={look} ink={selected ? accent.solid : neutral.border} />
              <Text role="label" style={styles.center}>
                {names[look]}
              </Text>
              <Text role="bodySm" tone="secondary" style={styles.center}>
                {notes[look]}
              </Text>
              {look === ourPick ? (
                <Text role="bodySm" tone="accent" style={styles.center}>
                  ⭐ Our pick
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </Inline>
    </Stack>
  );
}

/** A tiny drawing of the book: blocks are pictures, bars are words. */
function LittleBook({ look, ink }: { readonly look: BookLook; readonly ink: string }) {
  const picture = <View style={[styles.picture, { backgroundColor: ink }]} />;
  const words = (lines: number) =>
    Array.from({ length: lines }, (_, i) => (
      <View key={i} style={[styles.line, { backgroundColor: ink }]} />
    ));
  const page = (
    <View style={styles.page}>
      {picture}
      {words(2)}
    </View>
  );
  return (
    <View style={styles.book} aria-hidden>
      {look === 'chapter' ? <View style={styles.page}>{words(5)}</View> : page}
      {look === 'open' ? page : null}
      {look === 'chapter' ? <View style={styles.page}>{picture}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexGrow: 1,
    flexShrink: 1,
    // Three in a row on a phone too.
    flexBasis: 88,
    alignItems: 'center',
    gap: 6,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderWidth: 2,
    borderRadius: 18,
  },
  center: { textAlign: 'center' },
  book: { flexDirection: 'row', gap: 8, height: 60, alignItems: 'center' },
  page: { width: 36, gap: 5 },
  picture: { height: 32, borderRadius: 6 },
  line: { height: 4, borderRadius: 2 },
});
