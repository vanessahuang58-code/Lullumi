import { faces } from './art';
import type { LookValues } from './look';
import { accessories, kidLayers, type Kid } from './options';
import bookLayers from './poses/book-layers.json';
import { sheets as book } from './poses/book';
import fistLayers from './poses/fist-layers.json';
import { sheets as fist } from './poses/fist';
import sitLayers from './poses/sit-layers.json';
import { sheets as sit } from './poses/sit';
import winkLayers from './poses/wink-layers.json';
import { sheets as wink } from './poses/wink';

type Box = readonly [x: number, y: number, w: number, h: number];
type Point = readonly [number, number];

/** How the kid can stand on the ta-da page. */
export type PoseName = keyof typeof sheets;

interface Sheet {
  readonly sheet: number;
  /** Not painted for clothes that only come in their own colours. */
  readonly pattern?: number;
}

/** The pictures of a pose, in the order of the names in kid-layers.json. */
export type PoseSheets = Readonly<
  Record<
    Kid,
    {
      readonly face: number;
      readonly sparks: number;
      readonly legs: number;
      /** A hand at the chest, or the hands and the book in them. */
      readonly hands?: number;
      readonly tops: readonly Sheet[];
      /** The raised arm again, to go in front of long hair. */
      readonly arms?: readonly Sheet[];
      /** In poses with folded legs: what of a top runs on under the knees, and of a bottom under the shoes. */
      readonly topUnders?: readonly (Sheet | undefined)[];
      readonly bottomUnders?: readonly (Sheet | undefined)[];
      readonly bottoms: readonly Sheet[];
      readonly shoes: readonly Sheet[];
    }
  >
>;

/** Where a pose's pictures sit on the kid. */
interface PoseLayers {
  /** The head turns by `tilt` degrees around the bottom of the jaw, `at`, and moves by `by`. */
  readonly head: { readonly at: Point; readonly by: Point; readonly tilt: number };
  /** How far the neckline moves, and what is worn around the neck with it. */
  readonly neck: Point;
  /** Where the hair behind the kid stops, for styles whose tip would show again past a knee. */
  readonly hairTo?: Readonly<Record<string, number>>;
  /** On the head: the corner past which a style's front hair is left out, as it would lie loose on an arm. */
  readonly hairOff?: Readonly<Record<string, Point>>;
  /** Which eyes are shut, left then right. */
  readonly closed: readonly number[];
  /** Whether it has a mouth of its own, in place of the picked smile. */
  readonly laughs: boolean;
  readonly face: Box;
  readonly sparks: Box;
  readonly legs: Box;
  readonly hands?: Box;
  readonly tops: readonly {
    readonly name: string;
    readonly box: Box;
    readonly arm?: Box;
    readonly under?: Box;
    /** Its skirt hides the legs above this. */
    readonly legsFrom?: number;
  }[];
  readonly bottoms: readonly {
    readonly name: string;
    readonly box: Box;
    readonly under?: Box;
    readonly legsFrom?: number;
    /** Gathered or slim enough to go into boots. */
    readonly tucks?: boolean;
  }[];
  readonly shoes: readonly { readonly name: string; readonly box: Box }[];
}

const sheets = { fist, wink, sit, book } as const;
const layers = {
  fist: fistLayers,
  wink: winkLayers,
  sit: sitLayers,
  book: bookLayers,
} as unknown as Readonly<Record<PoseName, Readonly<Record<Kid, PoseLayers>>>>;

export const poseNames = Object.keys(sheets) as readonly PoseName[];

/** How much higher the head sits for each face, so every chin meets the pose's neck. */
const headUp: Readonly<Record<Kid, Readonly<Record<string, number>>>> = {
  girl: { Slim: 14, Angular: 7, 'Round cheeks': 10 },
  boy: { Slim: 18, Angular: 13, 'Round cheeks': 15 },
};

export const poseArt = (pose: PoseName, kid: Kid) => ({
  headUp: faces[kid].map(({ name }) => headUp[kid][name] ?? 0),
  /** The fist goes up beside the face, not in front of it. */
  cheekOverArm: pose === 'fist',
  /** The raised arm is where the far lock would hang over the clothes, so it goes behind them. */
  farBehind: pose === 'fist' || pose === 'sit',
  sheets: sheets[pose][kid],
  layers: layers[pose][kid],
});
export type PoseArt = ReturnType<typeof poseArt>;

/** Whether all a kid wears is painted in the poses. Shoes and wings from the Lumi shop are not. */
export const canPose = ({ kid, shoeStyle, accessories: worn }: LookValues): boolean =>
  !kidLayers[kid].shoeStyles[shoeStyle]!.sold &&
  worn.every((a) => accessories[a]?.place !== 'back');

let last: PoseName | undefined;
/** A pose at random, never the one shown the time before when there are others. */
export function nextPose(): PoseName {
  const others = poseNames.filter((p) => p !== last);
  const from = others.length > 0 ? others : poseNames;
  last = from[Math.floor(Math.random() * from.length)]!;
  return last;
}
