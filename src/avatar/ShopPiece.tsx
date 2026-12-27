import { StyleSheet, View } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { shopConfetti } from '@/theme/palette';
import { Image } from '@/ui/Image';
import { Twinkle } from '@/ui/Twinkle';

import type { Piece } from './pieces';

/**
 * Something painted for the Lumi shop, on the kid. Springs bounce, confetti flies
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
  return (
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
        <Image source={source} style={StyleSheet.absoluteFill} accessible={false} />
      </Animated.View>
      {frame === 'party' && !still ? <Confetti at={[w * 0.22, h * 0.15]} /> : null}
      <PieceLights name={name} box={[0, 0, w, h]} still={still} />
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
      { left: '16%', top: '30%', seconds: 1.7, wait: 0 },
      { left: '83%', top: '22%', seconds: 2.1, wait: 1.4 },
      { left: '70%', top: '74%', seconds: 1.9, wait: 2.6 },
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

const flight = 4.2;
/** Each paper: which way it flies, and how high before it drifts down. */
const papers = Array.from({ length: 14 }, (_, i) => {
  const angle = -Math.PI / 2 + (((i * 5) % 14) / 13 - 0.5) * 2.4;
  const far = 34 + ((i * 7) % 5) * 7;
  const [dx, dy] = [Math.cos(angle) * far, Math.sin(angle) * far];
  const spin = (i % 2 ? 1 : -1) * (200 + i * 14);
  return {
    color: shopConfetti[i % shopConfetti.length]!,
    wait: (i * flight) / 14,
    fall: css.keyframes({
      '0%': {
        opacity: 0,
        transform: [{ translateX: 0 }, { translateY: 0 }, { rotate: '0deg' }, { scale: 0.4 }],
      },
      '10%': {
        opacity: 1,
        transform: [
          { translateX: dx * 0.5 },
          { translateY: dy * 0.7 },
          { rotate: `${spin * 0.2}deg` },
          { scale: 1 },
        ],
      },
      '30%': {
        opacity: 1,
        transform: [
          { translateX: dx },
          { translateY: dy },
          { rotate: `${spin * 0.45}deg` },
          { scale: 1 },
        ],
      },
      '80%': {
        opacity: 1,
        transform: [
          { translateX: dx * 1.35 },
          { translateY: dy + 62 },
          { rotate: `${spin * 0.9}deg` },
          { scale: 1 },
        ],
      },
      '100%': {
        opacity: 0,
        transform: [
          { translateX: dx * 1.4 },
          { translateY: dy + 86 },
          { rotate: `${spin}deg` },
          { scale: 0.8 },
        ],
      },
    }),
  };
});

/** Little papers that puff out of the party hat's top and drift down. */
function Confetti({ at: [left, top] }: { readonly at: readonly [number, number] }) {
  return papers.map(({ color, wait, fall }, i) => (
    <Animated.View
      key={i}
      style={{
        position: 'absolute',
        left,
        top,
        width: i % 3 ? 5 : 6,
        height: i % 3 ? 8 : 6,
        borderRadius: i % 3 ? 1.5 : 3,
        backgroundColor: color,
        animationName: fall,
        animationDuration: `${flight}s`,
        animationDelay: `${-wait}s`,
        animationIterationCount: 'infinite',
        animationTimingFunction: 'ease-out',
      }}
    />
  ));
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
