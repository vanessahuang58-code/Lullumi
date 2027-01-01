import type { ArtStyle } from '../catalog';
import type { Look } from './newLook';

export interface PhotoMatchProps {
  /** The styles that may be used for the story. */
  readonly styles: readonly ArtStyle[];
  readonly onPick: (look: Look) => void;
}

/** "Match a book you love". Only the browser can read photos so far, so the iPhone app has none. */
export function PhotoMatch(_: PhotoMatchProps): React.ReactNode {
  return null;
}
