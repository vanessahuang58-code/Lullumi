import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Image } from '@/ui/Image';

import type { HeroLayer } from './heroArt';

type Layers = readonly HeroLayer[];

const nameOf = (layers: Layers) => layers.map((layer) => layer.source).join(' ');

/**
 * A page with the child in it, filling its place. Nobody sees the child without
 * hair: it shows once every piece is in, and until then the look before it stays.
 */
export function HeroLayers({ layers }: { readonly layers: Layers }) {
  /** Pieces that have arrived, or failed to. */
  const [settled, setSettled] = useState<ReadonlySet<string>>(new Set());
  /** The last look that showed. */
  const [shown, setShown] = useState<Layers>([]);
  const ready = layers.every((layer) => settled.has(layer.source));
  const before = nameOf(shown) === nameOf(layers) ? undefined : shown;
  if (ready && before) setShown(layers);
  const settle = (source: string) => setSettled((all) => new Set(all).add(source));
  return (
    <View testID="hero-layers" pointerEvents="none" style={StyleSheet.absoluteFill}>
      {[...(before ? [before] : []), layers].map((look) => (
        <View
          key={nameOf(look)}
          style={[StyleSheet.absoluteFill, look === layers && !ready && styles.hidden]}
        >
          {look.map(({ source, x, y, width, height, turn, mirrored }) => (
            <Image
              key={source}
              source={source}
              contentFit="fill"
              accessible={false}
              onLoad={() => settle(source)}
              onError={() => settle(source)}
              style={[
                styles.piece,
                {
                  left: `${x * 100}%`,
                  top: `${y * 100}%`,
                  width: `${width * 100}%`,
                  height: `${height * 100}%`,
                  transform: [{ rotate: `${turn}deg` }, { scaleX: mirrored ? -1 : 1 }],
                },
              ]}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: { opacity: 0 },
  piece: { position: 'absolute' },
});
