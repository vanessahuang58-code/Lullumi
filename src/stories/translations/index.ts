import type { Language } from '@/language/language';

import type { StarterStory } from '../starter/types';
import type { StoryTranslation } from './types';

type Load = () => Promise<{ readonly default: StoryTranslation }>;

/**
 * The stories translated so far, by language and story id, loaded only when a book opens. A story
 * missing here reads in English.
 */
export const translations: Readonly<
  Record<Exclude<Language, 'en'>, Readonly<Record<string, Load>>>
> = {
  es: {
    'night-the-stars-fell-down': () => import('./es/night-the-stars-fell-down'),
  },
  zh: {
    'night-the-stars-fell-down': () => import('./zh/night-the-stars-fell-down'),
  },
};

/** How to load a story's words in `language`, if they are translated. */
export function translationOf(id: string, language: Language): Load | undefined {
  return language === 'en' ? undefined : translations[language][id];
}

/** The story told in a translation's words; pictures, emoji and everything else stay its own. */
export function inLanguage(story: StarterStory, words: StoryTranslation): StarterStory {
  return {
    ...story,
    title: words.title,
    blurb: words.blurb,
    lesson: words.lesson,
    text: words.text,
    choices: story.choices?.map((moment, i) => {
      const said = words.choices?.[i];
      if (!said) return moment;
      const [first, second] = moment.options;
      return {
        ...moment,
        ask: said.ask,
        options: [
          { ...first, ...said.options[0] },
          { ...second, ...said.options[1] },
        ],
      };
    }),
  };
}
