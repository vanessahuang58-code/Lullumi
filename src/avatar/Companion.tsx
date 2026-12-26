import { Image } from '@/ui/Image';
import { View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { cutPets, drawnPetFrames, drawnPetSheet, moth, outfitArt, paintedPets } from './art';
import { Crop } from './Crop';
import { companions, companionLabel } from './options';
import { PetBehind, PetLayers, type PetLook } from './PetLayers';

/** The body breathes in and out a little. */
const breathe = css.keyframes({
  '0%': { transform: [{ scaleY: 1 }] },
  '50%': { transform: [{ scaleY: 1.014 }] },
  '100%': { transform: [{ scaleY: 1 }] },
});
/** The head nods side to side. */
const nod = css.keyframes({
  '0%': { transform: [{ rotate: '-1.6deg' }] },
  '50%': { transform: [{ rotate: '1.7deg' }, { translateY: -1.5 }] },
  '100%': { transform: [{ rotate: '-1.6deg' }] },
});
/** Moths float up and down. */
const float = css.keyframes({
  '0%': { transform: [{ translateY: 0 }] },
  '50%': { transform: [{ translateY: -8 }] },
  '100%': { transform: [{ translateY: 0 }] },
});
/** Wings flutter. */
const flutter = css.keyframes({
  '0%': { transform: [{ scaleX: 1 }] },
  '50%': { transform: [{ scaleX: 0.8 }] },
  '100%': { transform: [{ scaleX: 1 }] },
});

/** What a tap makes the friend do. */
export type Trick = 'jump' | 'ruffle' | 'swirl';
const tricks = {
  jump: css.keyframes({
    '0%': { transform: [{ translateY: 0 }] },
    '28%': { transform: [{ translateY: -48 }, { scaleX: 0.97 }, { scaleY: 1.04 }] },
    '52%': { transform: [{ translateY: 0 }, { scaleX: 1.06 }, { scaleY: 0.94 }] },
    '66%': { transform: [{ translateY: -12 }] },
    '80%': { transform: [{ translateY: 0 }, { scaleX: 1.02 }, { scaleY: 0.98 }] },
    '100%': { transform: [{ translateY: 0 }] },
  }),
  ruffle: css.keyframes({
    '0%': { transform: [{ skewX: '0deg' }] },
    '12%': { transform: [{ scaleX: 1.05 }, { scaleY: 0.95 }, { skewX: '4deg' }] },
    '24%': { transform: [{ scaleX: 0.96 }, { scaleY: 1.04 }, { skewX: '-4deg' }] },
    '36%': { transform: [{ scaleX: 1.04 }, { scaleY: 0.97 }, { skewX: '3deg' }] },
    '48%': { transform: [{ skewX: '-2.5deg' }] },
    '60%': { transform: [{ skewX: '1.5deg' }] },
    '72%': { transform: [{ skewX: '-0.8deg' }] },
    '100%': { transform: [{ skewX: '0deg' }] },
  }),
  swirl: css.keyframes({
    '0%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
    '35%': { transform: [{ translateY: -36 }, { rotate: '180deg' }, { scale: 0.95 }] },
    '70%': { transform: [{ translateY: -8 }, { rotate: '360deg' }] },
    '85%': {
      transform: [{ translateY: 0 }, { rotate: '360deg' }, { scaleX: 1.04 }, { scaleY: 0.96 }],
    },
    '100%': { transform: [{ translateY: 0 }, { rotate: '360deg' }] },
  }),
};
const trickMotion = css.create({
  jump: {
    animationName: tricks.jump,
    animationDuration: '0.9s',
    animationTimingFunction: 'ease-out',
  },
  ruffle: {
    animationName: tricks.ruffle,
    animationDuration: '0.8s',
    animationTimingFunction: 'ease-in-out',
  },
  swirl: {
    animationName: tricks.swirl,
    animationDuration: '1.2s',
    animationTimingFunction: 'ease-in-out',
  },
});

const loopMotion = css.create({
  breathe: {
    animationName: breathe,
    animationDuration: '3.3s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  nod: {
    animationName: nod,
    animationDuration: '3.8s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  float: {
    animationName: float,
    animationDuration: '5s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
  flutter: {
    animationName: flutter,
    animationDuration: '1.9s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});

/** Where friends sit on the stage: the middle of their feet. */
const spot = { cx: 98, bottom: 626 };

/**
 * The picked companion on the stage, beside the kid: it breathes and nods (or
 * flutters), and does a little trick each time `trick` changes.
 */
export function Companion({
  look,
  still,
  trick,
}: {
  /** The picked friend and its dress-up. */
  readonly look: PetLook;
  readonly still: boolean;
  /** The latest trick and a count, so the same trick twice still plays. */
  readonly trick: { readonly kind: Trick; readonly count: number } | null;
}) {
  const index = look.companion;
  const companion = companions[index];
  if (!companion) return null;
  const pet = companion.pet;
  const art = companion.art;
  const on = !still;

  let body;
  let box: { left: number; top: number; width: number; height: number };
  if ('drawn' in art) {
    const height = 210;
    const width = (drawnPetFrames.w * height) / drawnPetFrames.h;
    box = { left: spot.cx - width / 2, top: spot.bottom - height, width, height };
    const s = height / drawnPetFrames.h;
    body = (
      <Animated.View
        style={[{ width, height, transformOrigin: '50% 100%' }, on && loopMotion.breathe]}
      >
        {pet ? <PetBehind pet={pet} look={look} width={width} /> : null}
        <Crop
          source={drawnPetSheet}
          sheet={[drawnPetFrames.w * s, drawnPetFrames.h * drawnPetFrames.count * s]}
          from={[0, art.drawn * drawnPetFrames.h * s]}
          at={[0, 0]}
          size={[width, height]}
        />
        {pet ? <PetLayers pet={pet} part="body" look={look} width={width} /> : null}
      </Animated.View>
    );
  } else if ('cut' in art) {
    const size = 240;
    // A painted outfit is the whole friend, so the tint layers sit it out.
    const outfit = look.petHead > 0 ? outfitArt[art.cut]?.[look.petHead - 1] : undefined;
    box = { left: spot.cx - size / 2, top: spot.bottom - size, width: size, height: size };
    body = (
      <Animated.View
        style={[
          { width: size, height: size, transformOrigin: '50% 100%' },
          on && loopMotion.breathe,
        ]}
      >
        {outfit ? null : pet ? <PetBehind pet={pet} look={look} width={size} /> : null}
        <Image
          source={outfit ?? cutPets[art.cut]}
          style={{ width: size, height: size }}
          accessible={false}
        />
        {outfit ? null : pet ? <PetLayers pet={pet} part="body" look={look} width={size} /> : null}
      </Animated.View>
    );
  } else if (art.painted === 'moth') {
    const H = 210;
    box = { left: 0, top: spot.bottom - H * 1.02, width: spot.cx * 2, height: H * 1.02 };
    const one = (k: number, cx: number, top: number, h: number, delay: number) => {
      const w = (moth.w * h) / moth.h;
      return (
        <Animated.View
          key={k}
          style={[
            { position: 'absolute', left: cx - w / 2, top, width: w, height: h },
            on && loopMotion.float,
            on && { animationDelay: `${delay}s` },
          ]}
        >
          {moth.wings.map((wing, i) => (
            <Animated.View
              key={i}
              style={[
                {
                  position: 'absolute',
                  inset: 0,
                  transformOrigin: i === 0 ? '55.5% 52%' : '76.4% 52%',
                },
                on && loopMotion.flutter,
                on && { animationDelay: i === 0 ? '0s' : '0.05s' },
              ]}
            >
              <Image source={wing} style={{ width: w, height: h }} accessible={false} />
            </Animated.View>
          ))}
          <Image
            source={moth.body}
            style={{ position: 'absolute', width: w, height: h }}
            accessible={false}
          />
        </Animated.View>
      );
    };
    const top = (y: number) => y - box.top;
    body = (
      <View style={{ width: box.width, height: box.height }}>
        {one(0, spot.cx - 10, top(spot.bottom - H * 0.78), H * 0.5, 0)}
        {one(1, spot.cx - H * 0.32, top(spot.bottom - H * 1.02), H * 0.34, -1.3)}
        {one(2, spot.cx + H * 0.34, top(spot.bottom - H * 0.98), H * 0.3, -2.4)}
      </View>
    );
  } else {
    const painted = paintedPets[art.painted];
    const height = painted.height;
    const width = (painted.w * height) / painted.h;
    // Nova keeps the exact spot she has in Vanessa's painted builder.
    box =
      art.painted === 'cat'
        ? { left: 4, top: 397, width: 181, height: 231 }
        : { left: spot.cx - width / 2, top: spot.bottom - height, width, height };
    const size = { width: box.width, height: box.height };
    body = (
      <Animated.View
        style={[
          size,
          { transformOrigin: '50% 100%' },
          on && loopMotion.breathe,
          on && { animationDelay: `${-0.7 * index}s` },
        ]}
      >
        {pet ? <PetBehind pet={pet} look={look} width={box.width} /> : null}
        <Image source={painted.body} style={[size, { position: 'absolute' }]} accessible={false} />
        {pet ? <PetLayers pet={pet} part="body" look={look} width={box.width} /> : null}
        <Animated.View
          style={[
            size,
            { position: 'absolute', transformOrigin: painted.nod },
            on && loopMotion.nod,
            on && {
              animationDelay: `${-0.7 * index}s`,
              animationDuration: `${3.4 + (index % 3) * 0.55}s`,
            },
          ]}
        >
          <Image source={painted.head} style={size} accessible={false} />
          {pet ? <PetLayers pet={pet} part="head" look={look} width={box.width} /> : null}
        </Animated.View>
      </Animated.View>
    );
  }

  const playing = trick && !still ? trick : null;
  return (
    <Animated.View
      key={playing ? `${playing.kind}-${playing.count}` : 'rest'}
      accessibilityRole="image"
      accessibilityLabel={companionLabel(companion)}
      style={[
        { position: 'absolute', ...box, transformOrigin: '50% 100%' },
        playing && trickMotion[playing.kind],
      ]}
    >
      {body}
    </Animated.View>
  );
}
