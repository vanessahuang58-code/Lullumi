import { Heading, Stack } from '@reactive/silk-native';
import { Children, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

/** A named row of books that scrolls sideways. */
export function ShelfRow({
  name,
  count,
  children,
}: {
  readonly name: string;
  readonly count: number;
  readonly children: ReactNode;
}) {
  return (
    <Stack gap="3">
      <Heading level="2" size="sm">
        {name}
      </Heading>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        accessibilityLabel={`${name}, ${storyCount(count)}`}
      >
        {Children.map(children, (book) => (
          <View style={styles.book}>{book}</View>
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
  row: { gap: 16, paddingBottom: 4 },
  book: { width: 150 },
});
