import { Pressable, useReducedMotion } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Whole } from '@/ui/Whole';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css, cubicBezier } from 'react-native-reanimated';

import { faces, glow, pedestal, pedestalPlace } from './art';
import { Shines } from './Charm';
import { charmKind, charmReach } from './charms';
import { camera, partsInRoom, standing, type Focus, type KidPart } from './camera';
import { Companion, type Trick } from './Companion';
import { Frame, frameFor } from './Frame';
import type { LookValues } from './look';
import type { PoseName } from './poses';
import {
  accessories,
  companionLabel,
  hairMagic,
  companions,
  kidLayers,
  kidNames,
  type Accessory,
} from './options';
import { petOf } from './PetLayers';
import { pieceFor } from './pieces';
import { Sparkles } from './Sparkles';
import { WholeHero } from './WholeHero';
import { Zoom } from './zoom';

/** Where the companion sits on the stage (its feet), and how much bigger it shows on its own. */
const friendSpot = { x: 98, y: 626 };
const friendZoom = 1.7;
/** The middle of the scene, where the friend stands when alone. */
const middle = 215;
/** Quick off the mark, then easing to rest. */
const glide = cubicBezier(0.22, 1, 0.36, 1);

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

/** The big moment: the kid springs up from the stone. */
const springUp = css.keyframes({
  '0%': { opacity: 0, transform: [{ translateY: 60 }, { scale: 0.4 }] },
  '45%': { opacity: 1, transform: [{ translateY: -46 }, { scale: 1.03 }] },
  '75%': {
    transform: [{ translateY: 0 }, { scaleX: 1.04 }, { scaleY: 0.95 }],
  },
  '100%': { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
});
/** Then a hop of joy every few seconds. */
const joy = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] },
  '4%': { transform: [{ translateY: 0 }, { scaleX: 1.03 }, { scaleY: 0.95 }] },
  '10%': { transform: [{ translateY: -30 }, { scaleX: 0.985 }, { scaleY: 1.02 }] },
  '16%': { transform: [{ translateY: 0 }, { scaleX: 1.03 }, { scaleY: 0.96 }] },
  '20%': { transform: [{ translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] },
  '100%': { transform: [{ translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }] },
});
/** Room over a cheering kid for the words. */
const cheerRoom = 70;

const partLabels: Readonly<Record<KidPart, string>> = {
  hair: 'Change hair',
  skin: 'Change skin',
  eyes: 'Change eyes',
  outfit: 'Change outfit',
  shoes: 'Change shoes',
};

/** The hairstyle in words, for a screen reader. */
function hairWords({ kid, hairStyle }: LookValues): string {
  const name = (kidLayers[kid].hair[hairStyle] ?? '').toLowerCase();
  return name === 'bald' ? 'a bald head' : `${name} hair`;
}

/** Something just picked: where on the kid, and a count so each pick is celebrated. */
export interface Cheer {
  readonly part: KidPart;
  readonly count: number;
}

/**
 * The kid and their companion standing on a moonstone in the galaxy, inside a
 * gold frame, as large as fits `w` by `h`. A tap on the companion makes it do a
 * trick. The camera glides to `focus`, and each new `cheer` makes the kid hop
 * with a sparkle where the pick changed them. Tapping part of the kid calls
 * `onPart`. With `friendOnly`, the companion stands alone in the middle,
 * bigger, while the child dresses it up. When `cheering`, there is no frame:
 * the kid springs up in a `pose`, and the friend does its tricks.
 */
export function Stage({
  look,
  w,
  h,
  friendOnly = false,
  focus = 'body',
  cheer,
  onPart,
  cheering = false,
  pose,
}: {
  readonly look: LookValues;
  readonly w: number;
  readonly h: number;
  readonly friendOnly?: boolean;
  readonly focus?: Focus;
  readonly cheer?: Cheer;
  readonly onPart?: (part: KidPart) => void;
  readonly cheering?: boolean;
  readonly pose?: PoseName;
}) {
  const still = useReducedMotion();
  const [shines, setShines] = useState(0);
  const [trick, setTrick] = useState<{ kind: Trick; count: number } | null>(null);
  // With no frame, a margin keeps the friend's tail on a phone's screen.
  const { inset, radius } = cheering ? { inset: 18, radius: 0 } : frameFor(w, h);
  const room = { w: w - inset * 2, h: h - inset * 2 };
  const place = standing(look.kid, look.height);
  const companion = companions[look.companion];
  const label = friendOnly
    ? companion
      ? `Your friend, ${companionLabel(companion)}`
      : 'Your friend'
    : `Your character: a ${kidNames[look.kid].toLowerCase()} with ${hairWords(look)}${companion ? `, and ${companionLabel(companion)}` : ''}`;
  const worn = look.accessories.flatMap((a): readonly Accessory[] => {
    const accessory = accessories[a];
    // In a pose, whatever they hold or carry is put down.
    return accessory && !(pose && accessory.place === 'bag') ? [accessory] : [];
  });
  // Hair that stands higher than the painting's frame needs room, as a tall hat or flames do.
  const layers = kidLayers[look.kid];
  const magic = hairMagic(look.accessories);
  const hairTop = -(magic ? layers[magic.kind] : layers.heads)[look.hairStyle]![1];
  const chin = faces[look.kid][look.faceShape]!.up;
  const charms = worn.filter((a) => a.sheet === 'charm');
  const charmTop = Math.max(
    0,
    ...charms.map((a) => 10 + (a.place === 'head' ? chin : 0) - charmReach(a, look)[1]),
  );
  const tallest =
    friendOnly || focus === 'shoes'
      ? 0
      : worn.some((a) => a.tall)
        ? Math.max(
            60,
            ...worn.flatMap(({ frame, back = frame, parts = [] }) =>
              [frame, back, ...parts].map((name) => 10 - (pieceFor(name, look.kid)?.box[1] ?? 0)),
            ),
          )
        : focus === 'body'
          ? Math.max(0, hairTop)
          : 0;
  const headroom = friendOnly || focus === 'shoes' ? 0 : Math.max(tallest, charmTop);
  const view = camera(
    look.kid,
    look.height,
    friendOnly ? 'body' : focus,
    room,
    cheering ? headroom + cheerRoom : headroom,
  );
  const behind = !friendOnly && worn.some((a) => a.low);
  // The boy's case is as big as his friend, so he steps aside to show both.
  const aside = behind && look.kid === 'boy' && focus === 'body' ? 34 : 0;
  const parts = friendOnly
    ? []
    : partsInRoom(look.kid, look.height, view, room).map((p) => ({
        ...p,
        left: p.left + aside * view.scale,
      }));
  /** A box in the scene, where it shows. */
  const shown = (x: number, y: number, bw: number, bh: number) => ({
    position: 'absolute' as const,
    left: view.x + x * view.scale,
    top: view.y + y * view.scale,
    width: bw * view.scale,
    height: bh * view.scale,
    borderRadius: 40 * view.scale,
  });
  const rainbow = friendOnly ? undefined : charms.find((a) => charmKind(a) === 'rainbow');
  const [rx, ry, rw, rh] = rainbow ? charmReach(rainbow, look) : [0, 0, 0, 0];
  const cheered = parts.find((p) => p.part === cheer?.part);

  function play() {
    const r = Math.random();
    const kind: Trick = r < 0.45 ? 'jump' : r < 0.85 ? 'ruffle' : 'swirl';
    setTrick((t) => ({ kind, count: (t?.count ?? 0) + 1 }));
  }

  useEffect(() => {
    if (!cheering || still) return;
    // A few tricks, then calm. `play` only sets state, so any render's will do.
    const tricks = [0.9, 4.5, 8.1, 11.7, 15.3].map((s) => setTimeout(play, s * 1000));
    return () => tricks.forEach(clearTimeout);
  }, [cheering, still]);

  // The boy stands wider, so his friend is smaller and further left, clear of his shoe.
  // A carried bag hangs where the friend sits, so they sit a step back.
  const friend = (
    <View
      style={[
        styles.friend,
        // A little aside, so no paw or ear covers her shoe.
        {
          transformOrigin: `${friendSpot.x}px ${friendSpot.y}px`,
          transform: behind
            ? [{ translateX: -36 }, { translateY: -8 }, { scale: 0.78 }]
            : [{ translateX: -16 }, { scale: 0.9 }],
        },
        !friendOnly &&
          look.kid === 'boy' && {
            transformOrigin: `${friendSpot.x}px ${friendSpot.y}px`,
            transform: behind
              ? [{ translateX: -56 }, { scale: 0.64 }]
              : [{ translateX: -42 }, { scale: 0.72 }],
          },
        friendOnly && {
          transformOrigin: `${friendSpot.x}px ${friendSpot.y}px`,
          transform: [
            { translateX: middle - friendSpot.x },
            { translateY: -10 },
            { scale: friendZoom },
          ],
        },
      ]}
    >
      <Zoom value={view.scale * (friendOnly ? friendZoom : 1)}>
        <Whole look={petOf(look)}>
          {(shown) => <Companion look={shown} still={still} trick={trick} />}
        </Whole>
      </Zoom>
    </View>
  );

  return (
    <View style={{ width: w, height: h }}>
      {/* The framed scene is one picture: its painted parts aren't separate things to read. */}
      <View accessibilityRole="image" accessibilityLabel={label} style={StyleSheet.absoluteFill}>
        <View style={[styles.scene, { inset, borderRadius: radius }, cheering && styles.open]}>
          <Animated.View
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 0,
              height: 0,
              transformOrigin: 'top left',
              transform: [{ translateX: view.x }, { translateY: view.y }, { scale: view.scale }],
              transitionProperty: 'transform',
              transitionDuration: still ? '0s' : '0.75s',
              transitionTimingFunction: glide,
            }}
          >
            <Image source={glow} style={styles.glow} contentFit="fill" accessible={false} />
            <Image source={pedestal} style={styles.pedestal} contentFit="fill" accessible={false} />
            {behind ? friend : null}
            {friendOnly ? null : (
              <Animated.View
                style={{
                  position: 'absolute',
                  left: place.x,
                  top: place.y,
                  transformOrigin: 'top left',
                  transform: [{ translateX: aside }, { scale: place.scale }],
                  transitionProperty: 'transform',
                  transitionDuration: still ? '0s' : '0.75s',
                  transitionTimingFunction: glide,
                }}
              >
                <Animated.View
                  style={[
                    { transformOrigin: '50% 100%' },
                    cheering && !still && springing,
                    !still &&
                      cheer && {
                        animationName: hops[cheer.count % 2],
                        animationDuration: '0.5s',
                        animationTimingFunction: 'ease-out',
                      },
                  ]}
                >
                  <Animated.View
                    style={[{ transformOrigin: '50% 100%' }, cheering && !still && rejoicing]}
                  >
                    <Zoom value={view.scale * place.scale}>
                      <Shines value={shines}>
                        <WholeHero look={look} still={still} {...(pose && { pose })} />
                      </Shines>
                    </Zoom>
                  </Animated.View>
                </Animated.View>
              </Animated.View>
            )}
            {behind ? null : friend}
          </Animated.View>
          {cheer && cheered && !still ? (
            <Sparkles
              key={cheer.count}
              x={cheered.left + cheered.width / 2}
              y={cheered.top + cheered.height / 2}
              reach={Math.max(cheered.width, cheered.height) / 2}
            />
          ) : null}
        </View>
        {cheering ? null : <Frame w={w} h={h} />}
      </View>
      {/* What can be tapped lies over the picture. */}
      <View pointerEvents="box-none" style={{ position: 'absolute', inset }}>
        {onPart
          ? parts.map(({ part, ...box }) => (
              <Pressable
                key={part}
                onPress={() => onPart(part)}
                accessibilityRole="button"
                accessibilityLabel={partLabels[part]}
                style={{ position: 'absolute', ...box }}
              />
            ))
          : null}
        {rainbow && focus !== 'shoes' ? (
          <Pressable
            onPress={() => setShines((n) => n + 1)}
            accessibilityRole="button"
            accessibilityLabel="Make the rainbow shine"
            style={shown(
              place.x + aside + rx * place.scale,
              place.y + (ry - chin) * place.scale,
              rw * place.scale,
              rh * place.scale,
            )}
          />
        ) : null}
        {companion && (friendOnly || focus === 'body') ? (
          <Pressable
            onPress={play}
            accessibilityRole="button"
            accessibilityLabel={`Play with ${companionLabel(companion)}`}
            // Where the companion sits: beside the kid, or in the middle on its own.
            style={friendOnly ? shown(middle - 190, 150, 380, 470) : shown(4, 392, 190, 240)}
          />
        ) : null}
      </View>
    </View>
  );
}

const springing = {
  animationName: springUp,
  animationDuration: '0.8s',
  animationTimingFunction: 'ease-out',
  animationFillMode: 'both',
} as const;

const rejoicing = {
  animationName: joy,
  animationDuration: '4.2s',
  animationDelay: '1.6s',
  animationIterationCount: 4,
  animationTimingFunction: 'ease-in-out',
} as const;

const [px, py, pw, ph] = pedestalPlace;
const styles = StyleSheet.create({
  scene: { position: 'absolute', overflow: 'hidden' },
  open: { overflow: 'visible' },
  glow: { position: 'absolute', left: -190, top: -90, width: 810, height: 810 },
  pedestal: { position: 'absolute', left: px, top: py, width: pw, height: ph },
  friend: { position: 'absolute', left: 0, top: 0, width: 420, height: 660 },
});
