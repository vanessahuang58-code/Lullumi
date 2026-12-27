import { Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { brand, playful, schemeSurfaces, reward } from '@/theme/palette';
import { StarIcon } from '@/ui/StarIcon';

import { useStars } from './useStars';

/** How many stars the child has. */
export function StarJar() {
  return <StarCount stars={useStars()} />;
}

/** A number of stars, as the child's own count shows it. */
export function StarCount({ stars }: { readonly stars: number }) {
  return (
    <View
      style={styles.jar}
      role="img"
      accessibilityLabel={`${stars} ${stars === 1 ? 'star' : 'stars'}`}
    >
      <StarIcon />
      <Text style={styles.count} accessible={false}>
        {stars}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  jar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 44,
    paddingLeft: 10,
    paddingRight: 16,
    borderRadius: 22,
    backgroundColor: reward.light,
    boxShadow: `0 2px 10px ${brand.nightShadow}`,
  },
  count: { fontFamily: playful, fontSize: 20, color: schemeSurfaces.light.textPrimary },
});
