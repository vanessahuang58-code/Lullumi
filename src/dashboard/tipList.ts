import type { TimeOfDay } from '@/modes/time';

import type { Scene } from './arch';
import { openPlaces, placeWidth } from './places';

/** Part of the dashboard, in its pixels. */
export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

type PlaceName = keyof typeof openPlaces;

/**
 * What a tip is about: a floating place, or something in the middle or along the bottom. The
 * companions aren't on the dashboard, so their tip shows them itself, in the middle.
 */
export type TipTarget = PlaceName | 'hero' | 'companions' | MeasuredTarget;
/** What stands where the page puts it, so it is measured there. */
export const measuredTargets = ['goals', 'parents'] as const;
export type MeasuredTarget = (typeof measuredTargets)[number];
export const isMeasured = (at: TipTarget): at is MeasuredTarget =>
  (measuredTargets as readonly TipTarget[]).includes(at);

export interface Tip {
  readonly at: TipTarget;
  readonly say: string;
}

/** What a family is told on their first visit, in order: short, one thing each (Vanessa, 12-29). */
export const tips: readonly Tip[] = [
  { at: 'hero', say: 'This is you! Tap yourself or your pet to dress up.' },
  { at: 'library', say: 'All your books live here.' },
  { at: 'make', say: 'Make up your very own story here.' },
  { at: 'companions', say: 'Meet your companions! They go on adventures with you.' },
  { at: 'lumiverse', say: 'Each planet is a companion story. Start with Lumi’s!' },
  { at: 'games', say: 'Play games and learn new words.' },
  { at: 'shop', say: 'Reading wins stars. Spend them here!' },
  { at: 'goals', say: 'Not sure what to do next? Tap here!' },
  { at: 'parents', say: 'Grown-ups, set bedtime and more here.' },
];

const placeNames = Object.keys(openPlaces) as PlaceName[];

/** Where the child with their pet, or a floating place, stands. The rest is measured on the page. */
export function boxIn(scene: Scene, at: PlaceName | 'hero', time: TimeOfDay): Box {
  if (at === 'hero') {
    const { feet, child } = scene;
    return { x: feet.x - child * 0.5, y: feet.y - child, width: child * 1.1, height: child * 1.03 };
  }
  const spot = scene.spots[placeNames.indexOf(at)]!;
  const width = placeWidth(scene, openPlaces[at]);
  // A galaxy's name hangs under it, close to the next one's; a cloud holds its own.
  const top = width * (time === 'night' ? 0.33 : 0.41);
  return { x: spot.x - width / 2, y: spot.y - top, width, height: width * 0.83 };
}

/** A box without what reaches past the sides of the screen, so the whole ring round it shows. */
export function onScreen({ x, width, ...rest }: Box, screen: { readonly width: number }): Box {
  const left = Math.max(x, edge);
  return { ...rest, x: left, width: Math.min(x + width, screen.width - edge) - left };
}
/** The ring is 3 wide, with a little space outside it. */
const edge = 6;

/** The arrow's picture, and where in it the point is. */
export const arrow = { width: 64, height: 66, point: { x: 14, y: 58 } } as const;
/** The space between the arrow's point and what it points at. */
const gap = 10;
/** The close button sticks out this far over the words. */
const closeUp = 22;
/** How tall the words are at most, with their dots: three lines, or two when they are wide. */
const wordsHeight = { usual: 150, wide: 124 } as const;

/** Where a tip's words and its arrow go, for something at `box` on a screen this big. */
export function layTip(box: Box, screen: { readonly width: number; readonly height: number }) {
  const { point } = arrow;
  const middle = box.x + box.width / 2;
  const below = box.y + box.height;
  /** The words go where there is more room. */
  const above = box.y > screen.height - below;
  /** From the edge of the box to the far edge of the screen, without the arrow. */
  const room = (above ? box.y : screen.height - below) - gap - point.y - closeUp;
  // A low, wide screen has no room for three lines over the child, so they get wider there.
  const wide = room < wordsHeight.usual && screen.width >= 600;
  const width = wide ? 420 : Math.min(320, screen.width - 32);
  // What still doesn't fit moves the words and the arrow a little onto the box.
  const onto = Math.max(wordsHeight[wide ? 'wide' : 'usual'] - room, 0);
  // Leaning towards the middle of the screen, so the arrow bends on its way there.
  const wanted = middle + (screen.width / 2 - middle) * 0.5 - width / 2;
  // The arrow's tail is 40 to the side of `middle`: at least 32 in from their left, and 60 from
  // their right, where the close button is.
  const near = Math.min(Math.max(wanted, middle + 20 - width), middle + 8);
  const left = Math.min(Math.max(near, 16), screen.width - 16 - width);
  /** Whether the arrow comes from the right of what it points at. */
  const fromRight = left + width / 2 >= middle;
  return {
    above,
    fromRight,
    arrow: {
      left: middle - (fromRight ? point.x : arrow.width - point.x),
      top: above ? box.y - gap - point.y + onto : below + gap - (arrow.height - point.y) - onto,
    },
    words: {
      width,
      left,
      // From the edge nearest the arrow, because how tall the words are isn't known.
      ...(above
        ? { bottom: screen.height - box.y + gap + point.y - onto, top: undefined }
        : { top: below + gap + point.y - onto, bottom: undefined }),
    },
  };
}
