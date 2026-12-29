import type { Mood } from '@/stories/catalog';
import type { StarterStory } from '@/stories/starter/types';
import type { SchoolGrade } from '@/words/grades';

import type { Habitat } from './ingredients';
import type { Spark } from './sparks';

/** The five kinds of story a family can ask for, each with its own kind of solution and ending. */
export const storyKinds = ['silly', 'mystery', 'teamwork', 'galaxy', 'bedtime'] as const;
export type StoryKind = (typeof storyKinds)[number];

interface StoryKindInfo {
  readonly label: string;
  readonly icon: string;
  /** What happens at the big moment, and how it feels at the end, for parents. */
  readonly feel: string;
}

export const storyKindInfo: Readonly<Record<StoryKind, StoryKindInfo>> = {
  silly: { label: 'Silly adventure', icon: '🤪', feel: 'A magical mix-up. Funny and cozy.' },
  mystery: { label: 'Little mystery', icon: '🔍', feel: 'A surprising discovery. Curious.' },
  teamwork: {
    label: 'Teamwork adventure',
    icon: '🤝',
    feel: 'Friends work together. Heartwarming.',
  },
  galaxy: { label: 'Big galaxy adventure', icon: '🚀', feel: 'A huge magical problem. Exciting!' },
  bedtime: {
    label: 'Bedtime adventure',
    icon: '🌙',
    feel: 'A gentle problem, then peaceful sleep.',
  },
};

/** The answers to "What kind of story?": every kind, or letting Lumi pick one. */
export const kindChoices = [...storyKinds, 'surprise'] as const;
export type KindChoice = (typeof kindChoices)[number];

export const kindChoiceInfo: Readonly<Record<KindChoice, StoryKindInfo>> = {
  ...storyKindInfo,
  surprise: { label: 'Surprise me', icon: '🎁', feel: 'Lumi picks. Anything can happen!' },
};

export function isStoryKind(value: unknown): value is StoryKind {
  return typeof value === 'string' && Object.hasOwn(storyKindInfo, value);
}

/** The mascots who can come along on an adventure. */
export const companions = ['Lumi', 'Luna', 'Dream', 'Nova'] as const;
export type Companion = (typeof companions)[number];

/** What each mascot is, for "Lumi the fox". */
export const mascotKinds: Readonly<Record<Companion, string>> = {
  Lumi: 'fox',
  Luna: 'star pup',
  Dream: 'bunny',
  Nova: 'cat',
};

/** How long a made book can be; `pagesFor` picks its pages within that. A longer one has more happen in it, not more words for the same. */
export const bookLengths = ['short', 'medium', 'long'] as const;
export type BookLength = (typeof bookLengths)[number];

export const bookLengthInfo: Readonly<
  Record<BookLength, { readonly label: string; readonly fewest: number; readonly most: number }>
> = {
  short: { label: 'Short', fewest: 8, most: 10 },
  medium: { label: 'Medium', fewest: 10, most: 14 },
  long: { label: 'Long', fewest: 14, most: 18 },
};

/** What a family asks for when they make a story. */
export interface StoryRequest {
  /** The idea, typed or said: "a dragon who loves pancakes". May be empty. */
  readonly idea: string;
  /** The little idea it builds on, if the family took one: its plot and cast win over the kind. */
  readonly spark?: Spark;
  /** The kind of story; picked from the idea when left out. */
  readonly kind?: StoryKind;
  /** Medium when left out. */
  readonly length?: BookLength;
  /** Bedtime stories are calm and end with goodnight. Bedtime kind is always bedtime. */
  readonly mood: Mood;
  /** The child's school grade, so ingredients use words the child knows. */
  readonly grade: SchoolGrade;
  /** Who comes along: Lumi by day and Luna by night when left out. */
  readonly companion?: Companion;
  /** What this child's earlier stories used, so nouns, places and story parts get a rest. */
  readonly notebook: Notebook;
}

/** A friend in a made story: how the pages name them, and what a picture of them shows. */
export interface StoryFriend {
  /** "Dottie" */
  readonly name: string;
  /** "bear" */
  readonly kind: string;
  /** "a shy bear with big wings" */
  readonly look: string;
}

/** A story made from a request, ready to read like any book on the shelf. */
export interface MadeStory {
  /** The book; whoever saves it gives it its id. */
  readonly story: Omit<StarterStory, 'id'>;
  readonly kind: StoryKind;
  /** The idea's words the story used. */
  readonly heard: readonly string[];
  /** The kind of place it happens, for its pictures: "ocean", "forest"; none for anywhere. */
  readonly place?: Habitat;
  /** Who the child meets in it, besides our mascots, for its pictures. */
  readonly friends: readonly StoryFriend[];
  /** What to write in the child's notebook. */
  readonly entry: NotebookEntry;
}

/** What one made story used. */
export interface NotebookEntry {
  /**
   * What the story used: ingredients and names ("food:pancakes", "name:Pip"),
   * its place ("place:tide-pools") and story parts ("silly/runaway-food",
   * "silly:solution:1x9k2c", named by a fingerprint of their words).
   */
  readonly keys: readonly string[];
  /** The plot, solution and ending together: this never comes back. */
  readonly combo: string;
}

/**
 * A child's freshness notebook: what their recent stories used, and every
 * story shape they have had. Kept on the family's device.
 */
export interface Notebook {
  /** The child's latest stories, newest first; only the last `restStories` count. */
  readonly recent: readonly NotebookEntry[];
  /** Every story shape (plot, solution, ending) made for this child. */
  readonly combos: readonly string[];
}

/** How many stories a noun, a place or a story part rests before it can come back. */
export const restStories = 10;

export const emptyNotebook: Notebook = { recent: [], combos: [] };

/** The notebook with a new story written in. */
export function writeInNotebook(notebook: Notebook, entry: NotebookEntry): Notebook {
  return {
    recent: [entry, ...notebook.recent].slice(0, restStories),
    combos: notebook.combos.includes(entry.combo)
      ? notebook.combos
      : [...notebook.combos, entry.combo],
  };
}

/**
 * Makes a story from a request. The free Story mixer makes them from
 * hand-written recipes today; a live AI writer can take its place later
 * without any screen changing.
 */
export interface StoryMaker {
  make(request: StoryRequest): Promise<MadeStory>;
  /** Starts loading what making needs, so a story comes quicker when asked for. */
  prepare?(): Promise<unknown>;
}
