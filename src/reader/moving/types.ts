/** Painted pages are squares this many pixels wide; every position here counts in these pixels. */
export const pageSize = 1200;

/** A cut-out: its place on the page (left, top, width, height), then its left and top on the sheet. */
export type Cut = readonly [
  left: number,
  top: number,
  width: number,
  height: number,
  sheetLeft: number,
  sheetTop: number,
];

/** A soft round light: its middle, its radius and its color. */
export type Glow = readonly [x: number, y: number, radius: number, color: string];

/** A flame that licks and sways over the ground painted without it, and the light it throws. */
export interface Fire {
  readonly flame: Cut;
  readonly ground: Cut;
  readonly glow: Glow;
}

/** Water that runs in one direction, as far as `flow` (across, down) before it starts over. */
export interface Water {
  readonly cut: Cut;
  readonly flow: readonly [across: number, down: number];
}

/** Something shiny: its box, and how round its corners are, from 0 (square) to 1 (an oval). */
export type Shine = readonly [
  left: number,
  top: number,
  width: number,
  height: number,
  roundness: number,
];

/** The picture that a page's cut-outs sit on. */
export interface Sheet {
  readonly picture: number;
  readonly size: readonly [width: number, height: number];
}

/** Everything that moves by itself in one painted page. */
export interface MovingDetails {
  /** Where the cut-outs of the fire and water sit; a page with neither has none. */
  readonly sheet?: Sheet;
  readonly fire?: readonly Fire[];
  readonly glow?: readonly Glow[];
  readonly water?: readonly Water[];
  readonly shine?: readonly Shine[];
}
