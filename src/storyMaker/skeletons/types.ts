import type { SolutionStyle } from '../recipes/types';
import type { Line } from '../template';
import type { StoryKind } from '../types';

/** Kinds of trouble a plot, a story shape or a twist is about. */
export const troubleKinds = [
  'build',
  'object',
  'creature',
  'fear',
  'journey',
  'search',
  'night',
  'event',
  'wish',
  'rival',
  'message',
  'weather',
] as const;
export type Trouble = (typeof troubleKinds)[number];

/** How far from everyday life a twist goes. */
export type Wildness = 'everyday' | 'magical' | 'cosmic';

/** The order a story's events happen in, start to finish. */
export interface Shape {
  readonly id: string;
  readonly name: string;
  /** One line on how it goes. */
  readonly idea: string;
  readonly kinds: readonly StoryKind[];
  /** The kinds of trouble it is about, its main one first. */
  readonly troubles: readonly Trouble[];
  /** The whole plan, beat by beat, for writers and the browsing page. */
  readonly outline: readonly string[];
  /**
   * Its pages read well inside any plot about the same trouble, so the Story
   * mixer may use it. Shapes that bring a whole situation of their own (a
   * sleepover, a festival) wait until they get their own plot openings.
   */
  readonly anyPlot?: boolean;
  /** Its pages are only about its main trouble (the first), so it suits only plots with that one. */
  readonly mainOnly?: boolean;
  /** Pages 5 and 6 (what happens next) and the start of page 9 (how it closes). */
  readonly pages: readonly [Line, Line, Line];
}

/** The turn in the middle that changes what everyone thought. */
export interface Twist {
  readonly id: string;
  readonly name: string;
  readonly wildness: Wildness;
  /** The kinds of trouble it suits: 'any' suits every shape and plot. */
  readonly fits: readonly (Trouble | 'any')[];
  /** The ways of solving it that follow from it most naturally. */
  readonly styles: readonly SolutionStyle[];
  /** Gentle enough for a bedtime story. */
  readonly calm: boolean;
  /** The twist and what it changes, for writers. */
  readonly outline: readonly [string, string];
  /**
   * Its page reads well inside any plot it suits, so the Story mixer may use it. Left off on
   * purpose for twists that bring a situation of their own (a lost baby, an invisible helper).
   */
  readonly anyPlot?: boolean;
  /** A plot needs at least one of these kinds of trouble for this twist's page to make sense (a weather twist needs weather). */
  readonly needs?: readonly Trouble[];
  /** How the twist's own muddle settles down, told on page 9 when it leaves one behind. */
  readonly settles?: Line;
  /** Page 7: the twist, then what it changes. */
  readonly lines: readonly [Line, Line];
}

/** The new friend's small flaw, which causes a slip and later helps. */
export interface Quirk {
  readonly id: string;
  readonly who: string;
  /** Fits a bedtime story: gentle, and not about sleep, which would muddle a story about falling asleep. */
  readonly calm: boolean;
  readonly outline: readonly [string, string];
  /** The slip (page 4) and the payoff (page 9). Lines name the friend as `{friend}`. */
  readonly lines: readonly [Line, Line];
}

/** One story skeleton: a shape and a twist that suit each other. */
export interface Skeleton {
  /** `shape--twist`: stable, so a child's notebook keeps its meaning. */
  readonly id: string;
  readonly shape: Shape;
  readonly twist: Twist;
}
