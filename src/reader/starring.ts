import sock01 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-01.webp';
import sock02 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-02.webp';
import sock03 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-03.webp';
import sock04 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-04.webp';
import sock05 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-05.webp';
import sock06 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-06.webp';
import sock07 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-07.webp';
import sock08 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/back-08.webp';
import front04 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/front-04.webp';
import front05 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/front-05.webp';
import front06 from '@/assets/books/starring/sock-monster-who-wanted-a-pair/front-06.webp';
import type { smiles } from '@/avatar/options';

/** Where the child's own character stands in a picture, in fractions of its side. */
export interface Spot {
  /** The middle of the character, from the left. */
  readonly x: number;
  /** The soles of the shoes, from the top. */
  readonly foot: number;
  /** How tall the character is. */
  readonly tall: number;
  /** Turned to look left; the kids are drawn looking right. */
  readonly turned?: true;
  /** How the story makes the child feel here, a name from `smiles`; else their own smile. */
  readonly smile?: (typeof smiles)[number];
  /** What stands in front of the character: a picture that is clear everywhere else. */
  readonly front?: number;
}

/**
 * Books painted without the hero, by story id: each page's picture, and where
 * the child's saved character is drawn into it, so the child stars in the story.
 */
const starring: Readonly<Record<string, readonly (readonly [number, Spot])[]>> = {
  'sock-monster-who-wanted-a-pair': [
    [sock01, { x: 0.49, foot: 0.575, tall: 0.5, smile: 'Surprised' }],
    [sock02, { x: 0.29, foot: 0.655, tall: 0.55 }],
    [sock03, { x: 0.28, foot: 0.84, tall: 0.56, smile: 'Surprised' }],
    [sock04, { x: 0.27, foot: 0.665, tall: 0.55, smile: 'Sweet', front: front04 }],
    [sock05, { x: 0.41, foot: 0.61, tall: 0.5, smile: 'Happy', front: front05 }],
    [sock06, { x: 0.63, foot: 0.58, tall: 0.48, turned: true, smile: 'Big grin', front: front06 }],
    [sock07, { x: 0.69, foot: 0.655, tall: 0.52, turned: true, smile: 'Happy' }],
    [sock08, { x: 0.36, foot: 0.69, tall: 0.55, smile: 'Big grin' }],
  ],
};

/** Where the child's character goes, keyed by picture. */
export const spots: ReadonlyMap<number, Spot> = new Map(Object.values(starring).flat());

/** A book's pages with a place for the child's character, if it has them. */
export function starringPages(id: string): readonly number[] | undefined {
  return starring[id]?.map(([picture]) => picture);
}
