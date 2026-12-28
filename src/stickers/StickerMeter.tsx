import { useCache, useFetch } from '@data-client/react';
import { Pressable } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useSignedIn } from '@/account/useSignedIn';
import { brand, reward } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { StarIcon } from '@/ui/StarIcon';
import { fluid } from '@/ui/wide';

import { stickerArt, stickerFriends } from './art';
import { getStickers, pageStars, stickersPerPage } from './stickers';

/**
 * The little meter at the top of a page: it fills with each sticker until ten
 * make a star, and opens the child's sticker page. Only for a family with an
 * account, as a visitor's stickers have no child to belong to.
 */
export function StickerMeter() {
  return useSignedIn() ? <Meter /> : null;
}

function Meter() {
  const { page, label } = useThisPage();
  return (
    <Link href="/stickers" asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={label} style={styles.meter}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${(page.length / stickersPerPage) * 100}%` }]} />
        </View>
        <StarIcon size={28} />
      </Pressable>
    </Link>
  );
}

/**
 * The page being filled as ten stickers (Vanessa, 12-28): the ones won in
 * color, the ones to come dim. It opens the sticker page.
 */
export function StickerRow() {
  const { page, next, label } = useThisPage();
  return (
    <Link href="/stickers" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={label}
        style={{ ...styles.meter, ...styles.row }}
      >
        {Array.from({ length: stickersPerPage }, (_, i) => {
          const { friend, gold } = page[i] ?? {
            friend: stickerFriends[(next + i - page.length) % stickerFriends.length]!,
            gold: false,
          };
          return (
            <Image
              key={i}
              source={stickerArt[friend][gold ? 1 : 0]}
              contentFit="contain"
              accessible={false}
              style={[styles.sticker, i >= page.length && styles.toCome]}
            />
          );
        })}
      </Pressable>
    </Link>
  );
}

/** The stickers on the page being filled, and how many the child has won in all. */
function useThisPage() {
  useFetch(getStickers);
  const stickers = useCache(getStickers)?.stickers ?? [];
  // It stays full until the tenth sticker is put on its page and wins the star.
  const from = pageStars(stickers) * stickersPerPage;
  const page = stickers.slice(from, from + stickersPerPage);
  const label = `${page.length} of ${stickersPerPage} stickers until your next star. Open my stickers`;
  return { page, next: stickers.length, label };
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
  row: { height: 54, borderRadius: 27, gap: fluid(3, 0.8, 7), paddingLeft: 14, paddingRight: 14 },
  sticker: { width: fluid(21, 7.2, 38), height: 38 },
  // Dimmed without a CSS filter, which Safari draws badly.
  toCome: { opacity: 0.28 },
  fill: { height: '100%', borderRadius: 7, backgroundColor: reward.star },
});
