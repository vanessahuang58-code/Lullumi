/** Painted pages are squares this many pixels wide; every position on a page counts in these pixels. */
export const pageSize = 1200;

/** A box on a page or a sheet, in its pixels. */
export type Box = readonly [left: number, top: number, width: number, height: number];

/** The picture that holds a page's cut-outs, and its size. */
export interface Sheet {
  readonly picture: number;
  readonly size: readonly [width: number, height: number];
}

/** A cut-out: its place on the page, and the part of the sheet shown there. */
export interface CutOut {
  readonly box: Box;
  readonly crop: Box;
}

/**
 * A flame that licks and sways over the ground painted without it, and the light it
 * throws. `box` is its place on the page; `flame` and `ground` are parts of the sheet.
 */
export interface Fire {
  readonly box: Box;
  readonly flame: Box;
  readonly ground: Box;
  readonly light: CutOut;
}

/** Water or vapor that moves in one direction, as far as `flow` before it starts over. */
export interface Stream extends CutOut {
  readonly flow: readonly [across: number, down: number];
}

/** Something shiny: its box, and how round its corners are, from 0 (square) to 1 (an oval). */
export type Shine = readonly [...Box, roundness: number];

/** Everything on a page that is shown from its sheet. */
export interface CutOuts {
  readonly sheet: Sheet;
  readonly water?: readonly Stream[];
  readonly glow?: readonly CutOut[];
  readonly fire?: readonly Fire[];
  readonly vapor?: readonly Stream[];
}

/** Everything that moves by itself in one painted page. */
export interface MovingDetails {
  readonly cutOuts?: CutOuts;
  readonly shine?: readonly Shine[];
}

/** What moves in one book, by page number; pages where nothing moves are left out. */
export type MovingPages = ReadonlyMap<number, MovingDetails>;
