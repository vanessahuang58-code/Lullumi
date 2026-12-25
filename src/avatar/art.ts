/** The character builder's paintings and drawings, and where things sit in them. */
import patternSheet from '@/assets/avatar/garments/patterns.png';
import drawnPetSheet from '@/assets/avatar/extras/pets.png';
import paper from '@/assets/avatar/paper.png';
import bunnyBody from '@/assets/avatar/pets/bunny-body.png';
import bunnyHead from '@/assets/avatar/pets/bunny-head.png';
import catBody from '@/assets/avatar/pets/cat-body.png';
import catHead from '@/assets/avatar/pets/cat-head.png';
import foxBody from '@/assets/avatar/pets/fox-body.png';
import foxHead from '@/assets/avatar/pets/fox-head.png';
import mothBody from '@/assets/avatar/pets/moth-body.png';
import mothWingA from '@/assets/avatar/pets/moth-wing-a.png';
import mothWingB from '@/assets/avatar/pets/moth-wing-b.png';
import pupBody from '@/assets/avatar/pets/pup-body.png';
import pupHead from '@/assets/avatar/pets/pup-head.png';
import wolfBody from '@/assets/avatar/pets/wolf-body.png';
import wolfHead from '@/assets/avatar/pets/wolf-head.png';
import axolotlBodyLayers from '@/assets/avatar/pets/layers/axolotl-body.png';
import bearBodyLayers from '@/assets/avatar/pets/layers/bear-body.png';
import bunnyBodyLayers from '@/assets/avatar/pets/layers/bunny-body.png';
import bunnyHeadLayers from '@/assets/avatar/pets/layers/bunny-head.png';
import catBodyLayers from '@/assets/avatar/pets/layers/cat-body.png';
import catHeadLayers from '@/assets/avatar/pets/layers/cat-head.png';
import foxBodyLayers from '@/assets/avatar/pets/layers/fox-body.png';
import foxHeadLayers from '@/assets/avatar/pets/layers/fox-head.png';
import mouseBodyLayers from '@/assets/avatar/pets/layers/mouse-body.png';
import petBodyThingSheet from '@/assets/avatar/pets/things/body.png';
import petHeadThingSheet from '@/assets/avatar/pets/things/head.png';
import pupBodyLayers from '@/assets/avatar/pets/layers/pup-body.png';
import pupHeadLayers from '@/assets/avatar/pets/layers/pup-head.png';
import redpandaBodyLayers from '@/assets/avatar/pets/layers/redpanda-body.png';
import wolfBodyLayers from '@/assets/avatar/pets/layers/wolf-body.png';
import wolfHeadLayers from '@/assets/avatar/pets/layers/wolf-head.png';
import catMarkings from '@/assets/avatar/pets/layers/cat-markings.png';
import bunnyMarkings from '@/assets/avatar/pets/layers/bunny-markings.png';
import foxMarkings from '@/assets/avatar/pets/layers/fox-markings.png';
import pupMarkings from '@/assets/avatar/pets/layers/pup-markings.png';
import wolfMarkings from '@/assets/avatar/pets/layers/wolf-markings.png';
import bearMarkings from '@/assets/avatar/pets/layers/bear-markings.png';
import mouseMarkings from '@/assets/avatar/pets/layers/mouse-markings.png';
import axolotlMarkings from '@/assets/avatar/pets/layers/axolotl-markings.png';
import redpandaMarkings from '@/assets/avatar/pets/layers/redpanda-markings.png';
import petTabSheet from '@/assets/avatar/pets/things/tabs.png';
import companionRibbonImage from '@/assets/avatar/ribbon-companion.png';
import frameCorner from '@/assets/avatar/frame-corner.png';
import glow from '@/assets/avatar/glow.png';
import pedestal from '@/assets/avatar/pedestal.png';
import sky from '@/assets/avatar/sky.webp';

import { kidLayers, type Kid, type PaintedPet as PaintedPetName, type PetId } from './options';

export { drawnPetSheet, frameCorner, glow, paper, patternSheet, pedestal, sky };

/** How scripts/avatar/stage.mjs draws the frame's corner: where its line runs and how it bends, for its size. */
export const frameCornerFit = { inset: 54 / 560, radius: 66 / 560 } as const;

/** Where the stone the kid stands on lies in the scene, as [x, y, w, h]. */
export const pedestalPlace = [-25, 562, 480, 130] as const;

/**
 * Where each kid stands in the scene and how large, and the point on the kid
 * between their feet, which stays put when they grow taller.
 */
export const kidPlace: Readonly<
  Record<
    Kid,
    {
      readonly x: number;
      readonly y: number;
      readonly scale: number;
      readonly feet: number;
      readonly middle: number;
    }
  >
> = {
  girl: { x: 39, y: 78, scale: 1.08, feet: 507, middle: 207 },
  boy: { x: 90, y: 26, scale: 0.93, feet: 645, middle: 174 },
};

/** Each kid's size, from the feet up, with the body in the middle of its width. */
export const kidSize: Readonly<Record<Kid, { readonly w: number; readonly h: number }>> = {
  girl: { w: 415, h: 508 },
  boy: { w: 348, h: 647 },
};

/** Freckle dots across the cheeks and nose, as [x, y, radius]: the boy's are where the girl's are. */
const freckleSpots: readonly (readonly [number, number, number])[] = [
  [166, 151, 1.9],
  [228, 143, 1.5],
  [262, 150, 1.7],
  [180, 162, 1.5],
  [174, 155, 1.6],
  [273, 150, 1.6],
  [163, 166, 1.4],
  [236, 152, 1.6],
  [248, 147, 1.5],
  [170, 163, 1.8],
  [266, 156, 1.5],
  [186, 155, 1.4],
  [177, 170, 1.6],
  [268, 146, 1.5],
  [159, 157, 1.6],
  [253, 151, 1.4],
  [275, 143, 1.3],
  [155, 164, 1.3],
  [168, 172, 1.3],
  [259, 157, 1.3],
];
export const freckleDots = (kid: Kid) => {
  const [dx, dy] = kidLayers[kid].head;
  return freckleSpots.map(([x, y, r]) => [x + dx, y + dy, r] as const);
};

/** A painted companion: its body and its nodding head, drawn the same size. */
export interface PaintedPet {
  readonly body: number;
  readonly head: number;
  readonly w: number;
  readonly h: number;
  /** The point the head nods around. */
  readonly nod: `${number}% ${number}%`;
  /** Height on the stage. */
  readonly height: number;
}
export const paintedPets: Readonly<Record<Exclude<PaintedPetName, 'moth'>, PaintedPet>> = {
  cat: { body: catBody, head: catHead, w: 178, h: 228, nod: '62% 56%', height: 231 },
  fox: { body: foxBody, head: foxHead, w: 258, h: 275, nod: '58% 54.5%', height: 196 },
  pup: { body: pupBody, head: pupHead, w: 265, h: 282, nod: '49% 55%', height: 196 },
  bunny: { body: bunnyBody, head: bunnyHead, w: 222, h: 295, nod: '49.5% 59.3%', height: 214 },
  wolf: { body: wolfBody, head: wolfHead, w: 187, h: 269, nod: '53.5% 57.6%', height: 196 },
};
export const moth = { body: mothBody, wings: [mothWingA, mothWingB], w: 321, h: 199 } as const;
/** The drawn pets sheet: 280 × 300 frames. */
export const drawnPetFrames = { w: 280, h: 300, count: 4 } as const;
/** The pattern tile sheet: 64 × 64 tiles. */
export const patternTiles = { size: 64, count: 15 } as const;
/** Each dress-up friend's layer sheets, by part (see scripts/avatar/pets.py). */
export const petLayerSheets: Readonly<Record<PetId, { body: number; head?: number }>> = {
  cat: { body: catBodyLayers, head: catHeadLayers },
  bunny: { body: bunnyBodyLayers, head: bunnyHeadLayers },
  fox: { body: foxBodyLayers, head: foxHeadLayers },
  pup: { body: pupBodyLayers, head: pupHeadLayers },
  wolf: { body: wolfBodyLayers, head: wolfHeadLayers },
  bear: { body: bearBodyLayers },
  mouse: { body: mouseBodyLayers },
  axolotl: { body: axolotlBodyLayers },
  redpanda: { body: redpandaBodyLayers },
};
/** Each dress-up friend's marking swatches: 64 × 64 each, in the order of its markings. */
export const petMarkingSheets: Readonly<Record<PetId, number>> = {
  cat: catMarkings,
  bunny: bunnyMarkings,
  fox: foxMarkings,
  pup: pupMarkings,
  wolf: wolfMarkings,
  bear: bearMarkings,
  mouse: mouseMarkings,
  axolotl: axolotlMarkings,
  redpanda: redpandaMarkings,
};
/** The sheets of things a friend wears: 200 × 200 frames (drawn at twice that). */
export const petThingSheets = { head: petHeadThingSheet, body: petBodyThingSheet } as const;
/** Where a thing's frame meets the friend: the top of the head, or the neck, and the width it is drawn for. */
export const petThingFrame = {
  size: 200,
  head: { x: 100, y: 120, width: 120 },
  body: { x: 100, y: 60, width: 100 },
} as const;

/** The dress-up page's tab icons: 100 × 100 each, head, body, colour, style. */
export { petTabSheet };
/** "Customize Your Companion!": the dress-up page's title ribbon, cut from Vanessa's design. */
export const companionRibbon = { source: companionRibbonImage, size: { w: 951, h: 170 } } as const;
