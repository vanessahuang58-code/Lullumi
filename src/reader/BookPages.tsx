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
  const words = pages.reduce((count, page) => count + page.split(/\s+/).length, 0);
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
    return (
      <View style={[styles.sides, styles.wordsLeft]}>
        <View style={styles.side}>{paintings[0]}</View>
        <View style={styles.side}>{words}</View>
      </View>
    );
  }
  return (
    <View style={[styles.sides, styles.openBook]}>
      {pages.map(({ label }, i) => (
        <View key={label} style={styles.side}>
          {paintings[i]}
          {words[i]}
        </View>
      ))}
    </View>
  );
}

/** The app's iPhone and iPad screens are tall enough; a laptop's window may not be. */
const openWidth = Platform.select<ViewStyle['maxWidth']>({
  web: 'max(640px, 200vh - 800px)' as `${number}%`,
  default: '100%',
});

const styles = StyleSheet.create({
  sides: { flexDirection: 'row', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' },
  // The painting on the right, under the music button, but first when they wrap.
  wordsLeft: { flexDirection: 'row-reverse' },
  // Smaller on a low window, so the words under the paintings show without scrolling.
  openBook: { width: '100%', maxWidth: openWidth, alignSelf: 'center' },
  // Two of these fit beside each other on a tablet, and wrap under each other on a phone.
  side: { flexGrow: 1, flexShrink: 1, flexBasis: 300, minWidth: 0, gap: 16 },
});
