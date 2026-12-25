import { useSuspense } from '@data-client/react';
import { Image } from 'expo-image';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { kidSize } from '@/avatar/art';
import { Hero } from '@/avatar/Hero';
import { getAvatarLook } from '@/avatar/look';
import { smiles } from '@/avatar/options';

import type { Spot } from './starring';

/**
 * The child's saved character, standing in a picture painted without a hero.
 * It fills the picture, so it drifts along with it, and keeps to its `spot`.
 */
export function HeroInPicture({ spot, still }: { readonly spot: Spot; readonly still: boolean }) {
  const [side, setSide] = useState(0);
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(event) => setSide(event.nativeEvent.layout.width)}
    >
      {side === 0 ? null : (
        // Loads on its own, so the page never blinks out while its hero comes in.
        <Suspense fallback={null}>
          <Standing spot={spot} side={side} still={still} />
        </Suspense>
      )}
      {spot.front === undefined ? null : (
        <Image
          source={spot.front}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
      )}
    </View>
  );
}

function Standing({
  spot,
  side,
  still,
}: {
  readonly spot: Spot;
  readonly side: number;
  readonly still: boolean;
}) {
  const saved = useSuspense(getAvatarLook);
  // Nobody made yet: better an empty spot than someone else's face.
  if (!saved.made) return null;
  const smile = spot.smile === undefined ? -1 : smiles.indexOf(spot.smile);
  const look = smile < 0 ? saved : { ...saved, smile };
  const { w, h } = kidSize[look.kid];
  const scale = (spot.tall * side) / h;
  return (
    <View
      testID="hero-in-picture"
      style={[
        styles.standing,
        {
          left: spot.x * side - w / 2,
          top: spot.foot * side - h,
          width: w,
          height: h,
          transform: [{ scaleX: spot.turned ? -scale : scale }, { scaleY: scale }],
        },
      ]}
    >
      <Hero look={look} still={still} />
    </View>
  );
}

const styles = StyleSheet.create({
  standing: { position: 'absolute', transformOrigin: '50% 100%' },
});
