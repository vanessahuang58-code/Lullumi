import { Pressable, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useStars } from '@/stickers/useStars';
import { brand, playful } from '@/theme/palette';
import { Livens } from '@/ui/Livens';
import { StarIcon } from '@/ui/StarIcon';

/** The child's stars, and the way to the goals that win more. */
export function StarCount() {
  const stars = useStars();
  return (
    <Livens round={22}>
      <Link href="/goals" asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`${stars} ${stars === 1 ? 'star' : 'stars'}. See my goals to win more`}
          style={styles.stars}
        >
          <StarIcon size={30} />
          <Text style={styles.count}>{stars}</Text>
          <View style={styles.plus}>
            <Text style={styles.plusMark}>+</Text>
          </View>
        </Pressable>
      </Link>
    </Livens>
  );
}

const words = { fontFamily: playful, color: brand.moonlight } as const;

const styles = StyleSheet.create({
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    height: 44,
    paddingLeft: 9,
    paddingRight: 7,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundColor: brand.noteGlass,
  },
  count: { ...words, fontSize: 21, lineHeight: 26, fontWeight: 600 },
  plus: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.silverGlowDim,
  },
  plusMark: { ...words, fontSize: 21, lineHeight: 26 },
});
