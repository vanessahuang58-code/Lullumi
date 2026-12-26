import type { StarterStory } from '../starter/types';

/** One answer at a choice moment, in another language; its emoji stays the story's own. */
export interface TranslatedOption {
  readonly label: string;
  readonly line: string;
}

/**
 * A library story's words in another language. Page for page and version for version it matches
 * the English story, which keeps everything else (pictures, mood, art, emoji). The child is
 * `{name}`, and as in English the words never give the child a pronoun or a gendered word.
 */
export interface StoryTranslation {
  readonly title: string;
  readonly blurb: string;
  readonly lesson: string;
  readonly text: StarterStory['text'];
  /** The story's choice moments, in the same order, if it has any. */
  readonly choices?: readonly {
    readonly ask: string;
    readonly options: readonly [TranslatedOption, TranslatedOption];
  }[];
}
