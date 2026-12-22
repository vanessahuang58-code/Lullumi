import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import bunnyBody from '@/assets/crew/lowpoly/bunny-body.webp';
import bunnyHead from '@/assets/crew/lowpoly/bunny-head.webp';
import catBody from '@/assets/crew/lowpoly/cat-body.webp';
import catHead from '@/assets/crew/lowpoly/cat-head.webp';
import foxBody from '@/assets/crew/lowpoly/fox-body.webp';
import foxHead from '@/assets/crew/lowpoly/fox-head.webp';
import moonmoths from '@/assets/crew/lowpoly/moonmoths.webp';
import wolfBody from '@/assets/crew/lowpoly/wolf-body.webp';
import wolfHead from '@/assets/crew/lowpoly/wolf-head.webp';
import { brand } from '@/theme/palette';

/**
 * The friends painted in the low-poly "our world" style (project file
 * brand-style/companions-lowpoly.png), each cut into a body and a head
 * the same size, w × h, laid one on the other.
 */
const painted = {
  lumi: { body: foxBody, head: foxHead, w: 258, h: 275 },
  luna: { body: wolfBody, head: wolfHead, w: 187, h: 269, star: true },
  dream: { body: bunnyBody, head: bunnyHead, w: 222, h: 295 },
  nova: { body: catBody, head: catHead, w: 178, h: 228 },
} as const;
/** The three moonmoths, already put together in one picture. */
const moths = { picture: moonmoths, w: 450, h: 384 } as const;

export type LowPolyId = keyof typeof painted | 'moonmoths';

export function hasLowPoly(id: string): id is LowPolyId {
  return id in painted || id === 'moonmoths';
}

/** A low-poly friend, standing still, `height` tall. The moonmoths come as three. */
export function LowPolyFriend({ id, height }: { readonly id: LowPolyId; readonly height: number }) {
  if (id === 'moonmoths') {
    const width = (moths.w * height) / moths.h;
    return <Image source={moths.picture} style={{ width, height }} accessible={false} />;
  }
  const pet = painted[id];
  const width = (pet.w * height) / pet.h;
  const layer = { position: 'absolute', width, height } as const;
  return (
    <View style={{ width, height }}>
      <Image source={pet.body} style={layer} accessible={false} />
      <Image source={pet.head} style={layer} accessible={false} />
      {'star' in pet ? (
        // Luna's gold star sits on her forehead.
        <Text
          style={[styles.star, { left: width * 0.33, top: height * 0.13, fontSize: height * 0.11 }]}
        >
          ★
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  star: {
    position: 'absolute',
    color: brand.honey,
    textShadowColor: brand.starGlow,
    textShadowRadius: 6,
  },
});
