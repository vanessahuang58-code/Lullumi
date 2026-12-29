import { useCache } from '@data-client/react';
import { Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import type { Language } from '@/language/language';

import { getStreak, starsInSky, stickerStar } from './streak';

interface LitWords {
  readonly lit: (stars: number) => string;
  /** On the star that brings a sticker. */
  readonly present: string;
}

const words: Readonly<Record<Language, LitWords>> = {
  en: {
    lit: (stars) => `⭐ You lit a star today! ${stars} of ${starsInSky} are shining.`,
    present: 'A present waits for you on the home page.',
  },
  es: {
    lit: (stars) => `⭐ ¡Hoy encendiste una estrella! Ya brillan ${stars} de ${starsInSky}.`,
    present: 'Te espera un regalo en la página de inicio.',
  },
  zh: {
    lit: (stars) => `⭐ 你今天点亮了一颗星星！${starsInSky}颗里已经亮了${stars}颗。`,
    present: '首页上有一份礼物在等你。',
  },
};

/** After a book that lit today's star: how many shine now. */
export function StarLit({ language }: { readonly language: Language }) {
  const streak = useCache(getStreak);
  if (!streak?.justLit) return null;
  const { lit, present } = words[language];
  return (
    <Text role="label" style={styles.center} testID="star-lit">
      {lit(streak.lit)}
      {streak.lit === stickerStar ? ` ${present}` : ''}
    </Text>
  );
}

const styles = StyleSheet.create({ center: { textAlign: 'center' } });
