import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { shopConfetti } from '@/theme/palette';
import { Twinkle } from '@/ui/Twinkle';
import { WaitedImage } from '@/ui/WaitedImage';

import type { Piece } from './pieces';

/**
 * Something painted for the Lumi shop, on the kid. Springs bounce, confetti rains
 * and sparkles twinkle, all slowly, unless it is `still`.
 */
export function ShopPiece({
  piece: {
    source,
    box: [x, y, w, h],
    turn = 0,
  },
  name,
  up,
  still,
}: {
  readonly piece: Piece;
  readonly name: string;
  /** How much higher it sits on tall hair. */
  readonly up: number;
  readonly still: boolean;
}) {
  const frame = name.split(':')[0]!;
  const foot = springFeet[frame];
  const art = (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: x,
        top: y - up,
        width: w,
        height: h,
        transform: [{ rotate: `${turn}deg` }],
      }}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          foot && !still && [moving.spring, { transformOrigin: foot }],
        ]}
      >
        <WaitedImage source={source} style={StyleSheet.absoluteFill} accessible={false} />
      </Animated.View>
      <PieceLights name={name} box={[0, 0, w, h]} still={still} />
    </View>
  );
  if (frame !== 'party' || still) return art;
  const rain = { at: [x, y - up, w, h], color: name.split(':')[1]! } as const;
  return (
    <View pointerEvents="none" style={{ position: 'absolute' }}>
      <Confetti {...rain} under />
      {art}
      <Confetti {...rain} under={false} />
    </View>
  );
}

/** Where each spring stands on its band, as shares of its picture. */
const springFeet: Readonly<Record<string, string>> = {
  heartSpringL: '89% 97.6%',
  heartSpringR: '20% 95.3%',
  cloverSpringL: '86.7% 97.5%',
  cloverSpringR: '22% 95%',
};

/** Lights on what glitters, by frame, as shares of its picture's width and height. */
const lights: Readonly<
  Record<
    string,
    {
      /** How large each is, as a share of the width. */
      readonly size: number;
      readonly at: readonly {
        readonly left: `${number}%`;
        readonly top: `${number}%`;
        readonly seconds: number;
        readonly wait: number;
      }[];
    }
  >
> = {
  dotBow: {
    size: 0.2,
    at: [
      { left: '18%', top: '46%', seconds: 1.7, wait: 0 },
      { left: '74%', top: '22%', seconds: 2.1, wait: 1.4 },
      { left: '80%', top: '59%', seconds: 1.9, wait: 2.6 },
      { left: '33%', top: '66%', seconds: 2.3, wait: 3.5 },
    ],
  },
  gem: {
    size: 1.1,
    at: [
      { left: '30%', top: '60%', seconds: 1.8, wait: 0 },
      { left: '72%', top: '82%', seconds: 2.3, wait: 2.1 },
    ],
  },
};

const share = (part: number) => `${part * 100}%` as const;
const glintLight = { seconds: 2.2, wait: 0.6 };

/** Soft lights that come and go on a piece that glitters, laid over its `box`. */
export function PieceLights({
  name,
  box: [left, top, width, height],
  glint,
  still,
}: {
  readonly name: string;
  readonly box: Piece['box'];
  /** The one place that shines in the frame that shows, for a piece that hangs another way on each top. */
  readonly glint?: readonly [number, number] | undefined;
  readonly still: boolean;
}) {
  const { size, at } = glint
    ? { size: 0.26, at: [{ left: share(glint[0]), top: share(glint[1]), ...glintLight }] }
    : (lights[name.split(':')[0]!] ?? {});
  if (!size || !at) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left, top, width, height }}>
      {at.map(({ seconds, wait, ...place }) => (
        <Twinkle
          key={place.left}
          light="spark"
          size={width * size}
          seconds={seconds}
          wait={wait}
          still={still}
          style={place}
        />
      ))}
    </View>
  );
}

/**
 * Little square papers that rain down all around the party hat: `under` it and in front of it.
 * Each sways from side to side and turns as it falls. `at` is the hat's own place.
 */
const paperCount = 44;
const papers = Array.from({ length: paperCount }, (_, i) => {
  // Spread evenly over the width and the time, with no two neighbours falling together.
  const across = ((i * 13) % paperCount) / (paperCount - 1);
  const sway = (i % 2 ? 1 : -1) * (7 + ((i * 5) % 4) * 3);
  const turn = (i % 3 ? 1 : -1) * (180 + ((i * 7) % 5) * 45);
  const seconds = 4.6 + ((i * 3) % 5) * 0.5;
  // Those at the sides fall past the brim, those in the middle stop on the hat.
  const down = 0.72 + Math.abs(across - 0.5) * 0.7;
  return {
    across,
    seconds,
    wait: (((i * 7) % paperCount) / paperCount) * seconds,
    size: 6 + (i % 3) * 1.5,
    fall: (height: number) =>
      css.keyframes(
        Object.fromEntries(
          [0, 0.12, 0.25, 0.5, 0.75, 0.88, 1].map((t) => [
            `${t * 100}%`,
            {
              opacity: t === 0 || t === 1 ? 0 : 1,
              transform: [
                { translateX: Math.sin(t * Math.PI * 4) * sway },
                { translateY: t * down * height },
                { rotate: `${t * turn}deg` },
              ],
            },
          ]),
        ),
      ),
  };
});

function Confetti({
  at: [left, top, width, height],
  color,
  under,
}: {
  readonly at: readonly [number, number, number, number];
  readonly color: string;
  readonly under: boolean;
}) {
  const [falls] = useState(() => papers.map(({ fall }) => fall(height * 1.12)));
  const colors = shopConfetti[color] ?? shopConfetti.Rainbow!;
  return papers.map(({ across, seconds, wait, size }, i) =>
    (i % 3 === 0) === under ? (
      <Animated.View
        key={i}
        style={{
          position: 'absolute',
          left: left + (across * 1.7 - 0.35) * width,
          top: top - height * 0.12,
          width: size,
          height: size,
          borderRadius: 1.2,
          backgroundColor: colors[i % colors.length]!,
          animationName: falls[i]!,
          animationDuration: `${seconds}s`,
          animationDelay: `${-wait}s`,
          animationIterationCount: 'infinite',
          animationTimingFunction: 'linear',
        }}
      />
    ) : null,
  );
}

const moving = css.create({
  spring: {
    animationName: css.keyframes({
      '0%': { transform: [{ rotate: '-4deg' }, { scaleY: 1 }] },
      '25%': { transform: [{ rotate: '0deg' }, { scaleY: 1.05 }] },
      '50%': { transform: [{ rotate: '4deg' }, { scaleY: 1 }] },
      '75%': { transform: [{ rotate: '0deg' }, { scaleY: 0.94 }] },
      '100%': { transform: [{ rotate: '-4deg' }, { scaleY: 1 }] },
    }),
    animationDuration: '1.8s',
    animationIterationCount: 'infinite',
    animationTimingFunction: 'ease-in-out',
  },
});
