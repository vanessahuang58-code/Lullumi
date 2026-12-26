import data from './catalog.json';
import type { ScoredStyle } from './score.ts';

/** An art style a family can pick for a story they make. */
export interface ArtStyle extends ScoredStyle {
  /** Its number in the catalog (scripts/art-match). */
  readonly number: number;
  readonly name: string;
  /** One line on how it looks, for families. */
  readonly look: string;
  /** Its key colours, as #rrggbb. */
  readonly palette: readonly string[];
}

/**
 * Every style that may be used, in catalog order. Made by
 * `node scripts/art-match/app-styles.mjs`; never edit catalog.json by hand.
 */
export const artStyles: readonly ArtStyle[] = data.map((s) => ({
  ...s,
  mediums: new Set(s.mediums),
  profile: { ...s.profile, ages: [s.profile.ages[0] ?? 2, s.profile.ages[1] ?? 8] },
}));

const byNumber = new Map(artStyles.map((s) => [s.number, s]));

/** A style by its catalog number, if it may be used. */
export const artStyle = (number: number): ArtStyle | undefined => byNumber.get(number);
