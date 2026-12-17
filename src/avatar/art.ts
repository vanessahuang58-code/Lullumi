/** The character builder's paintings and drawings, and where things sit in them. */
import boyGarmentBottom from '@/assets/avatar/garments/boy-bottom.png';
import boyGarmentShoes from '@/assets/avatar/garments/boy-shoes.png';
import boyGarmentTop from '@/assets/avatar/garments/boy-top.png';
import boy2GarmentBottom from '@/assets/avatar/garments/boy2-bottom.png';
import boy2GarmentShoes from '@/assets/avatar/garments/boy2-shoes.png';
import boy2GarmentTop from '@/assets/avatar/garments/boy2-top.png';
import girlGarmentBottom from '@/assets/avatar/garments/girl-bottom.png';
import girlGarmentShoes from '@/assets/avatar/garments/girl-shoes.png';
import girlGarmentTop from '@/assets/avatar/garments/girl-top.png';
import patternSheet from '@/assets/avatar/garments/patterns.png';
import accessorySheet from '@/assets/avatar/acc.webp';
import boy from '@/assets/avatar/boy.webp';
import boy2 from '@/assets/avatar/boy2.webp';
import drawnAccessorySheet from '@/assets/avatar/extras/accessories.png';
import hairFaceSheet from '@/assets/avatar/extras/hair-face.png';
import hairLineSheet from '@/assets/avatar/extras/hair-line.png';
import hairShapeSheet from '@/assets/avatar/extras/hair-shape.png';
import drawnPetSheet from '@/assets/avatar/extras/pets.png';
import girl from '@/assets/avatar/girl.webp';
import lidSheet from '@/assets/avatar/lids.webp';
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
import ribbon from '@/assets/avatar/ribbon.webp';
import stage from '@/assets/avatar/stage.webp';
import thumbSheet from '@/assets/avatar/thumbs.webp';

import type { Garment, Kid, PaintedPet as PaintedPetName } from './options';

export const kidSheets: Readonly<Record<Kid, number>> = { girl, boy, boy2 };

export const garmentSheets: Readonly<Record<Kid, Readonly<Record<Garment, number>>>> = {
  girl: { top: girlGarmentTop, bottom: girlGarmentBottom, shoes: girlGarmentShoes },
  boy: { top: boyGarmentTop, bottom: boyGarmentBottom, shoes: boyGarmentShoes },
  boy2: { top: boy2GarmentTop, bottom: boy2GarmentBottom, shoes: boy2GarmentShoes },
};

export {
  accessorySheet,
  drawnAccessorySheet,
  drawnPetSheet,
  hairFaceSheet,
  hairLineSheet,
  hairShapeSheet,
  lidSheet,
  paper,
  patternSheet,
  ribbon,
  stage,
  thumbSheet,
};

/** The stage painting: a 420 × 660 cut of the night sky, its pedestal at the bottom. */
export const stageSize = { w: 420, h: 660 } as const;
/** The ribbon title painting's size. */
export const ribbonSize = { w: 572, h: 150 } as const;

/** Where each kid stands on the stage, and how large. */
export const kidPlace: Readonly<Record<Kid, { x: number; y: number; scale: number }>> = {
  girl: { x: 31, y: 58, scale: 1.0147 },
  boy: { x: 52, y: 37, scale: 0.822 },
  boy2: { x: 44, y: 25, scale: 0.817 },
};

/** The painted accessories sheet: 260 × 210 frames, each item's size inside its frame. */
export const paintedAccessoryFrames = {
  w: 260,
  h: 210,
  boxes: [
    [224, 210],
    [260, 197],
    [253, 210],
    [223, 210],
    [260, 106],
    [260, 151],
    [253, 210],
    [253, 210],
    [253, 210],
  ],
} as const;
/** The drawn accessories sheet: 260 × 210 frames, 12 of them. */
export const drawnAccessoryFrames = { w: 260, h: 210, count: 12 } as const;

/** The closed-eye paintings for blinking: one column per kid, one row per skin tone. */
export const lids: Readonly<
  Record<Kid, { box: readonly [number, number, number, number]; column: number }>
> = {
  girl: { box: [150, 84, 145, 83], column: 0 },
  boy: { box: [122, 149, 140, 72], column: 145 },
  boy2: { box: [133, 140, 132, 58], column: 285 },
};
export const lidSheetSize = { w: 417, h: 1328 } as const;

/** Each kid's eyes, left then right: accessories are placed from them. */
export const eyes: Readonly<
  Record<Kid, readonly [readonly [number, number], readonly [number, number]]>
> = {
  girl: [
    [188, 133],
    [262, 118],
  ],
  boy: [
    [157, 191],
    [234, 182],
  ],
  boy2: [
    [165, 177],
    [240, 167],
  ],
};

/** Where a purse hangs on each kid: centre x, centre y, width. */
export const pursePlace: Readonly<Record<Kid, readonly [number, number, number]>> = {
  girl: [292, 330, 92],
  boy: [300, 445, 104],
  boy2: [312, 440, 104],
};

/** The middle of each kid's collar, where necklaces and bow ties sit. */
export const collar: Readonly<Record<Kid, readonly [number, number]>> = {
  girl: [214, 212],
  boy: [190, 268],
  boy2: [198, 256],
};

/** Each kid's visible ear lobe, where an earring hangs. */
export const earLobe: Readonly<Record<Kid, readonly [number, number]>> = {
  girl: [126, 178],
  boy: [103, 236],
  boy2: [112, 222],
};

/** A painted companion: its body and its nodding head, drawn the same size. */
export interface PaintedPet {
  readonly body: number;
  readonly head?: number;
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
/** The hairstyle sketch sheets: 128 × 104 frames. */
export const hairSketchFrames = { w: 128, h: 104, count: 9 } as const;
