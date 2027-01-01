import { Stack, useTheme } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { MusicCorner } from '@/modes/MusicButton';
import { tokens } from '@/reading/words';
import type { StoryVersion } from '@/stories/starter/reading';
import type { StarterStory } from '@/stories/starter/types';
import { cssSize } from '@/ui/wide';

import type { Picture } from './books';
import { toneOf } from './bookTones';
import type { MovingDetails } from './moving/types';
import { MovingPicture } from './MovingPicture';
import { bookEdge, OpenBook, useSpread } from './OpenBook';
import type { BookLook } from './settings';
import { PageWords } from './WordHelp';

/** Two pages with more words than this on each are too much to read at once. */
const mostWordsInPairs = 60;

/**
 * Whether two pages of a story fit on screen together. The long books put as
 * many words on one page as others do on two, so they stay one page at a time.
 */
export function fitsInPairs(story: StarterStory, { age, level }: StoryVersion): boolean {
  const pages = story.text[age][level];
  const words = pages.reduce((count, page) => count + tokens(page).length, 0);
  return words <= pages.length * mostWordsInPairs;
}

/** What a page says: the line the child's last answer added, if any, before its own words. */
export interface WordsOnPage {
  readonly line: string | undefined;
  readonly text: string;
}

export interface PageShown extends WordsOnPage {
  readonly picture: Picture;
  readonly details: MovingDetails | undefined;
  /** What the picture is called: "Page 3 of 12". */
  readonly label: string;
}

/**
 * An open book with the pages on screen: their paintings and words, big enough
 * to read together. On a wide screen a story page takes both sides, the
 * painting on the left and its words on the right; in the two-page look each
 * story page has a side, and in a chapter book two of them share the first
 * one's painting. On a phone, or an upright tablet with one story page,
 * everything is on one page, the words under the painting.
 */
export function BookPages({
  story,
  pages,
  turning,
  look,
  night,
  onWord,
  markNewWords,
  saved,
  read,
  cover,
  hear,
}: {
  /** The book's story id, which picks its colors. */
  readonly story: string;
  readonly pages: readonly PageShown[];
  /** This page is turning over, with these pages before or after it on the other side. */
  readonly turning:
    { readonly other: readonly PageShown[]; readonly to: 'left' | 'right' } | undefined;
  readonly look: BookLook;
  readonly night: boolean;
  /** Opens a tapped word's card; leave out where words can't be tapped. */
  readonly onWord: ((word: string, printed: string) => void) | undefined;
  readonly markNewWords: boolean;
  readonly saved: ReadonlySet<string>;
  /** How far into the book these pages are, from 0 to 1. */
  readonly read: number;
  /** The front of the closed book, which opens on these pages. */
  readonly cover: ReactNode;
  /** The button that reads the pages aloud, in front of their first sentence. */
  readonly hear: ReactNode;
}) {
  const dark = useTheme().theme.colorScheme === 'dark';
  const eachOnASide = look === 'open' && pages.length > 1;
  const spread = useSpread(eachOnASide);

  const painting = ({ picture, details, label }: PageShown) => (
    <MovingPicture
      key={label}
      picture={picture}
      details={details}
      label={label}
      night={night}
      // A tap makes it wiggle: Day mode's playful touch.
      playful={!night}
    />
  );
  const words = ({ label, line, text }: PageShown, at = 0) => (
    <Stack key={label} gap="4">
      {[line, text].map((part, i) =>
        part === undefined ? null : (
          <PageWords
            key={i}
            text={part}
            onWord={onWord}
            markNewWords={markNewWords}
            saved={saved}
            secondary={i === 0}
            big={spread && !eachOnASide}
            lead={at === 0 && i === (line === undefined ? 1 : 0) ? hear : undefined}
          />
        ),
      )}
    </Stack>
  );
  /** A painting over its words, as big as leaves those of `together` on the screen. */
  const under = (page: PageShown, together: readonly PageShown[], inLine: number, at = 0) => (
    <View key={page.label} style={styles.under}>
      <View style={[styles.painting, { maxWidth: paintingWidth(together, inLine) }]}>
        {painting(page)}
      </View>
      <View>{words(page, at)}</View>
    </View>
  );

  const leftPage = (shown: readonly PageShown[]) => {
    if (eachOnASide) return under(shown[0]!, shown, lettersInLine);
    return (
      <View style={[styles.painting, { maxWidth: paintingWidth() }]}>{painting(shown[0]!)}</View>
    );
  };
  const rightPage = (shown: readonly PageShown[]) => {
    if (!spread) {
      return look === 'chapter' ? (
        <View style={styles.under}>
          <View style={styles.painting}>{painting(shown[0]!)}</View>
          {shown.map(words)}
        </View>
      ) : (
        <View style={styles.stacked}>
          {shown.map((page, at) => under(page, [page], lettersInWideLine, at))}
        </View>
      );
    }
    // The story can end on a left page.
    if (eachOnASide) return shown[1] && under(shown[1], shown, lettersInLine, 1);
    return <View style={styles.words}>{shown.map(words)}</View>;
  };

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scrolled}>
        <View style={[styles.around, spread && styles.aroundSpread]}>
          <OpenBook
            tone={toneOf(story)}
            dark={dark}
            spread={spread}
            left={spread ? leftPage(pages) : undefined}
            right={rightPage(pages)}
            read={read}
            cover={cover}
            turning={
              turning && {
                to: turning.to,
                back: spread && turning.other.length > 0 ? leftPage(turning.other) : undefined,
              }
            }
          />
        </View>
        {turning ? null : <MusicCorner />}
      </ScrollView>
    </View>
  );
}

/** The space above and below a painting that the book's edges and the buttons take. */
const aroundPainting = 250;
/** How many letters fit in a line under a painting, on one side of a wide book. */
const lettersInLine = 42;
/** The same on an upright tablet, where the book is one page wide. */
const lettersInWideLine = 64;
const lineHeight = 34;
/** However low the window, a painting is at least this wide. */
const leastPainting = 240;
/** Above each paragraph under a painting. */
const gap = 16;

/**
 * How wide a painting gets. It is square, so on a low window it leaves room for
 * `wordsUnder`, those of the page with the most. The iPhone and iPad app's
 * screens are tall enough.
 */
function paintingWidth(wordsUnder: readonly WordsOnPage[] = [], inLine = lettersInLine) {
  const heights = wordsUnder.map(({ line, text }) =>
    [line, text].reduce(
      (height, part) =>
        part ? height + gap + Math.ceil(part.length / inLine) * lineHeight : height,
      0,
    ),
  );
  const under = Math.max(0, ...heights);
  return cssSize(`max(${leastPainting}px, 100vh - ${aroundPainting + under}px)`, '100%' as const);
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  // The book is as tall as the screen has room for, and grows when its words need more.
  scrolled: { flexGrow: 1 },
  around: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
    // Clears the music button.
    paddingTop: 68,
    paddingBottom: bookEdge.foot,
    // The left page's edge shows too.
    paddingLeft: 24,
    paddingRight: bookEdge.side,
  },
  aroundSpread: {
    maxWidth: cssSize('clamp(900px, 165vh - 200px, 1500px)', 1500),
    // The music button sits beside it.
    paddingTop: 28,
    paddingLeft: 68,
    paddingRight: 68,
  },
  under: { alignItems: 'center', gap },
  stacked: { gap: 32 },
  words: { gap },
  painting: { width: '100%', alignSelf: 'center' },
});
