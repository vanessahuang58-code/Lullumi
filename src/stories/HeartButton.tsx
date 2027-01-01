import { useCache, useController, useFetch } from '@data-client/react';
import { Button, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { getFavorites, setFavorite } from './favorites';

/** Keeps a book in the child's My Library, or takes it out again. */
export function HeartButton({ story, label }: { readonly story: string; readonly label: string }) {
  const ctrl = useController();
  // Never holds up the book's page.
  useFetch(getFavorites);
  const loved = useCache(getFavorites)?.books.includes(story) ?? false;
  return (
    <Button
      tone="accent"
      variant="soft"
      size="lg"
      style={styles.round}
      accessibilityRole="switch"
      accessibilityLabel={label}
      aria-checked={loved}
      onPress={() => ctrl.fetch(setFavorite, { story, loved: !loved })}
    >
      <Text role="headingLg" style={styles.heart} accessible={false}>
        {loved ? '💜' : '🤍'}
      </Text>
    </Button>
  );
}

const styles = StyleSheet.create({
  round: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  heart: { fontSize: 26, lineHeight: 32 },
});
