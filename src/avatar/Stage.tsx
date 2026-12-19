import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { kidPlace, stage, stageSize } from './art';
import { Companion, type Trick } from './Companion';
import { Hero } from './Hero';
import type { LookValues } from './look';
import { companionLabel, companions, kidInfo } from './options';

/** Where the companion sits on the stage (its feet), and how much bigger it shows on its own. */
const friendSpot = { x: 98, y: 626 };
const friendZoom = 1.7;

/**
 * The kid and their companion standing on the moonlit pedestal, scaled to
 * fit `height` (and `maxWidth`). A tap on the companion makes it do a trick.
 * With `friendOnly`, the companion stands alone in the middle, bigger, while
 * the child dresses it up.
 */
export function Stage({
  look,
  height,
  maxWidth,
  friendOnly = false,
}: {
  readonly look: LookValues;
  readonly height: number;
  readonly maxWidth: number;
  readonly friendOnly?: boolean;
}) {
  const still = useReducedMotion();
  const [trick, setTrick] = useState<{ kind: Trick; count: number } | null>(null);
  const scale = Math.min(height / stageSize.h, maxWidth / stageSize.w);
  const place = kidPlace[look.kid];
  const companion = companions[look.companion];
  const label = friendOnly
    ? companion
      ? `Your friend, ${companionLabel(companion)}`
      : 'Your friend'
    : `Your character, the ${kidInfo(look.kid).name.toLowerCase()} look${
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
          {friendOnly ? null : (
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
          )}
          <View
            style={[
              StyleSheet.absoluteFill,
              friendOnly && {
                transformOrigin: `${friendSpot.x}px ${friendSpot.y}px`,
                transform: [
                  { translateX: stageSize.w / 2 - friendSpot.x },
                  { translateY: -14 },
                  { scale: friendZoom },
                ],
              },
            ]}
          >
            <Companion look={look} still={still} trick={trick} />
          </View>
        </View>
      </View>
      {companion ? (
        <Pressable
          onPress={play}
          accessibilityRole="button"
          accessibilityLabel={`Play with ${companionLabel(companion)}`}
          // Where the companion sits: the bottom-left corner, or the middle on its own.
          style={
            friendOnly
              ? {
                  position: 'absolute',
                  left: (stageSize.w / 2 - 190) * scale,
                  top: 150 * scale,
                  width: 380 * scale,
                  height: 470 * scale,
                  borderRadius: 40 * scale,
                }
              : {
                  position: 'absolute',
                  left: 0,
                  top: 380 * scale,
                  width: 200 * scale,
                  height: 250 * scale,
                  borderRadius: 40 * scale,
                }
          }
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 24 },
});
