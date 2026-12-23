import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { kidPlace, stage, stageSize } from './art';
import { camera, partsOnStage, type Focus, type KidPart } from './camera';
import { Companion, type Trick } from './Companion';
import { Hero } from './Hero';
import type { LookValues } from './look';
import { companionLabel, companions, kidLayers, kidNames } from './options';
import { Sparkles } from './Sparkles';

/** Where the companion sits on the stage (its feet), and how much bigger it shows on its own. */
const friendSpot = { x: 98, y: 626 };
const friendZoom = 1.7;

/** A happy little hop. Two the same, so swapping between them plays it again. */
const hop = () =>
  css.keyframes({
    '0%': { transform: [{ translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] },
    '18%': { transform: [{ translateY: 0 }, { scaleX: 1.03 }, { scaleY: 0.96 }] },
    '48%': { transform: [{ translateY: -16 }, { scaleX: 0.985 }, { scaleY: 1.02 }] },
    '78%': { transform: [{ translateY: 0 }, { scaleX: 1.02 }, { scaleY: 0.975 }] },
    '100%': { transform: [{ translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] },
  });
const hops = [hop(), hop()] as const;

const partLabels: Readonly<Record<KidPart, string>> = {
  hair: 'Change hair',
  skin: 'Change skin',
  eyes: 'Change eyes',
  outfit: 'Change outfit',
  shoes: 'Change shoes',
};

/** Something just picked: where on the kid, and a count so each pick is celebrated. */
export interface Cheer {
  readonly part: KidPart;
  readonly count: number;
}

/**
 * The kid and their companion standing on the moonlit pedestal, scaled to
 * fit `height` (and `maxWidth`). A tap on the companion makes it do a trick.
 * The camera glides to `focus`, and each new `cheer` makes the kid hop with a
 * sparkle where the pick changed them. Tapping part of the kid calls `onPart`.
 * With `friendOnly`, the companion stands alone in the middle, bigger, while
 * the child dresses it up.
 */
export function Stage({
  look,
  height,
  maxWidth,
  friendOnly = false,
  focus = 'body',
  cheer,
  onPart,
}: {
  readonly look: LookValues;
  readonly height: number;
  readonly maxWidth: number;
  readonly friendOnly?: boolean;
  readonly focus?: Focus;
  readonly cheer?: Cheer;
  readonly onPart?: (part: KidPart) => void;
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
    : `Your character: a ${kidNames[look.kid].toLowerCase()} with ${(
        kidLayers[look.kid].hair[look.hairStyle] ?? ''
      ).toLowerCase()} hair${companion ? `, and ${companionLabel(companion)}` : ''}`;
  const view = camera(look.kid, friendOnly ? 'body' : focus);
  const parts = friendOnly ? [] : partsOnStage(look.kid, focus);
  const cheered = parts.find((p) => p.part === cheer?.part);

  function play() {
    const r = Math.random();
    const kind: Trick = r < 0.45 ? 'jump' : r < 0.85 ? 'ruffle' : 'swirl';
    setTrick((t) => ({ kind, count: (t?.count ?? 0) + 1 }));
  }

  return (
    <View style={{ width: stageSize.w * scale, height: stageSize.h * scale }}>
      {/* The whole scene is one picture: its painted parts aren't separate things to read. */}
      <View accessibilityRole="image" accessibilityLabel={label} style={styles.frame}>
        <Animated.View
          style={{
            width: stageSize.w,
            height: stageSize.h,
            transformOrigin: 'top left',
            transform: [
              { translateX: view.x * scale },
              { translateY: view.y * scale },
              { scale: scale * view.zoom },
            ],
            transitionProperty: 'transform',
            transitionDuration: still ? '0s' : '0.55s',
            transitionTimingFunction: 'ease-in-out',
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
              <Animated.View
                style={[
                  { transformOrigin: '50% 100%' },
                  !still &&
                    cheer && {
                      animationName: hops[cheer.count % 2],
                      animationDuration: '0.5s',
                      animationTimingFunction: 'ease-out',
                    },
                ]}
              >
                <Hero look={look} still={still} />
              </Animated.View>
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
        </Animated.View>
        {cheer && cheered && !still ? (
          <Sparkles
            key={cheer.count}
            x={(cheered.left + cheered.width / 2) * scale}
            y={(cheered.top + cheered.height / 2) * scale}
            reach={(Math.max(cheered.width, cheered.height) / 2) * scale}
          />
        ) : null}
      </View>
      {onPart
        ? parts.map((p) => (
            <Pressable
              key={p.part}
              onPress={() => onPart(p.part)}
              accessibilityRole="button"
              accessibilityLabel={partLabels[p.part]}
              style={{
                position: 'absolute',
                left: Math.max(0, p.left) * scale,
                top: Math.max(0, p.top) * scale,
                width: (Math.min(stageSize.w, p.left + p.width) - Math.max(0, p.left)) * scale,
                height:
                  Math.max(0, Math.min(stageSize.h, p.top + p.height) - Math.max(0, p.top)) * scale,
              }}
            />
          ))
        : null}
      {companion && (friendOnly || focus === 'body') ? (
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
