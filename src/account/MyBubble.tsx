import { useSuspense } from '@data-client/react';
import { Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { MyHero } from '@/avatar/MyHero';
import { dashboard } from '@/dashboard/places';
import { getReaderSettings } from '@/reader/settings';
import { brand, playful } from '@/theme/palette';
import { fluid } from '@/ui/wide';

import type { Account } from './session';

const faceSize = 50;

/**
 * Who is here: the child's own face and first name, which open their dashboard
 * (Vanessa, 12-30); touching the child there opens the character builder.
 * Until setup has a name, it is the grown-up's email up to the @; until there
 * is a character, the name's first letter.
 */
export function MyBubble({ account }: { readonly account: Account }) {
  const settings = useSuspense(getReaderSettings);
  const name = settings.name.split(/\s/)[0] || account.email.split('@')[0]!;
  return (
    <Link href={dashboard} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${name}, my dashboard`}
        style={styles.bubble}
      >
        <MyHero show="face" size={faceSize} otherwise={<Letter of={name} />} />
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
      </Pressable>
    </Link>
  );
}

function Letter({ of }: { readonly of: string }) {
  return (
    <View style={styles.letter}>
      <Text style={styles.name} accessible={false}>
        {of.charAt(0).toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 8,
    height: 58,
    maxWidth: fluid(170, 20, 260),
    paddingLeft: 3,
    // A small phone keeps the room for a short name.
    paddingRight: fluid(10, 3.4, 16),
    borderRadius: 29,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  name: {
    flexShrink: 1,
    fontFamily: playful,
    fontWeight: 600,
    fontSize: fluid(16, 1.3, 20),
    color: brand.moonlight,
  },
  letter: {
    width: faceSize,
    height: faceSize,
    borderRadius: faceSize / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: brand.spark,
  },
});
