/** A place on the map, in pixels, or in the map picture's own measure. */
export interface Spot {
  readonly x: number;
  readonly y: number;
}

/**
 * Where the planets are, measured on the picture Vanessa picked (12-28, 1670 by
 * 941): once round the outer arm from its left, in along the inner arm, and
 * last the tail that trails off at the lower left.
 */
const picked: readonly Spot[] = [
  { x: 271, y: 337 },
  { x: 466, y: 260 },
  { x: 663, y: 220 },
  { x: 832, y: 203 },
  { x: 1004, y: 186 },
  { x: 1172, y: 203 },
  { x: 1296, y: 256 },
  { x: 1398, y: 322 },
  { x: 1452, y: 414 },
  { x: 1384, y: 528 },
  { x: 1192, y: 624 },
  { x: 985, y: 678 },
  { x: 777, y: 697 },
  { x: 588, y: 671 },
  { x: 441, y: 590 },
  { x: 449, y: 476 },
  { x: 571, y: 408 },
  { x: 708, y: 366 },
  { x: 162, y: 455 },
  { x: 127, y: 536 },
  { x: 184, y: 621 },
  { x: 297, y: 692 },
  { x: 458, y: 748 },
];
/** How many planets the map holds at a time. */
export const mapSize = picked.length;
/** The planets that sit on the winding arm; the rest are the tail, joined to the first. */
const armLength = 18;

const heart: Spot = { x: 820, y: 500 };
const highest = 186;
const lowest = 748;

export interface MapLayout {
  /** Taller than wide: the whole sky lies on its side, so the arms run up and down. */
  readonly tall: boolean;
  /** Pixels for each of the picture's own, for sizes. */
  readonly unit: number;
  readonly spots: readonly Spot[];
  readonly heart: Spot;
  /** The gold path, from the tail's end round the arm. */
  readonly path: readonly Spot[];
}

/** Lays the first `count` picked places out in a window of `width` by `height`. */
export function layOut(width: number, height: number, count: number): MapLayout {
  const tall = height > width;
  const [across, down] = tall ? [height, width] : [width, height];
  // Room at the edges for half a big planet.
  const edge = tall ? 40 : Math.min(84, down * 0.13);
  const stretchDown = (down - 2 * edge) / (lowest - highest);
  const ends = tall ? 34 : across * 0.045;
  const stretchAcross = Math.min((across - 2 * ends) / (1452 - 127), stretchDown * 1.55);
  const start = (across - (1452 + 127) * stretchAcross) / 2;
  const place = ({ x, y }: Spot): Spot => {
    const at = { x: start + x * stretchAcross, y: edge + (y - highest) * stretchDown };
    return tall ? { x: at.y, y: at.x } : at;
  };
  const spots = picked.slice(0, count).map(place);
  return {
    tall,
    unit: Math.min(stretchAcross, stretchDown) * (tall ? 1 : 1.04),
    spots,
    heart: place(heart),
    path: smooth([...spots.slice(armLength).reverse(), ...spots.slice(0, armLength)]),
  };
}

const curveSteps = 14;
/** Where planet `i` is along the path. */
export function alongPath({ spots }: MapLayout, i: number) {
  const tail = Math.max(0, spots.length - armLength);
  return (i < armLength ? tail + i : spots.length - 1 - i) * curveSteps;
}

/** A soft curve through the places, with no corners (Catmull-Rom). */
function smooth(through: readonly Spot[]): readonly Spot[] {
  const at = (i: number) => through[Math.max(0, Math.min(through.length - 1, i))]!;
  const curve: Spot[] = [];
  for (let i = 0; i < through.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let step = 0; step < curveSteps; step++) {
      const t = step / curveSteps;
      const mix = (p: number, q: number, r: number, s: number) =>
        0.5 *
        (2 * q +
          (r - p) * t +
          (2 * p - 5 * q + 4 * r - s) * t * t +
          (3 * q - p - 3 * r + s) * t * t * t);
      curve.push({ x: mix(a.x, b.x, c.x, d.x), y: mix(a.y, b.y, c.y, d.y) });
    }
  }
  return [...curve, at(through.length - 1)];
}

const apart = (a: Spot, b: Spot) => Math.hypot(a.x - b.x, a.y - b.y);

export type PlanetState = 'read' | 'next' | 'soon' | 'asleep';

/** Half of each planet's width: big once read, biggest when next, small while asleep, never touching. */
export function planetSizes(layout: MapLayout, states: readonly PlanetState[]): readonly number[] {
  const { spots, unit } = layout;
  const nearest = spots.map((spot, i) =>
    Math.min(...spots.map((other, j) => (i === j ? Infinity : apart(spot, other)))),
  );
  const small = states.map((state, i) =>
    Math.min(
      nearest[i]! * 0.44,
      unit * (state === 'read' ? 80 : i > 9 && i < 16 ? 56 : layout.tall ? 50 : 43),
    ),
  );
  return states.map((state, i) =>
    state === 'next'
      ? Math.min(
          unit * 96,
          ...spots.map((other, j) =>
            i === j ? Infinity : apart(spots[i]!, other) - small[j]! * 1.02 - 3,
          ),
        )
      : small[i]!,
  );
}

export interface Flight {
  readonly at: Spot;
  /** Degrees, before mirroring. */
  readonly tilt: number;
  /** Whether they fly to the left. */
  readonly left: boolean;
}

/** The clearest place near the next planet for the child to be flying to it from. */
export function flightTo(
  layout: MapLayout,
  sizes: readonly number[],
  next: number,
  size: number,
  window: { readonly width: number; readonly height: number },
): Flight {
  const goal = layout.spots[next]!;
  // The friend flies behind the child and needs room too.
  const behind = (friend: boolean) => size * (friend ? 1 : 0.55);
  let best = { cost: Infinity, at: goal };
  for (let turn = 0; turn < 48; turn++) {
    for (const reach of [0.62, 0.8, 1, 1.25]) {
      const angle = (turn / 48) * 2 * Math.PI;
      const far = sizes[next]! * 1.12 + size * reach;
      const at = { x: goal.x + Math.cos(angle) * far, y: goal.y + Math.sin(angle) * far };
      const crowding = layout.spots.reduce(
        (sum, spot, i) =>
          sum + Math.max(0, sizes[i]! + size * 0.56 - apart(at, spot)) * (i === next ? 0.6 : 1),
        0,
      );
      const outside =
        Math.max(0, behind(at.x < goal.x) - at.x, at.x - window.width + behind(at.x > goal.x)) +
        Math.max(0, size * 0.4 - at.y, at.y - (window.height - size * 0.4));
      // From below looks most like flying; from straight above, like falling.
      const falling = Math.max(0, goal.y - at.y) * 0.4;
      const steep = Math.max(0, Math.abs(goal.y - at.y) - Math.abs(goal.x - at.x)) * 0.3;
      const cost =
        crowding * 3 +
        outside * 6 +
        falling +
        steep +
        reach * 8 +
        // The bright heart stays in view.
        Math.max(0, layout.unit * 130 + size * 0.5 - apart(at, layout.heart)) * 0.8;
      if (cost < best.cost) best = { cost, at };
    }
  }
  const { at } = best;
  const left = goal.x < at.x;
  const climb = (Math.atan2(goal.y - at.y, Math.max(1, Math.abs(goal.x - at.x))) * 180) / Math.PI;
  return { at, left, tilt: Math.max(-20, Math.min(20, climb * 0.55 + 6)) };
}
