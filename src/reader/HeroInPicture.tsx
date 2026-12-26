import { useSuspense } from '@data-client/react';
import { Image } from 'expo-image';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { getAvatarLook, type LookValues } from '@/avatar/look';
import { clothColors, hairColors, skinTones } from '@/avatar/options';

import { pageSide, partBox, scenes, type Scene } from './starring';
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

/** The frames of a page's child sheet, and of a hair or worn-thing sheet. */
const kidFrame = { head: 0, headLines: 1, skin: 2, pajamas: 3, lines: 4, count: 5 } as const;
const hairFrame = { edge: 0, back: 1, backLines: 2, front: 3, frontLines: 4, count: 5 } as const;
const wornFrame = { edge: 0, drawing: 1, count: 2 } as const;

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
  const [ready, setReady] = useState(0);
  const { hair, ears, over } = stickerParts(look);
  // The book is drawn in soft colours: lines show on the darkest skin and hair, and clothes go pastel.
  const skin = soften(skinTones[look.skin]![1], 0.1);
  const hairTint = soften(hairColors[look.hairColor]![1], 0.13);
  const cloth = clothColors[look.topColor]![1];
  const pajamas = cloth === '' ? pajamaYellow : soften(cloth, 0.55);
  const kid = { source: scene.kid, box: scene.box, count: kidFrame.count };
  /** One frame of the hair, unless the head is bald. */
  const strand = (index: number, tint?: string): readonly Layer[] =>
    hair === null
      ? []
      : [{ source: hair, box: partBox, count: hairFrame.count, head: scene.head, index, tint }];
  const thing = { box: partBox, count: wornFrame.count, head: scene.head };
  const onLoad = () => setReady((count) => count + 1);

  const layers: readonly Layer[] = [
    ...strand(hairFrame.edge),
    ...[...ears, ...over].map((source) => ({ ...thing, source, index: wornFrame.edge })),
    ...strand(hairFrame.back, hairTint),
    ...strand(hairFrame.backLines),
    { ...kid, index: kidFrame.head, tint: skin },
    { ...kid, index: kidFrame.headLines },
    ...ears.map((source) => ({ ...thing, source, index: wornFrame.drawing })),
    ...strand(hairFrame.front, hairTint),
    ...strand(hairFrame.frontLines),
    ...over.map((source) => ({ ...thing, source, index: wornFrame.drawing })),
    { ...kid, index: kidFrame.skin, tint: skin },
    { ...kid, index: kidFrame.pajamas, tint: pajamas },
    { ...kid, index: kidFrame.lines },
  ];
  return (
    <View
      testID="hero-in-picture"
      // Shown once every part is in, so nobody sees the child without hair.
      style={[
        styles.page,
        { transform: [{ scale: side / pageSide }] },
        ready <= layers.length && styles.hidden,
      ]}
    >
      <Image
        source={scene.page}
        style={styles.whole}
        contentFit="fill"
        accessible={false}
        onLoad={onLoad}
        onError={onLoad}
      />
      {layers.map((layer, i) => (
        <Part key={i} {...layer} onLoad={onLoad} />
      ))}
    </View>
  );
}

interface Layer {
  readonly source: number;
  /** The frame's place, as [x, y, width, height]. */
  readonly box: readonly number[];
  /** Frames in the sheet, one under another, and which of them this is. */
  readonly count: number;
  readonly index: number;
  readonly tint?: string;
  /** Moves the frame from the head it was drawn on to this page's head. */
  readonly head?: readonly number[];
}

function Part({ source, box, count, index, tint, head, onLoad }: Layer & { onLoad: () => void }) {
  const [x, y, w, h] = box as [number, number, number, number];
  return (
    <View
      style={[
        styles.part,
        { left: x, top: y, width: w, height: h },
        head && { transformOrigin: `${-x}px ${-y}px`, transform: turn(head) },
      ]}
    >
      <Image
        source={source}
        tintColor={tint}
        contentFit="fill"
        accessible={false}
        onLoad={onLoad}
        onError={onLoad}
        style={{ position: 'absolute', left: 0, top: -index * h, width: w, height: h * count }}
      />
    </View>
  );
}

/** A head's matrix as steps a view can take: move, turn, then size and flip. */
function turn(head: readonly number[]) {
  const [a, , c, d, e, f] = head as [number, number, number, number, number, number];
  const scale = Math.hypot(c, d);
  return [
    { translateX: e },
    { translateY: f },
    { rotate: `${Math.atan2(-c, d)}rad` },
    { scaleX: Math.sign(a) * scale },
    { scaleY: scale },
  ];
}

const styles = StyleSheet.create({
  page: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: pageSide,
    height: pageSide,
    transformOrigin: 'top left',
  },
  hidden: { opacity: 0 },
  whole: { position: 'absolute', width: pageSide, height: pageSide },
  part: { position: 'absolute', overflow: 'hidden' },
  closeUp: { overflow: 'hidden', flexShrink: 0 },
});
