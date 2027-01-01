import { StyleSheet, View } from 'react-native';

import gift from '@/assets/streak/gift.png';
import place from '@/assets/streak/place.png';
import star from '@/assets/streak/star.png';
import lumi from '@/assets/avatar/pets/cut/lumi.png';
import { storybook } from '@/theme/palette';
import { Image } from '@/ui/Image';

import { starsInSky, stickerStar } from './streak';

/** Where each star's middle sits, in percent of the sky. */
const spots = [
  { x: 13, y: 56 },
  { x: 30, y: 38 },
  { x: 50, y: 31 },
  { x: 70, y: 38 },
  { x: 87, y: 56 },
] as const satisfies { length: typeof starsInSky };

/** Lumi under the child's five stars, with a present over each star still to bring one. */
export function StarSky({
  lit,
  unopened,
}: {
  readonly lit: number;
  /** Whether the last lit star's present is still to be opened. */
  readonly unopened: boolean;
}) {
  return (
    <View
      style={styles.sky}
      accessible
      role="img"
      aria-label={`${lit} of ${starsInSky} stars are shining`}
      testID="star-sky"
    >
      <Image source={lumi} style={styles.lumi} contentFit="contain" />
      {spots.map(({ x, y }, i) => {
        const at = { left: `${x}%`, top: `${y}%` } as const;
        const number = i + 1;
        const shines = number <= lit;
        const toCome = number > lit || (number === lit && unopened);
        return (
          <View key={i} style={[styles.spot, at]}>
            {shines ? <View style={styles.glow} /> : null}
            <Image source={shines ? star : place} style={styles.star} contentFit="contain" />
            {toCome && (number === stickerStar || number === starsInSky) ? (
              <Image
                source={gift}
                style={number === starsInSky ? styles.bigGift : styles.gift}
                contentFit="contain"
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const starSize = 54;
const styles = StyleSheet.create({
  sky: { width: '100%', maxWidth: 420, aspectRatio: 1.2, alignSelf: 'center' },
  lumi: { position: 'absolute', left: '26%', bottom: 0, width: '48%', height: '52%' },
  spot: {
    position: 'absolute',
    width: starSize,
    height: starSize,
    margin: -starSize / 2,
    alignItems: 'center',
  },
  star: { width: starSize, height: starSize },
  glow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 2,
    height: 2,
    boxShadow: `0 0 34px 24px ${storybook.goldGlow}`,
  },
  // They sit on their star's top point.
  gift: { position: 'absolute', bottom: starSize - 4, width: 34, height: 40 },
  bigGift: { position: 'absolute', bottom: starSize - 4, width: 46, height: 54 },
});
