import { KidWindow, type Parts } from './Hero';
import type { LookValues } from './look';
import type { Option } from './OptionRow';
import { accessories, skinTones, type Kid } from './options';
import { accessoryOption } from './swatches';

/** The close-ups shown on choices and tabs, as [x, y, width] on each kid. */
export const closeUp = {
  hair: { girl: [2, -66, 346], boy: [-8, -58, 344] },
  magic: { girl: [-14, -110, 372], boy: [-22, -88, 372] },
  back: { girl: [70, 190, 240], boy: [58, 238, 236] },
  set: { girl: [60, 184, 312], boy: [-14, 236, 396] },
  top: { girl: [94, 184, 222], boy: [36, 236, 290] },
  bottom: { girl: [96, 248, 230], boy: [48, 362, 290] },
  shoes: { girl: [116, 440, 220], boy: [52, 560, 310] },
  shoeTile: { girl: [116, 396, 214], boy: [52, 486, 310] },
  freckles: { girl: [176, 98, 108], boy: [122, 150, 132] },
  eyes: { girl: [150, 88, 146], boy: [116, 140, 146] },
  face: { girl: [92, 46, 214], boy: [58, 92, 224] },
  /** On the whole character: by the face, in the hand, and head to toe. */
  head: { girl: [-14, -110, 372], boy: [-22, -96, 372] },
  /** The same without the room for a tall hat. */
  low: { girl: [4, -62, 336], boy: [-4, -46, 336] },
  /** From the face down to the ends of a boa. */
  neck: { girl: [54, 24, 296], boy: [6, 82, 354] },
  bag: { girl: [30, 190, 330], boy: [-10, 242, 390] },
  whole: { girl: [-90, -14, 590], boy: [-190, -14, 750] },
  smile: { girl: [172, 116, 112], boy: [138, 172, 122] },
} as const satisfies Record<string, Readonly<Record<Kid, readonly [number, number, number]>>>;

/** A choice shown on the child's own character. */
export function kidOption(
  label: string,
  look: LookValues,
  parts: Parts,
  view: readonly [number, number, number],
): Option {
  return {
    label,
    render: (size) => <KidWindow look={look} parts={parts} view={view} size={size} />,
  };
}

/** An accessory to pick: on its own, or on the child's character when only that shows what it is. */
export function accessoryChoice(look: LookValues, a: number): Option {
  const accessory = accessories[a]!;
  const { name, place, sheet, back, vapor } = accessory;
  const wearing = { ...look, accessories: [a] };
  // A glow shows best around the kid's own head.
  if (sheet === 'hair' || vapor) return kidOption(name, wearing, 'all', closeUp.magic[look.kid]);
  // Worn on the back, so only the kid shows what it is.
  if (sheet === 'piece' && place === 'bag' && back)
    return kidOption(name, wearing, 'all', closeUp.back[look.kid]);
  return accessoryOption(accessory, look.kid, skinTones[look.skin]![1]);
}
