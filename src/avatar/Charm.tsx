import { createContext, use, type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { css } from 'react-native-reanimated';

import { beeTrail, beeTrailEdge } from '@/theme/palette';
import { Twinkle } from '@/ui/Twinkle';
import { WaitedImage } from '@/ui/WaitedImage';

import { charmArt } from './charmArt';
import {
  beeWays,
  beeWidth,
  charmKind,
  cloudOn,
  onRing,
  placesFor,
  rainbowOn,
  ringOn,
  type RingKind,
} from './charms';
import type { LookValues } from './look';
import type { Accessory, Kid } from './options';

/** How often the rainbow was tapped. Each tap makes it shine for a second. */
export const Shines = createContext(0);

interface CharmProps {
  readonly accessory: Accessory;
  readonly look: LookValues;
  readonly layer: 'behind' | 'front';
  readonly still: boolean;
}

/**
 * An accessory that moves by itself: in the hair, over the head or around the kid. What goes
 * all the way round is drawn twice, `behind` the kid and in `front`, and each shows its half.
 * All of it moves slowly and holds still when `still`.
 */
export function Charm(props: CharmProps) {
  const kind = charmKind(props.accessory);
  if (kind === 'bee') return <Bee {...props} />;
  if (kind === 'dizzy') return <Dizzy {...props} />;
  if (kind === 'asteroids') return <Asteroids {...props} />;
  if (props.layer === 'behind') return null;
  if (kind === 'beads') return <Beads {...props} />;
  if (kind === 'hairStars') return <HairStars {...props} />;
  if (kind === 'rainbow') return <Rainbow {...props} />;
  const shower = showers[kind];
  return shower ? <Cloud {...props} {...shower} /> : <Butterflies {...props} />;
}

type Frames = ReturnType<typeof css.keyframes>;
/** Movements made before, as the same ones serve every time a look is drawn. */
const made = new Map<string, Frames>();
function movement(key: string, make: () => Frames): Frames {
  const known = made.get(key) ?? make();
  made.set(key, known);
  return known;
}

type Pose = { readonly opacity: number; readonly transform: NonNullable<ViewStyle['transform']> };

/** Plays a movement over and over, or holds the pose it has at `at`, a share of its way. */
function Moving({
  frames,
  pose,
  at,
  seconds,
  easing = 'linear',
  still,
  style,
  children,
}: {
  readonly frames: () => Frames;
  readonly pose: (at: number) => Partial<Pose>;
  /** Where on its way it starts. */
  readonly at: number;
  readonly seconds: number;
  readonly easing?: 'linear' | 'ease-in-out';
  readonly still: boolean;
  readonly style?: ViewStyle;
  readonly children: ReactNode;
}) {
  const start = ((at % 1) + 1) % 1;
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        style,
        still
          ? pose(start)
          : {
              animationName: frames(),
              animationDuration: `${seconds}s`,
              animationDelay: `${-start * seconds}s`,
              animationIterationCount: 'infinite',
              animationTimingFunction: easing,
            },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const percent = (share: number) => `${Math.round(share * 1e5) / 1e3}%` as const;

/** A movement drawn through evenly spaced poses. */
const through = (pose: (at: number) => Partial<Pose>, steps: number) =>
  css.keyframes(
    Object.fromEntries(
      Array.from({ length: steps + 1 }, (_, i) => [percent(i / steps), pose(i / steps)]),
    ),
  );

type Span = readonly [from: number, to: number];
const inside = (spans: readonly Span[], at: number) =>
  spans.some(([from, to]) => at >= from && at <= to);

/** The same for what shows only on parts of its way: it is gone between them at once. */
function throughSpans(
  transform: (at: number) => Pose['transform'],
  spans: readonly Span[],
  steps: number,
) {
  const instant = 0.0002;
  const frames: Record<string, Pose> = {};
  const add = (at: number, opacity: number, from = at) => {
    frames[percent(at)] = { opacity, transform: transform(from) };
  };
  add(0, 0, spans[0]![0]);
  add(1, 0, spans.at(-1)![1]);
  for (const [from, to] of spans) {
    if (from > 0) add(from - instant, 0, from);
    add(from, 1);
    for (let i = Math.floor(from * steps) + 1; i / steps < to; i++) add(i / steps, 1);
    add(to, 1);
    if (to < 1) add(to + instant, 0, to);
  }
  return css.keyframes(frames);
}

/** A picture with its middle at the corner it is moved from. */
function Art({
  name,
  w,
  flip = false,
}: {
  readonly name: string;
  readonly w: number;
  readonly flip?: boolean;
}) {
  const [source, tall] = charmArt[name]!;
  const h = w * tall;
  return (
    <WaitedImage
      source={source}
      style={{
        position: 'absolute',
        left: -w / 2,
        top: -h / 2,
        width: w,
        height: h,
        ...(flip ? { transform: [{ scaleX: -1 }] } : {}),
      }}
      accessible={false}
    />
  );
}

/** Pictures of one thing that take turns, as in a flip book. */
function FlipBook({
  names,
  w,
  seconds,
  wait,
  still,
}: {
  readonly names: readonly [string, string, string];
  readonly w: number;
  /** For there and back. */
  readonly seconds: number;
  readonly wait: number;
  readonly still: boolean;
}) {
  if (still) return <Art name={names[0]} w={w} />;
  return names.map((name, i) => (
    <Moving
      key={name}
      frames={() => movement(`page ${i}`, pages[i]!)}
      pose={() => ({})}
      at={wait}
      seconds={seconds}
      still={false}
      style={styles.corner}
    >
      <Art name={name} w={w} />
    </Moving>
  ));
}
/** The first, second, third and again the second, a quarter of the time each. */
const page = (...on: readonly Span[]) =>
  css.keyframes(
    Object.fromEntries(
      [0, 0.25, 0.5, 0.75]
        .flatMap((from) => {
          const opacity = inside(on, from + 0.1) ? 1 : 0;
          return [
            [percent(from), { opacity }],
            [percent(from + 0.2499), { opacity }],
          ];
        })
        .concat([['100%', { opacity: inside(on, 0.1) ? 1 : 0 }]]),
    ),
  );
const pages = [() => page([0, 0.25]), () => page([0.25, 0.5], [0.75, 1]), () => page([0.5, 0.75])];

/** How far the wings are open through six seconds: a few slow beats and two quick ones. */
const beats = [
  [0, 1],
  [15, 0.1],
  [31.7, 1],
  [45, 0.93],
  [50, 0.25],
  [55, 1],
  [60, 0.25],
  [65.8, 1],
  [83.3, 0.15],
  [100, 1],
] as const;
/** Each butterfly's head, where the wings meet, as shares of its picture; the way they fold; how nearly they close. */
const flies = [
  { size: 'big', head: '45.03% 45.24%', fold: 22.17, least: 0.3, flip: false },
  { size: 'small', head: '26.89% 65.39%', fold: -53.34, least: 0.5, flip: true },
] as const;

function Butterflies({ accessory, look, still }: CharmProps) {
  const color = accessory.frame.split(':')[1]!.toLowerCase();
  return placesFor(look).fly.map(([x, y, w, turn], i) => {
    const { size, head, fold, least, flip } = flies[i]!;
    const [source, tall] = charmArt[`${size}-wings-${color}`]!;
    const open = (part: number) => ({
      transform: [
        { rotate: `${fold}deg` },
        { scaleX: least + (1 - least) * part },
        { rotate: `${-fold}deg` },
      ],
    });
    return (
      <View
        key={size}
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: x - w / 2,
          top: y - (w * tall) / 2,
          width: w,
          height: w * tall,
          transform: [{ rotate: `${turn}deg` }, { scaleX: flip ? -1 : 1 }],
        }}
      >
        <Moving
          frames={() =>
            movement(`wings ${size}`, () =>
              css.keyframes(Object.fromEntries(beats.map(([at, part]) => [`${at}%`, open(part)]))),
            )
          }
          pose={() => open(1)}
          at={i * 0.38 + (look.kid === 'boy' ? 0.2 : 0)}
          seconds={6}
          easing="ease-in-out"
          still={still}
          style={{ ...StyleSheet.absoluteFill, transformOrigin: head }}
        >
          <WaitedImage source={source} style={StyleSheet.absoluteFill} accessible={false} />
        </Moving>
        <WaitedImage
          source={charmArt[`${size}-body-${color}`]![0]}
          style={StyleSheet.absoluteFill}
          accessible={false}
        />
      </View>
    );
  });
}

/** Strings of beads that hang and sway from their top end, each a little after the one before. */
function Beads({ look, still }: CharmProps) {
  return placesFor(look).beads.map(([art, x, y, w, h, turn], i) => {
    const [source, tall] = charmArt[`string-${art}`]!;
    const reach = h < 100 ? 3.6 : 2.6;
    const sway = (at: number) => ({
      transform: [
        { rotate: `${reach * Math.sin(at * 2 * Math.PI) + 0.8 * Math.sin(at * 4 * Math.PI)}deg` },
      ],
    });
    return (
      <View
        key={i}
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: x - w / 2,
          top: y,
          width: w,
          height: h,
          transformOrigin: '50% 0%',
          transform: [{ rotate: `${turn}deg` }],
        }}
      >
        <Moving
          frames={() => movement(`sway ${reach}`, () => through(sway, 16))}
          pose={() => ({})}
          at={-i * 0.11}
          seconds={3.2}
          still={still}
          style={{ ...StyleSheet.absoluteFill, transformOrigin: '50% 0%', overflow: 'hidden' }}
        >
          {/* A short string is the lower end of the whole one. */}
          <WaitedImage
            source={source}
            style={{ position: 'absolute', left: 0, bottom: 0, width: w, height: w * tall }}
            accessible={false}
          />
        </Moving>
      </View>
    );
  });
}

const starSeconds = 4;
const tip = (at: number) => {
  const lit = Math.max(0, Math.cos(at * 2 * Math.PI)) ** 3;
  return {
    transform: [{ rotate: `${5 * Math.sin(at * 2 * Math.PI)}deg` }, { scale: 1 + 0.1 * lit }],
  };
};

/** Little stars in the hair that twinkle one after another. */
function HairStars({ look, still }: CharmProps) {
  return placesFor(look).stars.map(([art, x, y, w, turn], i) => {
    const at = (i * 0.618) % 1;
    return (
      <View
        key={i}
        pointerEvents="none"
        style={{ position: 'absolute', left: x, top: y, transform: [{ rotate: `${turn}deg` }] }}
      >
        <Moving
          frames={() => movement('tip', () => through(tip, 16))}
          pose={() => ({})}
          at={at}
          seconds={starSeconds}
          still={still}
          style={styles.corner}
        >
          <Art name={`star-${art}`} w={w} />
        </Moving>
        <Twinkle
          light="spark"
          size={w * 0.95}
          seconds={starSeconds / 2}
          wait={(at + 0.5) * starSeconds}
          still={still}
          style={{ left: -w * 0.2, top: -w * 0.22 }}
        />
      </View>
    );
  });
}

interface Shower {
  readonly cloud: string;
  readonly pieces: readonly (readonly [art: string, w: number])[];
  /** How many are in the air at once. */
  readonly count: Readonly<Record<Kid, number>>;
  readonly seconds: number;
  /** How far a piece drifts to the sides, and turns. */
  readonly sway: number;
  readonly turn: number;
}
const showers: Readonly<Record<string, Shower>> = {
  rainCloud: {
    cloud: 'rain',
    pieces: [['drop-0', 7.5]],
    count: { girl: 16, boy: 16 },
    seconds: 1.5,
    sway: 0,
    turn: 0,
  },
  snowCloud: {
    cloud: 'snow',
    pieces: [
      ['flake-0', 11.5],
      ['flake-1', 11.5],
      ['flake-2', 11.5],
    ],
    count: { girl: 11, boy: 11 },
    seconds: 4.2,
    sway: 5,
    turn: 40,
  },
  luckyCloud: {
    cloud: 'lucky',
    pieces: [
      ['clover-0', 15],
      ['star-01', 11.7],
      ['star-00', 11.7],
      ['clover-2', 15],
      ['star-10', 11.7],
      ['clover-1', 15],
      ['star-00', 11.7],
    ],
    // Vanessa found more clovers too many on the boy (2027-01-01).
    count: { girl: 9, boy: 7 },
    seconds: 3.6,
    sway: 3,
    turn: 35,
  },
  heartCloud: {
    cloud: 'hearts',
    pieces: [
      ['heart-0', 13],
      ['heart-1', 13],
      ['heart-2', 13],
    ],
    count: { girl: 10, boy: 9 },
    seconds: 3.8,
    sway: 4,
    turn: 14,
  },
};

/** A cloud over the head. Its pieces shower down, each slowly fading away. */
function Cloud({ look, still, cloud, pieces, count, seconds, sway, turn }: CharmProps & Shower) {
  const { x, y, w, from, to } = cloudOn(look);
  const falls = count[look.kid] * 2;
  const fall = to - from;
  return (
    <>
      {Array.from({ length: falls }, (_, i) => {
        const [art, size] = pieces[i % pieces.length]!;
        // Spread so that no two neighbours fall together.
        const across = ((i * 0.618034 + 0.1) % 1) - 0.5;
        const way = i % 6;
        const phase = way * 1.05;
        const lean = [0.5, -0.8, 0.1, 0.9, -0.3, -0.6][way]!;
        // It falls in the first half and rests in the second, so two drops take turns in a place.
        const pose = (at: number): Pose => {
          const part = Math.min(1, at * 2);
          const gone = Math.min(1, (1 - part) / 0.42);
          return {
            opacity: gone * gone * (3 - 2 * gone),
            transform: [
              { translateX: sway * Math.sin(phase + part * 4.2) },
              { translateY: fall * (sway ? part : part ** 1.25) },
              { rotate: `${turn * (lean * 0.6 + 0.5 * Math.sin(phase + part * 3.4))}deg` },
            ],
          };
        };
        return (
          <Moving
            key={i}
            frames={() =>
              movement(`fall ${cloud} ${way} ${Math.round(fall)}`, () => through(pose, 32))
            }
            pose={pose}
            at={i / falls}
            seconds={seconds * 2}
            still={still}
            style={{ position: 'absolute', left: x + w * across * 0.8, top: from }}
          >
            <Art name={art} w={size * (look.kid === 'girl' ? 1 : 1.08) * (0.86 + (i % 5) * 0.06)} />
          </Moving>
        );
      })}
      <Moving
        frames={() => movement('hover', () => through(hover, 16))}
        pose={() => ({})}
        at={0}
        seconds={5}
        still={still}
        style={{ position: 'absolute', left: x, top: y }}
      >
        <Art name={`cloud-${cloud}`} w={w} />
      </Moving>
    </>
  );
}
const hover = (at: number) => ({
  transform: [{ translateY: 1.6 * Math.sin(at * 2 * Math.PI) }],
});

const bob = (at: number) => {
  const side = Math.sin(at * 2 * Math.PI);
  return {
    transform: [
      { translateX: 9 * side },
      { translateY: -2.5 * side * side },
      { rotate: `${5 * side}deg` },
    ],
  };
};
/** One slow swell of light. Two the same, so a second tap plays it again. */
const shine = () =>
  css.keyframes({
    '0%': { opacity: 0 },
    '40%': { opacity: 1 },
    '55%': { opacity: 1 },
    '100%': { opacity: 0 },
  });
const shines = [shine(), shine()] as const;

/** A rainbow that bobs from side to side, and shines brightly for a second when it is tapped. */
function Rainbow({ look, still }: CharmProps) {
  const taps = use(Shines);
  const { x, y, w, h } = rainbowOn(look);
  return (
    <Moving
      frames={() => movement('bob', () => through(bob, 24))}
      pose={() => ({})}
      at={0}
      seconds={3.6}
      still={still}
      style={{ position: 'absolute', left: x, top: y }}
    >
      <Art name="rainbow" w={w} />
      <Animated.View
        style={[
          // The picture of its light is this much larger on each side.
          {
            position: 'absolute',
            left: -w * 0.75,
            top: -h * 0.92,
            width: w * 1.5,
            height: h * 1.6,
            opacity: 0,
          },
          taps > 0 && {
            animationName: shines[taps % 2]!,
            animationDuration: '1.05s',
            animationTimingFunction: 'ease-in-out',
          },
        ]}
      >
        <WaitedImage
          source={charmArt['rainbow-shine']![0]}
          style={StyleSheet.absoluteFill}
          accessible={false}
        />
      </Animated.View>
    </Moving>
  );
}

const halves = { front: [[0, 0.5]], behind: [[0.5, 1]] } as const satisfies Record<
  string,
  readonly Span[]
>;

/** One thing on its way around the head, with only the half shown that its layer is for. */
function Circling({
  kind,
  look,
  layer,
  still,
  at,
  seconds,
  depth,
  turns = false,
  children,
}: {
  readonly kind: RingKind;
  readonly look: LookValues;
  readonly layer: 'behind' | 'front';
  readonly still: boolean;
  readonly at: number;
  readonly seconds: number;
  /** How much smaller it is on the far side. */
  readonly depth: number;
  /** Whether it looks where it goes. */
  readonly turns?: boolean;
  readonly children: ReactNode;
}) {
  const ring = ringOn(kind, look);
  const spans = halves[layer];
  const transform = (on: number): Pose['transform'] => {
    const { x, y, near } = onRing(ring, on);
    const size = 1 - depth + depth * near;
    const facing = Math.max(0.5, Math.min(1, Math.abs(near) * 3.2)) * (layer === 'front' ? 1 : -1);
    return [
      { translateX: x },
      { translateY: y },
      { rotate: turns ? (layer === 'front' ? '-4deg' : '4deg') : '0deg' },
      { scaleX: size * (turns ? facing : 1) },
      { scaleY: size },
    ];
  };
  return (
    <Moving
      frames={() =>
        movement(`${kind} ${layer} ${turns} ${look.kid} ${look.hairStyle}`, () =>
          throughSpans(transform, spans, 32),
        )
      }
      pose={(on) => ({ opacity: inside(spans, on) ? 1 : 0, transform: transform(on) })}
      at={at}
      seconds={seconds}
      still={still}
      style={styles.corner}
    >
      {children}
    </Moving>
  );
}

/** Something that rocks a little on its way. */
function Rocking({
  by,
  seconds,
  wait,
  still,
  children,
}: {
  readonly by: number;
  readonly seconds: number;
  readonly wait: number;
  readonly still: boolean;
  readonly children: ReactNode;
}) {
  const rock = (at: number) => {
    const side = Math.sin(at * 2 * Math.PI);
    return { transform: [{ translateY: 2.2 * side }, { rotate: `${by * side}deg` }] };
  };
  return (
    <Moving
      frames={() => movement(`rock ${by}`, () => through(rock, 16))}
      pose={rock}
      at={wait}
      seconds={seconds}
      still={still}
      style={styles.corner}
    >
      {children}
    </Moving>
  );
}

const rockSizes = [22, 13, 18, 12, 21, 14, 17, 12];
const rocks = Array.from({ length: 14 }, (_, i) => ({
  art: `rock-${Math.floor(((i * 3) % 10) / 5)}${((i * 3) % 10) % 5}`,
  at: i / 14 + (((i * 5) % 7) - 3) * 0.004,
  w: rockSizes[i % 8]!,
}));
const sparks = Array.from({ length: 7 }, (_, i) => ({
  art: ['star-00', 'star-10', 'star-03'][i % 3]!,
  at: (i + 0.5) / 7,
  w: 11,
}));
/** How large the picture of the belt's glow is, for a ring 100 to each side. */
const glowSize = { w: 260, h: 140 };

/** Asteroids in a glowing belt around the head. */
function Asteroids({ look, layer, still }: CharmProps) {
  const ring = ringOn('asteroids', look);
  const scale = ring.across / 100;
  const size = look.kid === 'girl' ? 1.22 : 1.32;
  return (
    <>
      <WaitedImage
        source={charmArt[layer === 'front' ? 'belt' : 'beltBehind']![0]}
        style={{
          position: 'absolute',
          left: ring.x - (glowSize.w / 2) * scale,
          top: ring.y - (glowSize.h / 2) * scale,
          width: glowSize.w * scale,
          height: glowSize.h * scale,
        }}
        accessible={false}
      />
      {[...sparks.map((spark) => ({ ...spark, w: 5 })), ...rocks].map(({ art, at, w }, i) => (
        <Circling
          key={i}
          kind="asteroids"
          look={look}
          layer={layer}
          still={still}
          at={at}
          seconds={12}
          depth={0.14}
        >
          <Rocking by={14} seconds={6} wait={i * 0.3} still={still}>
            <Art name={art} w={w * size} />
          </Rocking>
        </Circling>
      ))}
    </>
  );
}

const planets = [
  ['bird', 56],
  ['planet-0', 44],
  ['planet-2', 25],
  ['bird', 56],
  ['planet-1', 29],
  ['planet-3', 27],
  ['bird', 56],
] as const;
const birds = ['bird-0', 'bird-1', 'bird-2'] as const;

/** Little birds, planets and stars that fly around the head, as for someone dizzy in a cartoon. */
function Dizzy({ look, layer, still }: CharmProps) {
  const size = look.kid === 'girl' ? 1 : 1.1;
  const circle = { kind: 'dizzy', look, layer, still, seconds: 7.2, depth: 0.16 } as const;
  return (
    <>
      {sparks.map(({ art, at, w }, i) => (
        <Circling key={i} {...circle} at={at}>
          <Art name={art} w={w * size} />
        </Circling>
      ))}
      {planets.map(([what, w], i) => (
        <Circling key={i} {...circle} at={i / 7} turns={what === 'bird'}>
          <Rocking by={what === 'bird' ? 0 : 8} seconds={2.4} wait={i * 0.27} still={still}>
            {what === 'bird' ? (
              <FlipBook names={birds} w={w * size} seconds={0.48} wait={i * 0.3} still={still} />
            ) : (
              <Art name={what} w={w * size} />
            )}
          </Rocking>
        </Circling>
      ))}
    </>
  );
}

const beeSeconds = 9.6;
const bees = ['bee-0', 'bee-1', 'bee-2'] as const;
const dashes = Array.from({ length: 8 }, (_, i) => ({ far: 44 + i * 20, light: 1 - i / 8.5 }));

/** A bee that buzzes around the whole kid, with a little trail of dashes that begins at its stinger. */
function Bee({ look, layer, still }: CharmProps) {
  const { at, front, length } = beeWays[look.kid];
  const spans: readonly Span[] =
    layer === 'front' ? front : front.map(([, to], i) => [to, front[i + 1]?.[0] ?? 1] as const);
  const side = layer === 'front' ? 1 : -1;
  const flying = (share: number): Pose['transform'] => {
    const { x, y, near, dx, dy } = at(share);
    const tilt = Math.atan2(dy, Math.abs(dx) + 0.05) / (Math.PI / 180);
    const size = 0.92 + 0.08 * near;
    return [
      { translateX: x },
      { translateY: y },
      { rotate: `${Math.max(-28, Math.min(28, tilt)) * side}deg` },
      { scaleX: size * side * Math.max(0.55, Math.min(1, Math.abs(dx) * 4)) },
      { scaleY: size },
    ];
  };
  const trailing = (share: number): Pose['transform'] => {
    const { x, y, dx, dy } = at(share);
    // Measured from the way it mostly goes, so it never swings round.
    const turn = Math.atan2(dy * side, dx * side) / (Math.PI / 180);
    return [{ translateX: x }, { translateY: y }, { rotate: `${turn}deg` }];
  };
  const way = { seconds: beeSeconds, still, style: styles.corner };
  /** Where it holds still: in front of the kid, at the side. */
  const start = front[1]![1] - 0.05;
  return (
    <>
      {dashes.map(({ far, light }) => (
        <Moving
          key={far}
          {...way}
          frames={() =>
            movement(`trail ${look.kid} ${layer}`, () => throughSpans(trailing, spans, 96))
          }
          pose={(on) => ({ opacity: inside(spans, on) ? 1 : 0, transform: trailing(on) })}
          at={start - far / length}
        >
          <View
            style={{
              position: 'absolute',
              left: -5.5,
              top: -(1.9 + light * 1.9) / 2,
              width: 11,
              height: 1.9 + light * 1.9,
              borderRadius: 2,
              backgroundColor: beeTrail,
              // Seen on a night sky too.
              boxShadow: `0 0 0 0.9px ${beeTrailEdge}`,
              opacity: Math.min(1, light * 1.25),
            }}
          />
        </Moving>
      ))}
      <Moving
        {...way}
        frames={() => movement(`bee ${look.kid} ${layer}`, () => throughSpans(flying, spans, 96))}
        pose={(on) => ({ opacity: inside(spans, on) ? 1 : 0, transform: flying(on) })}
        at={start}
      >
        <FlipBook names={bees} w={beeWidth} seconds={0.2} wait={0} still={still} />
      </Moving>
    </>
  );
}

const styles = StyleSheet.create({ corner: { position: 'absolute', left: 0, top: 0 } });
