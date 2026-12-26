import { useSuspense } from '@data-client/react';
import { Image } from 'expo-image';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAvatarLook, type LookValues } from '@/avatar/look';
import { clothColors, hairColors, skinTones } from '@/avatar/options';

import { pageSide, scenes, type Scene } from './starring';
import { StickerHero } from './StickerHero';
import { stickerParts } from './stickers';

/**
 * The child in a picture painted without a hero: their saved character, drawn
 * the way the book is drawn. It fills the picture, so it drifts along with it.
 */
export function HeroInPicture({ scene }: { readonly scene: Scene }) {
  const [side, setSide] = useState(0);
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(event) => setSide(event.nativeEvent.layout.width)}
    >
      {side === 0 ? null : <Hero key={scene.page} scene={scene} side={side} />}
    </View>
  );
}

/** A square close-up of a picture with the child in it: `view` is its [x, y, side] on the page. */
export function HeroCloseUp({
  view: [picture, x, y, side],
  size,
  round,
}: {
  readonly view: readonly number[];
  readonly size: number;
  readonly round: boolean;
}) {
  const scene = scenes.get(picture!);
  const scale = size / side!;
  const whole = pageSide * scale;
  return (
    <View
      style={[styles.closeUp, { width: size, height: size, borderRadius: round ? size / 2 : 24 }]}
      accessibilityRole="image"
      accessibilityLabel="Your character"
    >
      <View style={{ width: whole, height: whole, left: -x! * scale, top: -y! * scale }}>
        <Image
          source={picture}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessible={false}
        />
        {scene ? <Hero scene={scene} side={whole} /> : null}
      </View>
    </View>
  );
}

function Hero(props: { readonly scene: Scene; readonly side: number }) {
  return (
    // Loads on its own, so the page never blinks out while its hero comes in.
    <Suspense fallback={null}>
      <Saved {...props} />
    </Suspense>
  );
}

/** Mixes a colour towards white, `by` of the way. */
function soften(color: string, by: number): string {
  const parts = [1, 3, 5].map((at) => {
    const value = parseInt(color.slice(at, at + 2), 16);
    return Math.round(value + (255 - value) * by);
  });
  return `rgb(${parts.join(', ')})`;
}

/** The pajamas' own yellow, for clothes left in the colours they were painted in. */
const pajamaYellow = 'rgb(253, 242, 174)';

function Saved({ scene, side }: { readonly scene: Scene; readonly side: number }) {
  const look: LookValues = useSuspense(getAvatarLook);
  const cloth = clothColors[look.topColor]![1];
  return (
    <StickerHero
      scene={scene}
      side={side}
      look={{
        ...stickerParts(look),
        // The book is drawn in soft colours: lines show on the darkest skin and hair, and clothes go pastel.
        skin: soften(skinTones[look.skin]![1], 0.1),
        hairColor: soften(hairColors[look.hairColor]![1], 0.13),
        pajamas: cloth === '' ? pajamaYellow : soften(cloth, 0.55),
      }}
    />
  );
}

const styles = StyleSheet.create({
  closeUp: { overflow: 'hidden', flexShrink: 0 },
});
