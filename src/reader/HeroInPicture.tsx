import { useSuspense } from '@data-client/react';
import { Image } from '@/ui/Image';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAvatarLook } from '@/avatar/look';

import { pageSide, scenes, type Scene } from './starring';
import { StickerHero } from './StickerHero';
import { savedStickerLook } from './stickerLayers';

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

function Saved({ scene, side }: { readonly scene: Scene; readonly side: number }) {
  const look = useSuspense(getAvatarLook);
  return <StickerHero scene={scene} side={side} look={savedStickerLook(look)} />;
}

const styles = StyleSheet.create({
  closeUp: { overflow: 'hidden', flexShrink: 0 },
});
