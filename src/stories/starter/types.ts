import type { Mood } from '../catalog';

import type { Touch, Voice } from './craft';

/** The four age bands a parent picks from. */
export type AgeGroup = '2-3' | '4-5' | '6-7' | '8-9';

/** Three reading levels inside every age band, from easiest to hardest. */
export type ReadingLevel = 'simple' | 'harder' | 'challenging';

/** The genre shelves of the story library, and what each is called. */
export const genres = {
  funny: 'Funny and Wonderfully Weird',
  sleepy: 'Sleepy Time',
  magic: 'Magic and Wonder',
  fairytales: 'Fairy Tales Among the Stars',
  sparkle: 'Fairies, Princesses and Unicorns',
  adventure: 'Big Adventures',
  heroes: 'Kind Superheroes',
  robots: 'Robots and Gadgets',
  feelings: 'Friends and Feelings',
  seasons: 'Holidays and Seasons',
  cultures: 'Celebrations Around the World',
  mysteries: 'Little Mysteries',
  learn: 'Learn and Discover',
  trueWriters: 'True Stories: Writers, Thinkers and Inventors',
  trueLeaders: 'True Stories: Great Leaders Around the World',
  ancientWorlds: 'True Stories: Ancient Worlds',
  learnSpace: 'Learning Nook: Space and Planets',
  learnOceans: 'Learning Nook: Ocean Creatures',
  learnDinosaurs: 'Learning Nook: Dinosaurs',
  learnInventions: 'Learning Nook: Great Inventions',
  learnBody: 'Learning Nook: My Amazing Body',
  learnWeather: 'Learning Nook: Weather and Seasons',
  learnMusic: 'Learning Nook: Music Around the World',
  learnArtists: 'Learning Nook: Famous Artists',
  learnFeelings: 'Learning Nook: Kindness and Feelings',
  friends: 'Meet the Lullumi Friends',
  fablesKindness: 'Fables: Kindness Comes Back',
  fablesClever: 'Fables: Clever Thinking',
  fablesTruth: 'Fables: Tell the Truth',
  fablesYourself: 'Fables: Be Happy Being You',
  fablesEffort: 'Fables: Keep Trying',
  fablesTogether: 'Fables: Better Together',
  fablesCareful: 'Fables: Look Before You Leap',
  fablesEnough: 'Fables: Happy With Enough',
} as const;

export type Genre = keyof typeof genres;

/** One version of a story: the words for each page, in order. */
export type PageTexts = readonly string[];

/** One answer at a choice moment. */
export interface ChoiceOption {
  /** An emoji a child who can't read yet can pick by. */
  readonly icon: string;
  /** The answer, short enough for a button. */
  readonly label: string;
  /** What the story says on the next page when this answer is picked. */
  readonly line: string;
}

/**
 * A moment where the story asks the child, by name, what to do next. Both
 * answers lead to the same next page, so the ending and the lesson stay fixed.
 */
export interface ChoiceMoment {
  /** The page (counted from 1) after which the question is asked. */
  readonly afterPage: number;
  /** The question, with the child as `{name}`. */
  readonly ask: string;
  readonly options: readonly [ChoiceOption, ChoiceOption];
}

/**
 * A starter story on the shelf when a family signs up: an original Lullumi
 * story, or a public-domain fable or fairy tale retold as a bonus. The child is
 * in the story as `{name}`; the text never uses a pronoun for the child, so any
 * child fits.
 */
export interface StarterStory {
  readonly id: string;
  readonly title: string;
  readonly mood: Mood;
  /** The genre shelf of a library story; the first starter stories have none. */
  readonly genre?: Genre;
  /**
   * For a true story about the real person a Lullumi friend is named after:
   * the friend, the person, and the accessory that finishing the book unlocks
   * for that friend.
   */
  readonly namesake?: {
    readonly friend: string;
    readonly person: string;
    readonly unlocks: string;
  };
  /** For a bonus classic: the public-domain tale it retells, and where it comes from. */
  readonly source?: { readonly tale: string; readonly origin: string };
  /** One line for parents on what happens. */
  readonly blurb: string;
  /** What the story gently teaches, in one line for parents. */
  readonly lesson: string;
  /**
   * How every picture in the story looks, for whoever paints it. A story with a
   * reference picture from the owner describes that picture's style.
   */
  readonly artStyle: string;
  /** What each page's picture shows; every version shares these pages. */
  readonly scenes: readonly string[];
  readonly text: Readonly<Record<AgeGroup, Readonly<Record<ReadingLevel, PageTexts>>>>;
  /** Questions the story asks the child along the way, in page order. */
  readonly choices?: readonly ChoiceMoment[];
  /** How the story is told, so books sound different from each other. */
  readonly voice?: Voice;
  /** The popular touches the story uses (a few, never all). */
  readonly touches?: readonly Touch[];
}
