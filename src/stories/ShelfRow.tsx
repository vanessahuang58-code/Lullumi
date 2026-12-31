import { Heading, Inline, Pressable, Stack, useReducedMotion } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewInstance,
  type ViewStyle,
} from 'react-native';

import { brand } from '@/theme/palette';
import { ArrowButton } from '@/ui/ArrowButton';
import { Image } from '@/ui/Image';

import type { Story } from './catalog';
import { StoryCard } from './StoryCard';

/** A book in a row, and where it opens when that isn't the library's own reader. */
export interface ShelfBook {
  readonly story: Story;
  readonly href?: Href;
  /** For a book that sleeps now: when it wakes up, such as "6 am". */
  readonly wakesAt?: string;
}

/**
 * How a row fits its room: the widest layout whose `from` the room reaches, with
 * the least width a book gets in it and the space between two. Two books on a phone.
 */
const layouts = [
  { from: 1100, least: 235, gap: 24 },
  { from: 700, least: 200, gap: 20 },
  { from: 480, least: 165, gap: 20 },
  { from: 0, least: 120, gap: 16 },
] as const;

/** How a row of only covers fits: this many at any width, with this space between two. */
const covers = { fit: 5, gap: 14 };

/** Space inside the scrolling row's edges, so the glow of a book pointed at isn't cut off. Less than any gap. */
const glowRoom = 12;

/** A book from this width has room for bigger words. */
const bigFrom = 215;

/**
 * A named row of books, always one line. A whole number of them fills it at any
 * size, so none is cut at the edge; a swipe or the arrows bring the next ones.
 */
export function ShelfRow({
  name,
  title,
  beside,
  books,
  empty,
  coversOnly = false,
}: {
  readonly name: string;
  /** Shown in place of the plain name. */
  readonly title?: ReactNode;
  /** A control to go with the arrows. */
  readonly beside?: ReactNode;
  readonly books: readonly ShelfBook[];
  /** Shown while the row has no books. */
  readonly empty?: ReactNode;
  /** Just the pictures, five in view, where the row is a glimpse and not the page's main thing. */
  readonly coversOnly?: boolean;
}) {
  const still = useReducedMotion();
  const scroller = useRef<ScrollViewInstance>(null);
  // Measured once the page runs; until then the pre-rendered page uses a width that suits a phone.
  const [room, setRoom] = useState(0);
  const [offset, setOffset] = useState(0);

  const layout = layouts.find(({ from }) => room >= from) ?? layouts[3];
  const { gap } = coversOnly ? covers : layout;
  const fit = coversOnly
    ? covers.fit
    : Math.max(1, Math.floor((room + gap) / (layout.least + gap)));
  const bookWidth = room > 0 ? (room + gap) / fit - gap : 150;
  const last = books.length * (bookWidth + gap) - gap - room;
  const turn = (by: 1 | -1) =>
    scroller.current?.scrollTo({ x: offset + by * (room + gap), animated: !still });
  // Other books on the shelf, such as only the bedtime ones, start from the first.
  const first = books[0]?.story.id;
  useEffect(() => scroller.current?.scrollTo({ x: 0, animated: false }), [first]);

  return (
    <Stack gap="3">
      <Inline justify="between" align="center" wrap="wrap" gap="2">
        {title ?? (
          <Heading level="2" size={bookWidth >= bigFrom ? 'md' : 'sm'} style={styles.name}>
            {name}
          </Heading>
        )}
        <Inline gap="4" align="center" wrap="nowrap" style={styles.controls}>
          {beside}
          {room > 0 && books.length > fit ? (
            <>
              <ArrowButton
                to="previous"
                label={`Books before these in ${name}`}
                disabled={offset < 2}
                onPress={() => turn(-1)}
              />
              <ArrowButton
                to="next"
                label={`More books in ${name}`}
                disabled={offset > last - 2}
                onPress={() => turn(1)}
              />
            </>
          ) : null}
        </Inline>
      </Inline>
      {books.length === 0 ? (
        empty
      ) : (
        <ScrollView
          ref={scroller}
          horizontal
          showsHorizontalScrollIndicator={false}
          // For the phone apps; the browser has `snap`.
          snapToInterval={bookWidth + gap}
          decelerationRate="fast"
          style={snap.row}
          contentContainerStyle={[styles.row, { gap }]}
          accessibilityLabel={`${name}, ${storyCount(books.length)}`}
          onLayout={(event) => setRoom(event.nativeEvent.layout.width - 2 * glowRoom)}
          onScroll={(event) => setOffset(event.nativeEvent.contentOffset.x)}
          scrollEventThrottle={100}
        >
          {books.map(({ story, href, wakesAt }) => (
            <View key={story.id} style={[snap.book, { width: bookWidth }]}>
              {coversOnly ? (
                <Cover story={story} href={href} />
              ) : (
                <StoryCard story={story} href={href} wakesAt={wakesAt} big={bookWidth >= bigFrom} />
              )}
            </View>
          ))}
        </ScrollView>
      )}
    </Stack>
  );
}

function Cover({ story, href }: ShelfBook) {
  return (
    <Link href={href ?? { pathname: '/read', params: { book: story.id } }} asChild>
      <Pressable
        style={styles.cover}
        accessibilityRole="link"
        accessibilityLabel={`Open ${story.title}`}
      >
        <Image source={story.cover} style={styles.picture} accessible={false} alt="" />
      </Pressable>
    </Link>
  );
}

/** "1 story" or "12 stories". */
export function storyCount(count: number): string {
  return count === 1 ? '1 story' : `${count} stories`;
}

/** A swipe ends with a book at the row's start, so whole ones are in view. */
const snap = StyleSheet.create({
  row: {
    scrollSnapType: 'x mandatory',
    scrollPaddingInline: glowRoom,
    margin: -glowRoom,
  } as ViewStyle,
  book: { scrollSnapAlign: 'start' } as ViewStyle,
});

const styles = StyleSheet.create({
  name: { flexShrink: 1 },
  controls: { marginLeft: 'auto' },
  row: { padding: glowRoom },
  // The edge is inside, so the row ends where its covers do.
  cover: { borderRadius: 14, borderWidth: 1.5, borderColor: brand.glassEdge, overflow: 'hidden' },
  picture: { width: '100%', aspectRatio: 3 / 4 },
});
