import type { Habitat } from '@/storyMaker/ingredients';
import type { Line } from '@/storyMaker/template';

/** Where a fact comes from: a page by people who study the subject. */
export interface Source {
  /** Who wrote it, as a grown-up knows them: "NOAA Fisheries". */
  readonly name: string;
  readonly url: string;
}

/**
 * How a made-up story shows the same fact without teaching it: something that
 * happens, or that a character sees or does. Never "did you know".
 */
export interface Woven extends Line {
  /**
   * Where it fits: in stories set in one of these places (ids in
   * `src/storyMaker/places.ts`), or ones whose new friend is this animal.
   */
  readonly when: readonly string[] | 'friend';
}

/** One true thing, written for three stages of reading. All of it is on the source's page. */
export interface Fact {
  /** Never changes: a child's notebook names it. */
  readonly id: string;
  /** A few words, for ages 2 to 3. */
  readonly tiny: string;
  /** One or two short sentences, for ages 4 to 7. */
  readonly core: string;
  /** What older children read after it. */
  readonly more: string;
  /** The source's own words behind each part of it, for whoever checks it; never shown. */
  readonly quotes: readonly [string, ...string[]];
  readonly source: Source;
  readonly woven?: Woven;
}

/** Something a child may wonder about a topic, and the facts that answer it. */
export interface Wonder {
  readonly id: string;
  /** The question on its button: "What do sharks eat?" */
  readonly ask: string;
  readonly facts: readonly [Fact, ...Fact[]];
}

/** Something a family can have a true book about. */
export interface Topic {
  readonly id: string;
  readonly icon: string;
  /** On its button: "Sharks". */
  readonly name: string;
  readonly title: string;
  /** Words in what a child types that mean this topic, lowercase; plurals in s and es count by themselves. */
  readonly words: readonly string[];
  /** The new friends in made-up stories who are this animal: "humpback whale". */
  readonly friends?: RegExp;
  /** The kind of place its pictures show. */
  readonly place: Habitat;
  /** The first page: a Lullumi friend sets off with the child, `{name}`. */
  readonly hello: Line;
  /** The last page. */
  readonly goodbye: Line;
  /** Halfway through, a way to join in; its answers read well before any fact. */
  readonly play: {
    readonly ask: string;
    readonly options: readonly [PlayOption, PlayOption];
  };
  readonly wonders: readonly [Wonder, Wonder, Wonder, Wonder];
}

export interface PlayOption {
  readonly icon: string;
  readonly label: string;
  readonly line: string;
}
