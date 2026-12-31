import { Pressable, Text } from '@reactive/silk-native';
import { Link, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

/** A place on a shelf that waits for its first book; with `href`, a tap goes to where one comes from. */
export function EmptyShelf({
  icon,
  text,
  href,
}: {
  readonly icon: string;
  readonly text: string;
  readonly href?: Href;
}) {
  const inside = (
    <>
      <Text role="headingLg" accessible={false}>
        {icon}
      </Text>
      <Text role="body" style={styles.words}>
        {text}
      </Text>
    </>
  );
  if (!href) return <View style={styles.place}>{inside}</View>;
  return (
    <Link href={href} asChild>
      <Pressable style={styles.place} accessibilityRole="link" accessibilityLabel={text}>
        {inside}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  place: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 84,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: brand.violetGlow,
  },
  words: { flexShrink: 1 },
});
