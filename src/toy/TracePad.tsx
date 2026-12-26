import type { Place } from './cutToy';

export interface TracePadProps {
  readonly photo: string;
  readonly width: number;
  readonly height: number;
  /** What the child has colored, one list of places for each stroke. */
  readonly strokes: readonly (readonly Place[])[];
  /** Laid over everything that isn't the toy, once it is found. */
  readonly veil: string | null;
  readonly onStroke: (stroke: readonly Place[]) => void;
}

/** The photo to color over. Only the browser can cut toys out so far, so elsewhere there is none. */
export function TracePad(_: TracePadProps): React.ReactNode {
  return null;
}
