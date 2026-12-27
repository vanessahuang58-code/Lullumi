import { Heading, Inline, Stack, useReducedMotion } from '@reactive/silk-native';
import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { ArrowButton } from '@/ui/ArrowButton';
import { useWide } from '@/ui/wide';

/** On a laptop, the space between two books and the least width a book gets. */
const gap = 24;
const leastBook = 240;

/**
 * A named row of books that scrolls sideways. On a laptop the books are bigger,
 * a whole number of them fills the row, and arrows bring the next ones.
 */
export function ShelfRow({
  name,
  count,
  children,
}: {
  readonly name: string;
  readonly count: number;
  readonly children: ReactNode;
}) {
  const wide = useWide();
  const still = useReducedMotion();
  const scroller = useRef<ScrollViewInstance>(null);
  const [room, setRoom] = useState(0);
  const [offset, setOffset] = useState(0);

  const big = wide && room > 0;
  const fit = Math.floor((room + gap) / (leastBook + gap));
  const bookWidth = (room + gap) / fit - gap;
  const last = Math.ceil(count * (bookWidth + gap) - gap - room);
  // Other books on the shelf, such as only the bedtime ones, start from the first.
  useEffect(() => scroller.current?.scrollTo({ x: 0, animated: false }), [count]);
  const turn = (by: 1 | -1) =>
    scroller.current?.scrollTo({ x: offset + by * (room + gap), animated: !still });

  return (
    <Stack gap="3">
      <Inline justify="between" align="center" wrap="nowrap">
        <Heading level="2" size={big ? 'md' : 'sm'} style={styles.name}>
          {name}
        </Heading>
        {big && count > fit ? (
          <Inline gap="4" wrap="nowrap">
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
          </Inline>
        ) : null}
      </Inline>
      <ScrollView
        ref={scroller}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[styles.row, big && styles.bigRow]}
        accessibilityLabel={`${name}, ${storyCount(count)}`}
        onLayout={(event) => setRoom(event.nativeEvent.layout.width)}
        onScroll={(event) => setOffset(event.nativeEvent.contentOffset.x)}
        scrollEventThrottle={100}
      >
        {Children.map(children, (book) => (
          <View style={[styles.book, big && { width: bookWidth }]}>{book}</View>
        ))}
      </ScrollView>
    </Stack>
  );
}

/** "1 story" or "12 stories". */
export function storyCount(count: number): string {
  return count === 1 ? '1 story' : `${count} stories`;
}

const styles = StyleSheet.create({
  name: { flexShrink: 1 },
  row: { gap: 16, paddingBottom: 4 },
  bigRow: { gap },
  book: { width: 150 },
});
