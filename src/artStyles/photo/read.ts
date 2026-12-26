import { colorNotes, type ColorNotes } from './colors';
import type { Material } from './materials';
import { floats, int8s, see, type Step, through } from './network';
import { middleSquare, type Pixels } from './pixels';

/** What the app reads from a photo of a book page: only how it looks, never what it shows. */
export interface PhotoReading {
  /** Our art styles that look like it, by catalog number, the most alike first. */
  readonly styles: readonly number[];
  /** Our painted books that look like it, by story id, the most alike first. */
  readonly books: readonly string[];
  /** What the picture may be made with, the best guess first. */
  readonly materials: readonly Material[];
  readonly colors: ColorNotes;
}

/**
 * From this fit up, a photo and one of our looks count as alike; 1 is the same look, 0 unrelated.
 * Photos of our own pages fit their own book at 0.7 on average, and pictures from outside the
 * library that share no style with it stay under 0.5 (scripts/art-match/photo-match).
 */
const alikeFrom = 0.55;

const network = () => import('./network.json').then((m) => m.default);
const library = () => import('./library.json').then((m) => m.default);

interface Named {
  readonly name: string;
  readonly look: string;
}

/** Reads the look of a photo's middle square, on this device. */
export async function readPixels(pixels: Pixels): Promise<PhotoReading> {
  const [{ side, mean, std, steps }, { look, materials, styles, books }] = await Promise.all([
    network(),
    library(),
  ]);
  const picture = middleSquare(pixels, side);
  const area = side * side;
  const seen = await see(
    steps as readonly Step[],
    picture.map((v, i) => {
      const channel = Math.floor(i / area);
      return (v - mean[channel]!) / std[channel]!;
    }),
    side,
  );
  const mine = through(seen, floats(look.table), floats(look.offset));
  const length = Math.hypot(...mine);
  const alike = (all: readonly Named[]) =>
    all
      .map(({ name, look: theirs }) => {
        const other = int8s(theirs);
        const fit = mine.reduce((sum, v, i) => sum + v * other[i]!, 0) / length / 127;
        return { id: name, fit };
      })
      .filter(({ fit }) => fit >= alikeFrom)
      .sort((a, b) => b.fit - a.fit)
      .map(({ id }) => id);
  const likely = through(seen, floats(materials.table), floats(materials.offset));
  return {
    styles: alike(styles).map(Number),
    books: alike(books),
    materials: materials.names
      .map((name, i) => ({ name: name as Material, likely: likely[i]! }))
      .sort((a, b) => b.likely - a.likely)
      .map(({ name }) => name),
    colors: colorNotes(picture, side),
  };
}
