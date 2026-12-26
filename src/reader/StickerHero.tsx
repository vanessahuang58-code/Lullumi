import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { pageSide, partBox, type Scene } from './starring';

/** The child, as the sticker drawings that make them up and the colours those are tinted. */
export interface StickerLook {
  /** The hairstyle's sheet, or null for a bald head. */
  readonly hair: number | null;
  /** Things worn under the hair at the sides of the face. */
  readonly ears: readonly number[];
  /** Things worn over the hair. */
  readonly over: readonly number[];
  readonly skin: string;
  readonly hairColor: string;
  readonly pajamas: string;
}

/** The frames of a page's child sheet, and of a hair or worn-thing sheet. */
const kidFrame = { head: 0, headLines: 1, skin: 2, pajamas: 3, lines: 4, count: 5 } as const;
const hairFrame = { edge: 0, back: 1, backLines: 2, front: 3, frontLines: 4, count: 5 } as const;
const wornFrame = { edge: 0, drawing: 1, count: 2 } as const;

/** One page of a starring book with the child in it, `side` wide. Fills a box of that size. */
export function StickerHero({
  scene,
  look,
  side,
}: {
  readonly scene: Scene;
  readonly look: StickerLook;
  readonly side: number;
}) {
  /** Pictures that have arrived, or failed to. */
  const [settled, setSettled] = useState<ReadonlySet<number>>(new Set());
  const { hair, ears, over } = look;
  const kid = { source: scene.kid, box: scene.box, count: kidFrame.count };
  /** One frame of the hair, unless the head is bald. */
  const strand = (index: number, tint?: string): readonly Layer[] =>
    hair === null
      ? []
      : [{ source: hair, box: partBox, count: hairFrame.count, head: scene.head, index, tint }];
  const thing = { box: partBox, count: wornFrame.count, head: scene.head };

  const layers: readonly Layer[] = [
    ...strand(hairFrame.edge),
    ...[...ears, ...over].map((source) => ({ ...thing, source, index: wornFrame.edge })),
    ...strand(hairFrame.back, look.hairColor),
    ...strand(hairFrame.backLines),
    { ...kid, index: kidFrame.head, tint: look.skin },
    { ...kid, index: kidFrame.headLines },
    ...ears.map((source) => ({ ...thing, source, index: wornFrame.drawing })),
    ...strand(hairFrame.front, look.hairColor),
    ...strand(hairFrame.frontLines),
    ...over.map((source) => ({ ...thing, source, index: wornFrame.drawing })),
    { ...kid, index: kidFrame.skin, tint: look.skin },
    { ...kid, index: kidFrame.pajamas, tint: look.pajamas },
    { ...kid, index: kidFrame.lines },
  ];
  const settle = (source: number) =>
    setSettled((before) => (before.has(source) ? before : new Set(before).add(source)));
  const ready = [scene.page, ...layers.map((layer) => layer.source)].every((s) => settled.has(s));
  return (
    <View
      testID="sticker-hero"
      pointerEvents="none"
      // Shown once every part is in, so nobody sees the child without hair.
      style={[styles.page, { transform: [{ scale: side / pageSide }] }, !ready && styles.hidden]}
    >
      <Image
        source={scene.page}
        style={styles.whole}
        contentFit="fill"
        accessible={false}
        onLoad={() => settle(scene.page)}
        onError={() => settle(scene.page)}
      />
      {layers.map((layer, i) => (
        <Part key={i} {...layer} onLoad={() => settle(layer.source)} />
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
});
