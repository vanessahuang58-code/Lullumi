import { picturesHost } from '@/reader/picturesHost';

import { heroHairColors, type HeroHair, type HeroLookValues } from './look';

/** A piece's place: [x, y, width, height] on a page `heroPageSide` to a side. */
type Box = readonly number[];

/** The child's face, or the child from head to toe. */
export type HeroView = 'face' | 'whole';

interface HeroPage {
  /**
   * How the head all hair is drawn on moves to this page's head: [a, b, x, y]
   * takes (u, v) to (a·u + b·v + x, a·v − b·u + y).
   */
  readonly head: readonly number[];
  /** The same for glasses, where a head seen from the front needs its own place for them. */
  readonly eyes?: readonly number[];
  /** This page's own glasses, where the usual ones would reach past the ear. */
  readonly glasses?: Box;
  /** On a page whose child looks left, `head` is its place in a mirror. */
  readonly mirrored?: boolean;
  readonly skin: Box;
  /** The second outfit, in a book that has one, and the skin it leaves bare. */
  readonly outfit?: Box;
  readonly bare?: Box;
  /** What stands in front of the hair, such as a paper the child holds up. */
  readonly near?: Box;
  /** A hand raised beside the face, which nothing covers. */
  readonly hand?: Box;
  /** Hair that falls behind the child, by style: with the first outfit, then the second if it differs. */
  readonly back: Readonly<Partial<Record<HeroHair, readonly Box[]>>>;
}

/** A page that shows only an arm or a leg of the child, or nothing of the child at all. */
interface HeadlessPage {
  readonly head?: undefined;
  readonly skin?: Box;
}

/** A book's pieces, as the scripts in scripts/heroes/ write them. */
export interface HeroDrawings {
  /** Close views of the child: the page (from 1), then the square on it, [x, y, side]. */
  readonly views: Readonly<Record<HeroView, readonly number[]>>;
  /** What the outfits are called, in a book with two to choose from. */
  readonly outfits?: readonly string[];
  readonly glasses: Box;
  readonly hair: Readonly<Partial<Record<HeroHair, Box>>>;
  readonly pages: readonly (HeroPage | HeadlessPage)[];
  /** Each piece's fingerprint, by its name in assets/heroes/<story id>/. */
  readonly pieces: Readonly<Record<string, string>>;
}

/** The side of the pages the boxes are measured on. */
export const heroPageSide = 1200;

/** One picture to lay over a page, in shares of its side, turned about its own middle. */
export interface HeroLayer {
  readonly source: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** In degrees, clockwise. */
  readonly turn: number;
  /** Seen as in a mirror, left to right, before it is turned. */
  readonly mirrored: boolean;
}

/**
 * Where a piece is stored. The publisher (cloudflare/publish.js) takes pictures
 * under a page's name only, and the fingerprint tells the pieces apart.
 * scripts/hero-pieces.mjs stores them under the same names.
 */
const pieceUrl = (id: string, print: string) =>
  `${picturesHost}/books/${id}-hero/page-00.${print}.webp`;

/** A book that stars the visitor's child, whose every page can be drawn with any look. */
export class HeroArt {
  constructor(
    private readonly id: string,
    private readonly drawings: HeroDrawings,
  ) {}

  /** What the outfits are called, in a book with two to choose from. */
  get outfits(): readonly string[] {
    return this.drawings.outfits ?? [];
  }

  /** A page (counted from 0) with the child in it, from back to front. */
  layers(page: number, look: HeroLookValues): readonly HeroLayer[] {
    const { pages, hair, glasses } = this.drawings;
    const place = pages[page]!;
    const nn = String(page + 1).padStart(2, '0');
    const whole = this.piece(`page-${nn}`, [0, 0, heroPageSide, heroPageSide]);
    if (!place.head) {
      return place.skin ? [whole, this.piece(`skin-${nn}-${look.skin}`, place.skin)] : [whole];
    }
    const color = heroHairColors[look.hairColor]!;
    const second = look.outfit === 1 && place.outfit !== undefined;

    const back = place.back[look.hair];
    const backAt = second && back?.[1] ? 1 : 0;
    const front = hair[look.hair];
    return [
      whole,
      this.piece(`skin-${nn}-${look.skin}`, place.skin),
      ...(second ? [this.piece(`outfit-${nn}`, place.outfit)] : []),
      ...(second && place.bare ? [this.piece(`bare-${nn}-${look.skin}`, place.bare)] : []),
      ...(back ? [this.piece(`back-${nn}-${backAt}-${look.hair}-${color}`, back[backAt]!)] : []),
      ...(look.glasses
        ? [
            this.worn(place.glasses ? `glasses-${nn}` : 'glasses', place.glasses ?? glasses, {
              ...place,
              head: place.eyes ?? place.head,
            }),
          ]
        : []),
      ...(front ? [this.worn(`hair-${look.hair}-${color}`, front, place)] : []),
      ...(place.near ? [this.piece(`near-${nn}`, place.near)] : []),
      ...(place.hand ? [this.piece(`hand-${nn}-${look.skin}`, place.hand)] : []),
    ];
  }

  /** The page (from 0) to watch the look change on: the cover, or in a book whose cover has no child, a page with a big one. */
  get showPage(): number {
    return this.drawings.pages[0]!.head ? 0 : this.view('whole').page;
  }

  /** A close view: the page it is on (from 0), and its square as shares of the page's side. */
  view(view: HeroView) {
    const [page, x, y, side] = this.drawings.views[view] as [number, number, number, number];
    return {
      page: page - 1,
      x: x / heroPageSide,
      y: y / heroPageSide,
      side: side / heroPageSide,
    };
  }

  /** A piece worn on the head, moved along with it. */
  private worn(name: string, box: Box, { head, mirrored = false }: HeroPage): HeroLayer {
    const layer = this.piece(name, box, head);
    if (!mirrored) return layer;
    return { ...layer, x: 1 - layer.x - layer.width, turn: -layer.turn, mirrored };
  }

  /** One piece in its box, moved as `head` says. */
  private piece(name: string, box: Box, head: readonly number[] = [1, 0, 0, 0]): HeroLayer {
    const print = this.drawings.pieces[name];
    if (print === undefined) throw new Error(`${this.id} has no drawing ${name}`);
    const [a, b, moveX, moveY] = head as [number, number, number, number];
    const [x, y, w, h] = box as [number, number, number, number];
    const middle = [x + w / 2, y + h / 2] as const;
    const scale = Math.hypot(a, b);
    return {
      source: pieceUrl(this.id, print),
      x: (a * middle[0] + b * middle[1] + moveX - (w * scale) / 2) / heroPageSide,
      y: (a * middle[1] - b * middle[0] + moveY - (h * scale) / 2) / heroPageSide,
      width: (w * scale) / heroPageSide,
      height: (h * scale) / heroPageSide,
      turn: (Math.atan2(-b, a) * 180) / Math.PI,
      mirrored: false,
    };
  }
}
