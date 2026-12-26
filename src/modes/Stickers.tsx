import { Inline, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { StyleSheet, View } from 'react-native';

import { allStories } from '@/stories/catalog';
import { brand, modeColors } from '@/theme/palette';
import { InfoTip } from '@/ui/InfoTip';

import { stickerParts, type Sticker } from './treasure';

/** How stickers are earned, behind an ⓘ beside the sticker book. */
export function StickersTip({ words = englishTip }: { readonly words?: StickersTipWords }) {
  return <InfoTip label={words.label}>{words.about}</InfoTip>;
}

export interface StickersTipWords {
  readonly label: string;
  readonly about: string;
}

export const englishTip: StickersTipWords = {
  label: 'About stickers',
  about: 'Finish a book for a sticker. Reading pages out loud earns shiny ones, and magic stars.',
};

/** Every story by its id, for the covers on story stickers. */
const storyById = new Map(allStories.map((story) => [story.id, story]));

/** Whether finishing a story gives a sticker: its cover, so only a library story does. */
export const givesSticker = (story: string) => storyById.has(story);

/** Sticker slots in a row of the book. */
const perRow = 5;

/**
 * The sticker book: a round sticker for each finished story (its cover), each
 * few pages read aloud and each rare find, then empty slots to the end of the
 * row, waiting to be filled.
 */
export function Stickers({
  stickers: earned,
  fresh,
}: {
  readonly stickers: readonly Sticker[];
  /** A sticker just earned, ringed in gold. */
  readonly fresh?: Sticker;
}) {
  // A story's sticker stays saved if the story leaves the library, but shows only while it's here.
  const stickers = earned.filter((sticker) => coverOf(sticker) !== null);
  const empty = stickers.length === 0 ? perRow : (perRow - (stickers.length % perRow)) % perRow;
  return (
    <Inline gap="2" wrap="wrap" accessibilityLabel={`${stickers.length} stickers`}>
      {stickers.map((sticker, index) => (
        <StickerFace key={`${sticker}-${index}`} sticker={sticker} fresh={sticker === fresh} />
      ))}
      {Array.from({ length: empty }, (_, slot) => (
        <View key={slot} style={[styles.sticker, styles.slot]} />
      ))}
    </Inline>
  );
}

function StickerFace({ sticker, fresh }: { readonly sticker: Sticker; readonly fresh: boolean }) {
  const { kind, what } = stickerParts(sticker);
  const story = coverOf(sticker);
  if (story) {
    return (
      <Image
        source={story.cover}
        style={[styles.sticker, fresh && styles.fresh]}
        accessibilityLabel={`Sticker: ${story.title}`}
        accessibilityRole="image"
      />
    );
  }
  return (
    <View
      style={[
        styles.sticker,
        styles.emoji,
        kind === 'read' && styles.shiny,
        kind === 'rare' && styles.rare,
        fresh && styles.fresh,
      ]}
      accessibilityLabel={
        kind === 'rare'
          ? `Rare sticker ${what}`
          : kind === 'read'
            ? `Reading sticker ${what}`
            : `Sticker ${what}`
      }
      accessibilityRole="image"
    >
      <Text role="headingLg" accessible={false}>
        {what}
      </Text>
    </View>
  );
}

const size = 52;

const styles = StyleSheet.create({
  sticker: {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth: 3,
    borderColor: brand.moonlight,
  },
  emoji: { alignItems: 'center', justifyContent: 'center', backgroundColor: brand.moonlight },
  shiny: { borderColor: brand.honey },
  rare: { borderColor: brand.twilight, boxShadow: `0 0 10px 2px ${brand.starGlow}` },
  fresh: { borderColor: brand.honey },
  slot: { borderStyle: 'dashed', borderColor: modeColors.stickerSlot, borderWidth: 2 },
});

/** The story a story sticker shows; undefined for other stickers, null for a story no longer here. */
function coverOf(sticker: Sticker) {
  const { kind, what } = stickerParts(sticker);
  if (kind !== 'story') return undefined;
  return storyById.get(what) ?? null;
}
