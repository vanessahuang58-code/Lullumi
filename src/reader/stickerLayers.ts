import type { LookValues } from '@/avatar/look';
import { clothColors, hairColors, skinTones } from '@/avatar/options';

import { partBox, type Scene } from './starring';
import { stickerParts } from './stickers';

/** The child, as the sticker drawings that make them up and the colours those are tinted. */
export interface StickerLook {
  /** The hairstyle's sheet, or null for a bald head. */
  readonly hair: number | null;
  /** Things worn under the hair at the sides of the face. */
  readonly ears: readonly number[];
  /** Things worn over the hair. */
  readonly over: readonly number[];
  readonly skin: string;
  readonly hairColor: string;
  readonly pajamas: string;
}

/** The frames of a page's child sheet, and of a hair or worn-thing sheet. */
const kidFrame = { head: 0, headLines: 1, skin: 2, pajamas: 3, lines: 4, count: 5 } as const;
const darkFrame = { headLines: 0, lines: 1, count: 2 } as const;
const hairFrame = { edge: 0, back: 1, backLines: 2, front: 3, frontLines: 4, count: 5 } as const;
const wornFrame = { edge: 0, drawing: 1, count: 2 } as const;

/** One frame of a drawing sheet, laid on a page. */
export interface Layer {
  readonly source: number;
  /** The frame's place, as [x, y, width, height]. */
  readonly box: readonly number[];
  /** Frames in the sheet, one under another, and which of them this is. */
  readonly count: number;
  readonly index: number;
  readonly tint?: string;
  /** Moves the frame from the head it was drawn on to this page's head. */
  readonly head?: readonly number[];
}

/** The drawings that put the child on a page, from the back to the front. */
export function stickerLayers(scene: Scene, look: StickerLook): readonly Layer[] {
  const { hair, ears, over } = look;
  const kid = { source: scene.kid, box: scene.box, count: kidFrame.count };
  /** A frame of the child's lines, in the ink that shows on their skin. */
  const lines = (name: 'headLines' | 'lines'): Layer =>
    isDark(look.skin)
      ? { source: scene.dark, box: scene.box, count: darkFrame.count, index: darkFrame[name] }
      : { ...kid, index: kidFrame[name] };
  /** One frame of the hair, unless the head is bald. */
  const strand = (index: number, tint?: string): readonly Layer[] =>
    hair === null
      ? []
      : [{ source: hair, box: partBox, count: hairFrame.count, head: scene.head, index, tint }];
  const thing = { box: partBox, count: wornFrame.count, head: scene.head };

  return [
    ...strand(hairFrame.edge),
    ...[...ears, ...over].map((source) => ({ ...thing, source, index: wornFrame.edge })),
    ...strand(hairFrame.back, look.hairColor),
    ...strand(hairFrame.backLines),
    { ...kid, index: kidFrame.head, tint: look.skin },
    lines('headLines'),
    ...ears.map((source) => ({ ...thing, source, index: wornFrame.drawing })),
    ...strand(hairFrame.front, look.hairColor),
    ...strand(hairFrame.frontLines),
    ...over.map((source) => ({ ...thing, source, index: wornFrame.drawing })),
    { ...kid, index: kidFrame.skin, tint: look.skin },
    { ...kid, index: kidFrame.pajamas, tint: look.pajamas },
    lines('lines'),
  ];
}

/** A head's matrix as steps a view or a canvas can take, in this order: move, turn (radians), then size and flip. */
export function headSteps(head: readonly number[]) {
  const [a, , c, d, x, y] = head as [number, number, number, number, number, number];
  const scale = Math.hypot(c, d);
  return { x, y, turn: Math.atan2(-c, d), scaleX: Math.sign(a) * scale, scaleY: scale };
}

/** Whether brown lines are hard to see on a colour, `#rrggbb` or `rgb(r, g, b)`. */
function isDark(color: string): boolean {
  const parts = color.startsWith('#')
    ? [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16))
    : color.match(/\d+/g)!.map(Number);
  const [r, g, b] = parts as [number, number, number];
  return 0.3 * r + 0.6 * g + 0.1 * b < 130;
}

/** Mixes a colour towards white, `by` of the way. */
function soften(color: string, by: number): string {
  const parts = [1, 3, 5].map((at) => {
    const value = parseInt(color.slice(at, at + 2), 16);
    return Math.round(value + (255 - value) * by);
  });
  return `rgb(${parts.join(', ')})`;
}

/** The pajamas' own yellow, for clothes left in the colours they were painted in. */
const pajamaYellow = 'rgb(253, 242, 174)';

/** The saved character, in the sticker drawings and colours of the book. */
export function savedStickerLook(look: LookValues): StickerLook {
  const cloth = clothColors[look.topColor]![1];
  return {
    ...stickerParts(look),
    // The book is drawn in soft colours: lines show on the darkest skin and hair, and clothes go pastel.
    skin: soften(skinTones[look.skin]![1], 0.1),
    hairColor: soften(hairColors[look.hairColor]![1], 0.13),
    pajamas: cloth === '' ? pajamaYellow : soften(cloth, 0.55),
  };
}
