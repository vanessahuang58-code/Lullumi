import { useCache, useFetch } from '@data-client/react';
import { Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useSignedIn } from '@/account/useSignedIn';
import { brand, playful, reward } from '@/theme/palette';
import { StarIcon } from '@/ui/StarIcon';
import { fluid } from '@/ui/wide';

import { getStickers, pageStars, stickersPerPage } from './stickers';

/**
 * The little meter at the top of a page: it fills with each sticker until ten
 * make a star, and opens the child's sticker page. Only for a family with an
 * account, as a visitor's stickers have no child to belong to. `big` also says
 * the count, for a page where it has room.
 */
export function StickerMeter({ big = false }: { readonly big?: boolean }) {
  return useSignedIn() ? <Meter big={big} /> : null;
}

function Meter({ big }: { readonly big: boolean }) {
  useFetch(getStickers);
  const stickers = useCache(getStickers)?.stickers ?? [];
  // It stays full until the tenth sticker is put on its page and wins the star.
  const count = Math.min(stickersPerPage, stickers.length - pageStars(stickers) * stickersPerPage);
  return (
    <Link href="/stickers" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${count} of ${stickersPerPage} stickers until your next star. Open my stickers`}
        style={big ? { ...styles.meter, ...styles.bigMeter } : styles.meter}
      >
        <View style={[styles.track, big && styles.bigTrack]}>
          <View style={[styles.fill, { width: `${(count / stickersPerPage) * 100}%` }]} />
        </View>
        {big && <Text style={styles.count}>{`${count} of ${stickersPerPage}`}</Text>}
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
    // On a phone it gives its room to the child's name before the name is cut.
    flexShrink: 100,
    minWidth: 87,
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
    // Short on a phone, where the child's name needs the room.
    width: fluid(28, 7, 96),
    height: 14,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: reward.meterTrack,
  },
  bigMeter: { height: 48, borderRadius: 24, gap: 10 },
  bigTrack: { width: fluid(120, 16, 240) },
  count: { fontFamily: playful, fontSize: 17, lineHeight: 22, color: brand.moonlight },
  fill: { height: '100%', borderRadius: 7, backgroundColor: reward.star },
});
