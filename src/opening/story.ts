import { pen } from './writing';

/**
 * Who is where in the opening, second by second. Places are in the units of the word's picture,
 * 1900 wide and 580 tall, so the scene fits any screen; `sky` is how far from there someone is,
 * in screen heights, for coming and going past the edges.
 */
export const word = { width: 1900, height: 580 };

export interface Place {
  /** The middle of the picture. */
  readonly x: number;
  readonly y: number;
  readonly sky?: number;
  /** Degrees, clockwise. */
  readonly turn?: number;
  readonly wide?: number;
  readonly tall?: number;
}

/** When things happen, in seconds from the start. */
export const times = {
  run: 0.4,
  starLeaves: 2.75,
  kidLeaves: 2.95,
  night: 3.1,
  starReturns: 3.75,
  writes: 4.4,
  written: 6.1,
  kidReturns: 5.85,
  together: 6.55,
  waves: 7.7,
  end: 8.9,
};

export const kidSize = { width: 245, height: 313 };
export const starSize = 250;
/** From the middle of the kid's picture down to the soles. */
const soles = 116;

/** The tops of the cloud letters, where feet land, and how long the hop to each one takes. */
const steps = [
  [330, 158, 0],
  [480, 272, 0.2],
  [585, 275, 0.15],
  [752, 162, 0.25],
  [902, 162, 0.22],
  [995, 270, 0.2],
  [1105, 266, 0.15],
  [1215, 258, 0.16],
  [1312, 256, 0.15],
  [1412, 254, 0.15],
  [1618, 250, 0.32],
] as const;

/** Every landing on the clouds: where and when. */
export const landings = steps.reduce<{ x: number; y: number; at: number }[]>(
  (all, [x, y, hop]) => [...all, { x, y, at: (all.at(-1)?.at ?? times.run) + hop }],
  [],
);

const between = (from: number, to: number, part: number) => from + (to - from) * part;
const share = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));
const smooth = (part: number) => part * part * (3 - 2 * part);
/** Up and back down again over 0 to 1. */
const hop = (part: number) => 4 * part * (1 - part);

/** Where feet are at `t` on the run along the letters. */
function run(t: number) {
  const next = landings.findIndex(({ at }) => at > t);
  if (next === 0) return { ...landings[0]!, part: 0 };
  if (next < 0) return { ...landings.at(-1)!, part: 0 };
  const [from, to] = [landings[next - 1]!, landings[next]!];
  const part = share(t, from.at, to.at);
  const height = 45 + Math.abs(to.x - from.x) * 0.25;
  return {
    x: between(from.x, to.x, part),
    y: between(from.y, to.y, part) - hop(part) * height,
    part,
  };
}

/** Squashed flat as the feet touch down, stretched in the air. */
const springy = (part: number) => {
  const flat = Math.max(0, 1 - Math.min(part, 1 - part) / 0.18) * 0.12;
  return { wide: 1 + flat, tall: 1 - flat };
};

const last = landings.at(-1)!;
/** The dot of the "i", and where the kid stands beside it, hand in hand. */
const dot = { x: 1628, y: 140 };
const reach = 174;

/** Which way the two face as they twirl: from 1 through -1 and back, twice around. */
const twirl = (t: number) =>
  Math.cos(4 * Math.PI * smooth(share(t, times.together + 0.1, times.waves - 0.05)));
/** The pair turns around the point between them. */
const middle = dot.x + reach / 2;
const drift = (t: number) => Math.sin((t - times.together) * 3) * 7;

export function kid(t: number): Place {
  if (t < last.at) {
    const { x, y, part } = run(t);
    return { x, y: y - soles, turn: t < times.run ? 0 : 7, ...springy(part) };
  }
  if (t < times.kidLeaves) {
    // One big trampoline bounce on the "i", then a deep crouch.
    const up = share(t, last.at, times.kidLeaves - 0.14);
    const crouch = share(t, times.kidLeaves - 0.14, times.kidLeaves) * 0.2;
    const { wide, tall } = springy(up);
    return {
      x: last.x,
      y: last.y - soles - hop(up) * 130 + crouch * 130,
      wide: wide + crouch * 0.8,
      tall: tall - crouch,
    };
  }
  if (t < times.kidReturns) {
    const gone = share(t, times.kidLeaves, times.kidLeaves + 0.6);
    return { x: last.x + gone * 40, y: last.y - soles, sky: -1.2 * gone ** 1.7, tall: 1.06 };
  }
  if (t < times.together) {
    const here = 1 - (1 - share(t, times.kidReturns, times.together)) ** 3;
    return {
      x: between(1500, dot.x + reach, here),
      y: dot.y + 16,
      sky: 1.1 * (1 - here),
      turn: between(16, 0, here),
    };
  }
  const face = twirl(t);
  return {
    x: middle + (reach / 2) * face,
    y: dot.y + 16 + drift(t),
    wide: face,
    turn: t > times.waves ? Math.sin((t - times.waves) * 6) * 3 : 0,
  };
}

/** The way the star zips in from below and around, up to where the "L" begins. */
const zip = [
  { at: 0, x: 1560, y: 240, sky: 0.95 },
  { at: 0.4, x: 1420, y: -60, sky: 0.02 },
  { at: 0.62, x: 960, y: -130, sky: 0 },
  { at: 0.82, x: 460, y: 40, sky: 0 },
  { at: 1, x: pen[0]![0], y: pen[0]![1], sky: 0 },
] as const;

/** A smooth way through `points` (Catmull-Rom), at `part` of the way from 0 to 1. */
function along(points: readonly number[], places: readonly number[], part: number) {
  const next = Math.min(
    Math.max(
      1,
      places.findIndex((at) => at >= part),
    ),
    places.length - 1,
  );
  const s = share(part, places[next - 1]!, places[next]!);
  const [b, c] = [points[next - 1]!, points[next]!];
  const [a, d] = [points[next - 2] ?? b, points[next + 1] ?? c];
  return b + 0.5 * s * (c - a + s * (2 * a - 5 * b + 4 * c - d + s * (3 * (b - c) + d - a)));
}

function penAt(part: number) {
  const spot = part * (pen.length - 1);
  const [from, to] = [pen[Math.floor(spot)]!, pen[Math.ceil(spot)]!];
  return { x: between(from[0], to[0], spot % 1), y: between(from[1], to[1], spot % 1) };
}

/** The star keeps this far ahead of the kid, in seconds, on the clouds. */
const lead = 0.24;

export function star(t: number): Place {
  const landed = last.at - lead;
  if (t < landed) {
    const { x, y } = run(Math.max(t, times.run - 0.1) + lead);
    const ahead = share(t, times.run - 0.1, times.run + 0.2);
    // At first it hangs in the air beside the kid, just out of reach.
    return {
      x: between(560, x + 40, ahead),
      y: between(70, y - 82, ahead),
      turn: ahead * (t - times.run) * 200,
    };
  }
  if (t < times.starReturns) {
    const aside = smooth(share(t, landed, landed + 0.3));
    const gone = share(t, times.starLeaves, times.starLeaves + 0.5);
    const turned = (landed - times.run) * 200;
    return {
      x: last.x + 40 + aside * 120,
      y: last.y - 82 - aside * 90,
      sky: -1.2 * gone ** 1.7,
      turn: between(turned, 360, aside),
    };
  }
  if (t < times.writes) {
    const part = share(t, times.starReturns, times.writes);
    const at = zip.map((spot) => spot.at);
    const [x, y, sky] = (['x', 'y', 'sky'] as const).map((side) =>
      along(
        zip.map((spot) => spot[side]),
        at,
        part,
      ),
    );
    return { x: x!, y: y!, sky, turn: part * 720 };
  }
  if (t < times.written) {
    const part = share(t, times.writes, times.written);
    return { ...penAt(part), turn: part * 1440 };
  }
  if (t < times.together) {
    const part = smooth(share(t, times.written, times.written + 0.35));
    const [x, y] = pen.at(-1)!;
    return {
      x: between(x, dot.x, part),
      y: between(y, dot.y, part) - hop(part) * 50,
      turn: part * 360,
    };
  }
  const face = twirl(t);
  return { x: middle - (reach / 2) * face, y: dot.y + drift(t), wide: face };
}

/** How big the star is: small as it writes, so the letters show. */
export function starScale(t: number): number {
  const small =
    share(t, times.writes - 0.25, times.writes) - share(t, times.written, times.written + 0.3);
  return 1 - 0.4 * small;
}

export type Pose = 'smiling' | 'laughing' | 'striding' | 'leaping' | 'flying';

/** The picture of the kid that shows at `t`. */
export function pose(t: number): Pose {
  if (t < times.run) return 'smiling';
  if (t < last.at) {
    const step = landings.filter(({ at }) => at <= t).length;
    return step % 2 ? 'leaping' : 'striding';
  }
  if (t < times.kidLeaves) return 'laughing';
  if (t < times.together) return 'flying';
  return 'laughing';
}
