/** How puffy words look: their color, the edge round them and the light behind, as six-digit hex colors. */
export interface PuffLook {
  readonly color: string;
  readonly edge: string;
  readonly glow: string;
  /** How tall the letters are, in pixels. */
  readonly size: number;
  /** A drawing to puff up in place of the picture above the words. */
  readonly icon?: number;
}
