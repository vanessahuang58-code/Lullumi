import { kidClips, pairClips, starTurns } from './clips';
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
  waves: 8.75,
  end: 10,
};

export const kidSize = { width: 186, height: 238 };
export const starSize = 250;
/** Of the picture with both, at the same scale. */
export const pairSize = { width: 442, height: 313 };
/** From the middle of the kid's picture down to the soles. */
const soles = 88;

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
const springy = (part: number, most = 0.1) => {
  const flat = Math.max(0, 1 - Math.min(part, 1 - part) / 0.18) * most;
  return { wide: 1 + flat, tall: 1 - flat };
};

const last = landings.at(-1)!;
/** The dot of the "i". From there, hand in hand, to the middle of the kid and of the pair's picture,
    as film.py holds them. */
const dot = { x: 1628, y: 140 };
const toKid = { x: 153, y: 11 };
const toPair = { x: 87, y: 16 };

const drift = (t: number) => Math.sin((t - times.together) * 3) * 7;

export function kid(t: number): Place {
  if (t < last.at) {
    const { x, y, part } = run(t);
    // Before the first hop the kid only just crouches for it.
    const ready = 0.1 * share(t, times.run - 0.15, times.run);
    return { x, y: y - soles, ...springy(part, ready) };
  }
  if (t < times.kidLeaves) {
    // One big trampoline bounce on the "i", then a deep crouch.
    const up = share(t, last.at, times.kidLeaves - 0.14);
    const crouch = share(t, times.kidLeaves - 0.14, times.kidLeaves) * 0.2;
    const { wide, tall } = springy(up);
    return {
      x: last.x,
      y: last.y - soles - hop(up) * 130 + crouch * 130,
      wide: wide + crouch * 0.2,
      tall: tall - crouch * 0.4,
    };
  }
  if (t < times.kidReturns) {
    const gone = share(t, times.kidLeaves, times.kidLeaves + 0.6);
    return { x: last.x + gone * 40, y: last.y - soles, sky: -1.2 * gone ** 1.7, tall: 1.06 };
  }
  if (t < times.together) {
    // Still quick when their hands meet, so the spin takes it on.
    const here = 1 - (1 - share(t, times.kidReturns, times.together)) ** 1.7;
    return {
      x: between(1500, dot.x + toKid.x, here),
      y: dot.y + toKid.y,
      sky: 1.1 * (1 - here),
      turn: between(16, 0, here),
    };
  }
  return { x: dot.x + toKid.x, y: dot.y + toKid.y };
}

/** Where the two are once they hold hands: around the point between them. */
export function pair(t: number): Place {
  return { x: dot.x + toPair.x, y: dot.y + toPair.y + (t > times.together ? drift(t) : 0) };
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
      x: between(515, x + 40, ahead),
      y: between(70, y - 82, ahead),
      turn: ahead * Math.sin((t - times.run) * 7) * 12,
    };
  }
  if (t < times.starReturns) {
    const aside = smooth(share(t, landed, landed + 0.3));
    const gone = share(t, times.starLeaves, times.starLeaves + 0.5);
    const turned = Math.sin((landed - times.run) * 7) * 12;
    return {
      x: last.x + 40 + aside * 120,
      y: last.y - 82 - aside * 90,
      sky: -1.2 * gone ** 1.7,
      turn: between(turned, 0, aside),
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
    return { x: x!, y: y!, sky, turn: smooth(part) * -20 };
  }
  if (t < times.written) {
    const part = share(t, times.writes, times.written);
    return { ...penAt(part), turn: -20 };
  }
  if (t < times.together) {
    const part = smooth(share(t, times.written, times.written + 0.35));
    const [x, y] = pen.at(-1)!;
    return {
      x: between(x, dot.x, part),
      y: between(y, dot.y, part) - hop(part) * 50,
      turn: between(-20, 0, part),
    };
  }
  return dot;
}

/** How many times the star has turned around its own middle: a glance back at the kid and a
    pirouette on the clouds, and spinning all the way as it flies and writes. */
function starSpin(t: number): number {
  const pirouette = smooth(share(t, 1.05, 1.75));
  const glance = 0.1 * Math.sin(share(t, times.run, last.at - lead) * Math.PI);
  const flight = share(t, times.starReturns, times.written + 0.35);
  // Fast at first, and still facing us when it takes its place.
  return pirouette + glance + 6 * (1 - (1 - flight) ** 1.6);
}

/** How big the star is: small as it writes, so the letters show. */
export function starScale(t: number): number {
  const small =
    share(t, times.writes - 0.25, times.writes) - share(t, times.written, times.written + 0.3);
  return 1 - 0.4 * small;
}

/** Which moment of `kid-moves.webp` shows, while the kid is alone. */
export function kidMoment(t: number): number {
  if (t < times.run - 0.18) return moment(kidClips.idle, 0);
  if (t < times.run) return moment(kidClips.turn, share(t, times.run - 0.18, times.run));
  if (t < last.at) {
    // A step is half a stride.
    const step = landings.filter(({ at }) => at <= t).length - 1;
    return moment(kidClips.run, ((step + run(t).part) / 2) % 1);
  }
  if (t < times.kidLeaves) return moment(kidClips.bounce, share(t, last.at, times.kidLeaves));
  if (t < times.kidLeaves + 0.22)
    return moment(kidClips.launch, share(t, times.kidLeaves, times.kidLeaves + 0.22));
  if (t < times.together - 0.36) return moment(kidClips.fly, (t * 3) % 1);
  return moment(kidClips.arrive, share(t, times.together - 0.36, times.together));
}

/** Which moment of `pair-moves.webp` shows, once the two hold hands. */
export function pairMoment(t: number): number {
  if (t < times.waves) return moment(pairClips.twirl, share(t, times.together, times.waves));
  if (t < times.waves + 0.1)
    return moment(pairClips.raise, share(t, times.waves, times.waves + 0.1));
  return moment(pairClips.wave, ((t - times.waves - 0.1) * 2.2) % 1);
}

/** Which moment of `star-moves.webp` shows: how far the star has turned around. */
export function starMoment(t: number): number {
  const turns = starSpin(t);
  return Math.round((turns - Math.floor(turns)) * starTurns) % starTurns;
}

/** The moment at `part`, from 0 to 1, of a clip. */
const moment = ([first, count]: readonly [number, number], part: number) =>
  first + Math.min(count - 1, Math.floor(part * count));
