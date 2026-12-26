import { Image } from '@/ui/Image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { pageSide, type Scene } from './starring';
import { headSteps, stickerLayers, type Layer, type StickerLook } from './stickerLayers';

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
  const layers = stickerLayers(scene, look);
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

/** The steps to a page's head, the way a view takes them. */
function turn(head: readonly number[]) {
  const { x, y, turn: angle, scaleX, scaleY } = headSteps(head);
  return [{ translateX: x }, { translateY: y }, { rotate: `${angle}rad` }, { scaleX }, { scaleY }];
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
