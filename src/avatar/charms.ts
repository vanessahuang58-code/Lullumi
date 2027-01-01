import { charmArt } from './charmArt';
import places from './charms.json';
import type { LookValues } from './look';
import { kidLayers, type Accessory, type Box, type Kid } from './options';

/*
 * Where the moving accessories go: in the hair, over the head and around the kid. All in the
 * kid's own units, before a longer chin lifts the head. Charm.tsx draws and moves them.
 */

/** What there is to place on one hairstyle, measured from its painting. */
export interface CharmPlaces {
  /** Two butterflies: middle, width and turn of each. */
  readonly fly: readonly (readonly [x: number, y: number, w: number, turn: number])[];
  readonly stars: readonly (readonly [
    art: string,
    x: number,
    y: number,
    w: number,
    turn: number,
  ])[];
  /** Strings of beads, by the middle of their top end. */
  readonly beads: readonly (readonly [
    art: string,
    x: number,
    y: number,
    w: number,
    h: number,
    turn: number,
  ])[];
  /** The top of the hair. */
  readonly crown: readonly [x: number, y: number];
  /** The middle and half the width of the head with its hair, for what circles it. */
  readonly round: readonly [x: number, half: number];
}

const byHair = places as unknown as Readonly<Record<Kid, Readonly<Record<string, CharmPlaces>>>>;
export const placesFor = ({ kid, hairStyle }: LookValues): CharmPlaces =>
  byHair[kid][kidLayers[kid].hair[hairStyle]!]!;

/** The top of each kid's own head, with no hair, and the middle of it. */
const head = { girl: { x: 188, top: 27 }, boy: { x: 162.5, top: 56 } } as const;

const turnOf = Math.PI * 2;
const radians = Math.PI / 180;

/** A ring around the head, seen from a little above. */
export interface Ring {
  readonly x: number;
  readonly y: number;
  readonly across: number;
  readonly down: number;
  /** In degrees. */
  readonly tilt: number;
}
const rings = {
  asteroids: { front: { girl: 41, boy: 50 }, wide: 1.28, flat: 0.2, tilt: -11 },
  dizzy: { front: { girl: 9, boy: 14 }, wide: 1.36, flat: 0.25, tilt: -5 },
} as const;
export type RingKind = keyof typeof rings;

export function ringOn(kind: RingKind, look: LookValues): Ring {
  const { front, wide, flat, tilt } = rings[kind];
  const [x, half] = placesFor(look).round;
  const across = half * wide;
  const down = across * flat;
  return { x, y: head[look.kid].top + front[look.kid] - down, across, down, tilt };
}

/** A place on the way around: 0 to 0.5 passes the face from left to right, the rest goes back behind the head. */
export function onRing({ x, y, across, down, tilt }: Ring, at: number) {
  const angle = Math.PI - turnOf * at;
  const [cos, sin] = [Math.cos(angle) * across, Math.sin(angle) * down];
  const [c, s] = [Math.cos(tilt * radians), Math.sin(tilt * radians)];
  return { x: x + cos * c - sin * s, y: y + cos * s + sin * c, near: Math.sin(angle) };
}

/** Three turns around the kid, up and down the whole body, back to where it began. */
const beeTurns = 3;
function beeAt(kid: Kid, angle: number) {
  const { x, top } = head[kid];
  const high = top - 50;
  const low = top + 470;
  return {
    x: x - Math.cos(angle) * 172 + 5 * Math.sin((angle * 7) / 3),
    y:
      (high + low) / 2 +
      ((low - high) / 2) * Math.cos((angle - Math.PI / 2) / 3 + Math.PI) +
      26 * Math.sin(angle) +
      6 * Math.sin((angle * 8) / 3),
    near: Math.sin(angle),
  };
}

export interface BeeWay {
  /** How long the whole way is. */
  readonly length: number;
  /** A place on the way, from 0 to 1 at an even speed, and where it heads there. */
  readonly at: (share: number) => {
    readonly x: number;
    readonly y: number;
    readonly near: number;
    readonly dx: number;
    readonly dy: number;
  };
  /** The parts of the way in front of the kid. */
  readonly front: readonly (readonly [from: number, to: number])[];
}

const beeSteps = 1440;
function beeWay(kid: Kid): BeeWay {
  const angles = Array.from({ length: beeSteps + 1 }, (_, i) => (i / beeSteps) * turnOf * beeTurns);
  const points = angles.map((angle) => beeAt(kid, angle));
  const gone = [0];
  for (let i = 1; i <= beeSteps; i++) {
    const [a, b] = [points[i - 1]!, points[i]!];
    gone.push(gone[i - 1]! + Math.hypot(b.x - a.x, b.y - a.y));
  }
  const length = gone[beeSteps]!;
  return {
    length,
    at(share) {
      const far = (((share % 1) + 1) % 1) * length;
      const i = Math.max(
        1,
        gone.findIndex((g) => g >= far),
      );
      const part = (far - gone[i - 1]!) / (gone[i]! - gone[i - 1]!);
      const [a, b] = [points[i - 1]!, points[i]!];
      const step = Math.hypot(b.x - a.x, b.y - a.y);
      return {
        x: a.x + (b.x - a.x) * part,
        y: a.y + (b.y - a.y) * part,
        near: a.near + (b.near - a.near) * part,
        dx: (b.x - a.x) / step,
        dy: (b.y - a.y) / step,
      };
    },
    front: Array.from({ length: beeTurns }, (_, turn) => {
      const from = (turn * beeSteps) / beeTurns;
      return [gone[from]! / length, gone[from + beeSteps / beeTurns / 2]! / length] as const;
    }),
  };
}
export const beeWays: Readonly<Record<Kid, BeeWay>> = { girl: beeWay('girl'), boy: beeWay('boy') };
export const beeWidth = 78;

/** The cloud over the hair: its middle and width, and how far its pieces fall. */
export function cloudOn(look: LookValues) {
  const [x, top] = placesFor(look).crown;
  const girl = look.kid === 'girl';
  const w = girl ? 122 : 132;
  const h = w * 0.56;
  const y = top - 9 - h / 2;
  return { x, y, w, from: y + h * 0.25, to: head[look.kid].top + (girl ? 40 : 43) };
}

/** The rainbow standing in the hair: its middle and size. */
export function rainbowOn(look: LookValues) {
  const [x, top] = placesFor(look).crown;
  const w = look.kid === 'girl' ? 168 : 178;
  const h = w * charmArt.rainbow![1];
  return { x, y: top + 20 - h / 2, w, h };
}

/** What a moving accessory is, from its name among the pieces: "rainCloud" of "rainCloud:Fluffy". */
export const charmKind = ({ frame }: Accessory) => frame.split(':')[0]!;

/** All the room a moving accessory needs on this kid, from the furthest it goes. */
export function charmReach(accessory: Accessory, look: LookValues): Box {
  const around = (points: readonly (readonly [x: number, y: number])[], r: number): Box => {
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    const [left, top] = [Math.min(...xs) - r, Math.min(...ys) - r];
    return [left, top, Math.max(...xs) + r - left, Math.max(...ys) + r - top];
  };
  const way = Array.from({ length: 96 }, (_, i) => i / 96);
  const kind = charmKind(accessory);
  const on = placesFor(look);
  switch (kind) {
    case 'bee': {
      const { at } = beeWays[look.kid];
      return around(
        way.map((share) => [at(share).x, at(share).y]),
        beeWidth / 2 + 4,
      );
    }
    case 'dizzy':
    case 'asteroids': {
      const ring = ringOn(kind, look);
      return around(
        way.map((share) => [onRing(ring, share).x, onRing(ring, share).y]),
        kind === 'dizzy' ? 32 : 16,
      );
    }
    case 'rainbow': {
      const { x, y, w, h } = rainbowOn(look);
      return [x - w / 2 - 16, y - h / 2 - 16, w + 32, h + 32];
    }
    case 'flapping':
      return around(
        on.fly.map(([x, y]) => [x, y]),
        38,
      );
    case 'hairStars':
      return around(
        on.stars.map(([, x, y]) => [x, y]),
        16,
      );
    case 'beads':
      return around(
        on.beads.flatMap(([, x, y, , h]) => [
          [x, y],
          [x, y + h],
        ]),
        14,
      );
    default: {
      const { x, y, w, to } = cloudOn(look);
      const top = y - w / 2;
      return [x - w / 2 - 6, top, w + 12, to - top];
    }
  }
}

/** A picture of it by itself, by its `frame`. */
export const charmAlone = (frame: string) => (charmArt[aloneNames[frame] ?? ''] ?? [])[0];
const aloneNames: Readonly<Record<string, string>> = {
  'beads:Seaside': 'alone-beads',
  'hairStars:Twinkling': 'alone-stars',
  'flapping:Blue': 'alone-fly-blue',
  'flapping:Pink': 'alone-fly-pink',
  'flapping:Purple': 'alone-fly-purple',
  'rainCloud:Fluffy': 'alone-cloud-rain',
  'snowCloud:Frosty': 'alone-cloud-snow',
  'luckyCloud:Lucky': 'alone-cloud-lucky',
  'heartCloud:Sweet': 'alone-cloud-hearts',
  'rainbow:Magic': 'alone-rainbow',
  'bee:Buzzy': 'alone-bee',
  'dizzy:Dizzy': 'alone-dizzy',
  'asteroids:Floating': 'alone-belt',
};
