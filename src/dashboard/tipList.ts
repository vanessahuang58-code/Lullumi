import type { TimeOfDay } from '@/modes/time';

import type { Scene } from './arch';
import { library, openPlaces } from './places';

/** Part of the dashboard, in its pixels. */
export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

type PlaceName = keyof typeof openPlaces;

/** What a tip points at: a floating place, or something in the middle or along the bottom. */
export type TipTarget = PlaceName | 'hero' | 'goals' | 'parents';

export interface Tip {
  readonly at: TipTarget;
  readonly say: string;
}

/** What a family is told on their first visit, in order: short, one thing each (Vanessa, 12-29). */
export const tips: readonly Tip[] = [
  { at: 'hero', say: 'This is you! Tap yourself or your pet to dress up.' },
  { at: 'library', say: 'All your books live here.' },
  { at: 'make', say: 'Make up your very own story here.' },
  { at: 'lumiverse', say: 'Fly from planet to planet. Each one is a story!' },
  { at: 'games', say: 'Play games and learn new words.' },
  { at: 'shop', say: 'Reading wins stars. Spend them here!' },
  { at: 'goals', say: 'Not sure what to do next? Tap here!' },
  { at: 'parents', say: 'Grown-ups, set bedtime and more here.' },
];

/** Saved once the tips were seen or closed, so they show by themselves only once. */
export const tipsSeen = 'dashboardTipsSeen';

const placeNames = Object.keys(openPlaces) as PlaceName[];

/** How wide each floating place is: the library is a little bigger. */
export const placeWidth = (scene: Scene, href: unknown) =>
  scene.place * (href === library ? 1.12 : 1);

/** Where the child with their pet, or a floating place, stands. The rest is measured on the page. */
export function boxIn(scene: Scene, at: PlaceName | 'hero', time: TimeOfDay): Box {
  if (at === 'hero') {
    const { feet, child } = scene;
    return { x: feet.x - child * 0.5, y: feet.y - child, width: child * 1.1, height: child * 1.03 };
  }
  const spot = scene.spots[placeNames.indexOf(at)]!;
  const width = placeWidth(scene, openPlaces[at].href);
  // A galaxy's name hangs under it, close to the next one's; a cloud holds its own.
  const top = width * (time === 'night' ? 0.33 : 0.41);
  return { x: spot.x - width / 2, y: spot.y - top, width, height: width * 0.83 };
}

/** The arrow's picture, and where in it the point is. */
export const arrow = { width: 64, height: 66, point: { x: 14, y: 58 } } as const;
/** The space between the arrow's point and what it points at. */
const gap = 10;

/** Where a tip's words and its arrow go, for something at `box` on a screen this big. */
export function layTip(box: Box, screen: { readonly width: number; readonly height: number }) {
  const middle = box.x + box.width / 2;
  const below = box.y + box.height;
  /** The words go where there is more room. */
  const above = box.y > screen.height - below;
  const width = Math.min(320, screen.width - 32);
  // Leaning towards the middle of the screen, so the arrow bends on its way there.
  const wanted = middle + (screen.width / 2 - middle) * 0.5 - width / 2;
  // Close enough for the arrow to start at them, clear of their corners and close button.
  const near = Math.min(Math.max(wanted, middle + 20 - width), middle + 8);
  const left = Math.min(Math.max(near, 16), screen.width - 16 - width);
  /** Whether the arrow comes from the right of what it points at. */
  const fromRight = left + width / 2 >= middle;
  const { point } = arrow;
  return {
    above,
    fromRight,
    arrow: {
      left: middle - (fromRight ? point.x : arrow.width - point.x),
      top: above ? box.y - gap - point.y : below + gap - (arrow.height - point.y),
    },
    words: {
      width,
      left,
      // From the edge nearest the arrow, because how tall the words are isn't known.
      ...(above
        ? { bottom: screen.height - box.y + gap + point.y, top: undefined }
        : { top: below + gap + point.y, bottom: undefined }),
    },
  };
}
