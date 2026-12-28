import { Stack } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { tokens } from '@/reading/words';
import type { StoryVersion } from '@/stories/starter/reading';
import type { StarterStory } from '@/stories/starter/types';
import { cssSize } from '@/ui/wide';

import type { Picture } from './books';
import type { MovingDetails } from './moving/types';
import { MovingPicture } from './MovingPicture';
import type { EchoGlow } from './RepeatAfterMe';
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

interface PageShown extends WordsOnPage {
  readonly picture: Picture;
  readonly details: MovingDetails | undefined;
  /** What the picture is called: "Page 3 of 12". */
  readonly label: string;
}

/**
 * The pages on screen: each one's painting, then its words, big enough to read
 * together. A picture book has the words under the painting. In the other looks
 * two pages sit side by side like an open book, or in a chapter book share the
 * first one's painting beside the words, as a page on its own does; on a phone
 * everything is stacked.
 */
export function BookPages({
  pages,
  look,
  night,
  onWord,
  glow,
  markNewWords,
  saved,
}: {
  readonly pages: readonly PageShown[];
  readonly look: BookLook;
  readonly night: boolean;
  /** Opens a tapped word's card; leave out when word help is off. */
  readonly onWord: ((word: string, printed: string) => void) | undefined;
  /** The words being repeated, counted over all the words shown. */
  readonly glow: EchoGlow | undefined;
  readonly markNewWords: boolean;
  readonly saved: ReadonlySet<string>;
}) {
  const paintings = pages.map(({ picture, details, label }) => (
    <MovingPicture
      key={label}
      picture={picture}
      details={details}
      label={label}
      night={night}
      // A tap makes it wiggle: Day mode's playful touch.
      playful={!night}
    />
  ));

  const beside = look === 'chapter' || (look === 'open' && pages.length === 1);

  let counted = 0;
  const words = pages.map(({ label, line, text }) => (
    <Stack key={label} gap="4">
      {[line, text].map((part, i) => {
        if (part === undefined) return null;
        const start = counted;
        const all = tokens(part);
        counted += all.length;
        return (
          <PageWords
            key={i}
            text={part}
            onWord={onWord}
            markNewWords={markNewWords}
            saved={saved}
            glowing={glow && all.map((_, at) => at + start >= glow.from && at + start < glow.to)}
            turn={glow?.turn}
            follow
            secondary={i === 0}
            big={beside}
          />
        );
      })}
    </Stack>
  ));

  if (look === 'picture') {
    return (
      <View style={styles.under}>
        <View
          style={[
            styles.painting,
            { maxWidth: paintingWidth(pages, leastPainting, lettersInWideLine) },
          ]}
        >
          {paintings}
        </View>
        <View>{words}</View>
      </View>
    );
  }
  if (beside) {
    const half = [styles.side, styles.besideSide, { maxWidth: paintingWidth([], leastBeside) }];
    return (
      <View style={[styles.sides, styles.beside]}>
        <View style={half}>{paintings[0]}</View>
        <View style={half}>{words}</View>
      </View>
    );
  }
  return (
    <View style={styles.sides}>
      {pages.map(({ label }, i) => (
        <View key={label} style={[styles.side, { maxWidth: paintingWidth(pages, leastSide) }]}>
          <View style={[styles.painting, { maxWidth: paintingWidth(pages) }]}>{paintings[i]}</View>
          {words[i]}
        </View>
      ))}
    </View>
  );
}

/** The space above and below a painting that the page's edges and the buttons take. */
const aroundPainting = 190;
/** How many letters fit in a line under a painting that shares the screen with another page's. */
const lettersInLine = 42;
/** The same in a picture book, whose words are as wide as the page. */
const lettersInWideLine = 64;
const lineHeight = 34;
/** However low the window, a painting is at least this wide. */
const leastPainting = 300;
/** Words get a column at least this wide, when the screen has it: beside a painting, and under one. */
const leastBeside = 360;
const leastSide = 480;
/** Above each paragraph under a painting. */
const gap = 16;

/**
 * How wide a painting gets, or the column that holds it: at least `least`. The
 * painting is square, so on a low window it leaves room for `wordsUnder`, those
 * of the page with the most. The iPhone and iPad app's screens are tall enough.
 */
function paintingWidth(
  wordsUnder: readonly WordsOnPage[] = [],
  least = leastPainting,
  inLine = lettersInLine,
) {
  const heights = wordsUnder.map(({ line, text }) =>
    [line, text].reduce(
      (height, part) =>
        part ? height + gap + Math.ceil(part.length / inLine) * lineHeight : height,
      0,
    ),
  );
  const under = Math.max(0, ...heights);
  return cssSize(`max(${least}px, 100vh - ${aroundPainting + under}px)`, '100%' as const);
}

const styles = StyleSheet.create({
  under: { alignItems: 'center', gap },
  painting: { width: '100%', alignSelf: 'center' },
  sides: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  // The words level with the middle of the painting. The painting is on the
  // right, under the music button, but first when they wrap.
  beside: { flexDirection: 'row-reverse', alignItems: 'center' },
  // Two of these fit beside each other on a tablet, and wrap under each other on a phone.
  side: { flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0, gap },
  // An upright tablet has room for the painting above the words.
  besideSide: { flexBasis: 420 },
});
