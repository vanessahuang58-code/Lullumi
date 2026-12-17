import type { Habitat } from '../ingredients';
import type { Line } from '../template';
import type { StoryKind } from '../types';

/** How a story feels: picked per story so two stories of the same kind still feel different. */
export const tones = [
  'happy',
  'exciting',
  'cozy',
  'nonchalant',
  'dreamy',
  'curious',
  'bittersweet',
] as const;
export type Tone = (typeof tones)[number];

/** Tones calm enough for a bedtime story. */
export const calmTones: readonly Tone[] = ['cozy', 'dreamy', 'bittersweet'];

/** Slots a plot can lean on, which an idea can fill. */
export type LeanSlot = 'friend' | 'food' | 'thing' | 'toy' | 'ride' | 'instrument' | 'helper';

/** How the problem gets solved: never by fighting or running away. */
export const solutionStyles = ['kindness', 'clever', 'patience', 'together'] as const;
export type SolutionStyle = (typeof solutionStyles)[number];

/**
 * One plot: what goes wrong and how it grows. The rest of the story (opening,
 * middle, climax, solution, ending) comes from the recipe of its kind.
 */
export interface Premise {
  readonly id: string;
  /** Book titles, with slots: "The Runaway {food.kind}". */
  readonly titles: readonly string[];
  /** One line for parents on what happens. */
  readonly blurb: string;
  /** The trouble ("the runaway {food}"), what must happen ("catch the runaway {food}"), and how things end up. */
  readonly problem: string;
  readonly goal: string;
  readonly fixed: string;
  /** Page 2: what starts it. */
  readonly trigger: Line;
  /** Pages 3 and 4: how it grows. */
  readonly grow: readonly [Line, Line];
  /** The clever fix: one small detail that solves everything. */
  readonly clever: Line;
  /** For a mystery: the surprising discovery at the big moment. */
  readonly reveal?: Line;
  /** Words in a child's idea that point to this plot. */
  readonly words: readonly string[];
  /** Places this plot needs, when it can't happen anywhere. */
  readonly habitats?: readonly Habitat[];
  /** Slots the plot leans on, so an idea that names one picks it more often. */
  readonly leansOn?: readonly LeanSlot[];
}

/** A question the story asks the child, with two answers that both lead on. */
export interface ChoiceTemplate {
  readonly ask: string;
  readonly options: readonly [ChoiceAnswer, ChoiceAnswer];
}

export interface ChoiceAnswer {
  readonly icon: string;
  readonly label: string;
  /** Opens the next page. */
  readonly line: string;
}

/** A page part that suits some tones only. */
export interface Toned {
  readonly line: Line;
  readonly tones?: readonly Tone[];
}

/** Everything a story kind adds around a plot. */
export interface Recipe {
  readonly kind: StoryKind;
  /** The tones its stories may take. */
  readonly tones: readonly Tone[];
  readonly premises: readonly Premise[];
  /** Page 5: on the way, a new friend joins, or a surprise. */
  readonly middles: readonly Line[];
  /** Page 6: a first try that doesn't quite work. */
  readonly tries: readonly Line[];
  /** Page 7: the big moment of this kind. */
  readonly climaxes: readonly Line[];
  /** Page 9: what happens right after. */
  readonly aftermaths: readonly Line[];
  /** Page 10: the ending, which sets the feeling the story leaves. */
  readonly endings: readonly Toned[];
  /** The solution styles this kind leans on, most likely first. */
  readonly styles: readonly SolutionStyle[];
}
