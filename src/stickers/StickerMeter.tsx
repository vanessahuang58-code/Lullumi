import { useCache, useFetch } from '@data-client/react';
import { Pressable } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { brand, reward } from '@/theme/palette';
import { StarIcon } from '@/ui/StarIcon';
import { useHydrated } from '@/ui/useHydrated';

import { getStickers, pageStars, stickersPerPage } from './stickers';

/**
 * The little meter at the top of a page: it fills with each sticker until ten
 * make a star, and opens the child's sticker page.
 */
export function StickerMeter() {
  const hydrated = useHydrated();
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getStickers, ...args);
  const stickers = useCache(getStickers, ...args)?.stickers ?? [];
  // It stays full until the tenth sticker is put on its page and wins the star.
  const count = Math.min(stickersPerPage, stickers.length - pageStars(stickers) * stickersPerPage);
  return (
    <Link href="/stickers" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${count} of ${stickersPerPage} stickers until your next star. Open my stickers`}
        style={styles.meter}
      >
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${(count / stickersPerPage) * 100}%` }]} />
        </View>
        <StarIcon size={28} />
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  // The music button's dark glass, so the two read as one row on any page.
  meter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 44,
    paddingLeft: 14,
    paddingRight: 8,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  track: {
    width: 84,
    height: 14,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
  },
  fill: { height: '100%', borderRadius: 7, backgroundColor: reward.star },
});
