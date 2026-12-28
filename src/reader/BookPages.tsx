import { Stack } from '@reactive/silk-native';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { tokens } from '@/reading/words';
import type { StoryVersion } from '@/stories/starter/reading';
import type { StarterStory } from '@/stories/starter/types';

import type { Picture } from './books';
import type { MovingDetails } from './moving/types';
import { MovingPicture } from './MovingPicture';
import type { EchoGlow } from './RepeatAfterMe';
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
 * together. Two pages sit side by side like an open book, or with `onePicture`
 * share the first one's painting beside the words; on a phone everything is stacked.
 */
export function BookPages({
  pages,
  onePicture,
  night,
  onWord,
  glow,
  markNewWords,
  saved,
}: {
  readonly pages: readonly PageShown[];
  readonly onePicture: boolean;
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
            roomy={onePicture && pages.length > 1}
          />
        );
      })}
    </Stack>
  ));

  if (pages.length === 1) {
    return (
      <Stack gap="4">
        {paintings}
        {words}
      </Stack>
    );
  }
  if (onePicture) {
    const side = [styles.chapterSide, { maxWidth: sideWidth(0) }];
    return (
      <View style={[styles.sides, styles.chapter]}>
        <View style={side}>{paintings[0]}</View>
        <View style={side}>{words}</View>
      </View>
    );
  }
  const longest = Math.max(...pages.map(({ line = '', text }) => line.length + text.length));
  return (
    <View style={styles.sides}>
      {pages.map(({ label }, i) => (
        <View key={label} style={[styles.side, { maxWidth: sideWidth(longest) }]}>
          {paintings[i]}
          {words[i]}
        </View>
      ))}
    </View>
  );
}

/** The space above and below a painting that the page's edges and the buttons take. */
const aroundPainting = 190;
const lettersInLine = 36;
const lineHeight = 34;

/**
 * How wide one side of the book gets. Its square painting is as tall as it is
 * wide, so on a low window it leaves room for this many letters under it. The
 * browser works it out; the app's iPhone and iPad screens are tall enough.
 */
function sideWidth(lettersBelow: number): ViewStyle['maxWidth'] {
  if (Platform.OS !== 'web') return '100%';
  const below = Math.ceil(lettersBelow / lettersInLine) * lineHeight;
  // The browser takes any CSS length where React Native's types want a number.
  return `max(360px, 100vh - ${aroundPainting + below}px)` as `${number}%`;
}

const styles = StyleSheet.create({
  sides: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  // The words level with the middle of the painting. The painting is on the
  // right, under the music button, but first when they wrap.
  chapter: { flexDirection: 'row-reverse', alignItems: 'center' },
  // Two of these fit beside each other on a tablet, and wrap under each other on a phone.
  side: { flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0, gap: 16 },
  // An upright tablet has room for the painting above the words.
  chapterSide: { flexGrow: 1, flexShrink: 1, flexBasis: 420, minWidth: 0, gap: 16 },
});
