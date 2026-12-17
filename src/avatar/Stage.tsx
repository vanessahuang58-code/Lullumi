import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { kidPlace, stage, stageSize } from './art';
import { Companion, type Trick } from './Companion';
import { Hero } from './Hero';
import type { LookValues } from './look';
import { companionLabel, companions, kids } from './options';

/**
 * The kid and their companion standing on the moonlit pedestal, scaled to
 * fit `height` (and `maxWidth`). A tap on the companion makes it do a trick.
 */
export function Stage({
  look,
  height,
  maxWidth,
}: {
  readonly look: LookValues;
  readonly height: number;
  readonly maxWidth: number;
}) {
  const still = useReducedMotion();
  const [trick, setTrick] = useState<{ kind: Trick; count: number } | null>(null);
  const scale = Math.min(height / stageSize.h, maxWidth / stageSize.w);
  const place = kidPlace[look.kid];
  const companion = companions[look.companion];
  const label = `Your character, the ${kids.find((k) => k.id === look.kid)?.name.toLowerCase()} look${
    companion ? `, with ${companionLabel(companion)}` : ''
  }`;

  function play() {
    const r = Math.random();
    const kind: Trick = r < 0.45 ? 'jump' : r < 0.85 ? 'ruffle' : 'swirl';
    setTrick((t) => ({ kind, count: (t?.count ?? 0) + 1 }));
  }

  return (
    <View style={{ width: stageSize.w * scale, height: stageSize.h * scale }}>
      {/* The whole scene is one picture: its painted parts aren't separate things to read. */}
      <View accessibilityRole="image" accessibilityLabel={label} style={styles.frame}>
        <View
          style={{
            width: stageSize.w,
            height: stageSize.h,
            transformOrigin: 'top left',
            transform: [{ scale }],
          }}
        >
          <Image
            source={stage}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessible={false}
          />
          <View
            style={{
              position: 'absolute',
              left: place.x,
              top: place.y,
              transformOrigin: 'top left',
              transform: [{ scale: place.scale }],
            }}
          >
            <Hero look={look} still={still} />
          </View>
          <Companion index={look.companion} still={still} trick={trick} />
        </View>
      </View>
      {companion ? (
        <Pressable
          onPress={play}
          accessibilityRole="button"
          accessibilityLabel={`Play with ${companionLabel(companion)}`}
          // The bottom-left corner of the stage, where every companion sits.
          style={{
            position: 'absolute',
            left: 0,
            top: 380 * scale,
            width: 200 * scale,
            height: 250 * scale,
            borderRadius: 40 * scale,
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 24 },
});
