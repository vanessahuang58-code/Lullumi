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
    'birthday-cake-that-ran-away': () => import('./es/birthday-cake-that-ran-away'),
    'dinosaur-who-ate-the-homework': () => import('./es/dinosaur-who-ate-the-homework'),
    'elephant-who-sneezed-glitter': () => import('./es/elephant-who-sneezed-glitter'),
    'forest-that-forgot-to-glow': () => import('./es/forest-that-forgot-to-glow'),
    'fox-cub-who-followed-the-moon': () => import('./es/fox-cub-who-followed-the-moon'),
    'library-of-lost-yawns': () => import('./es/library-of-lost-yawns'),
    'lunar-new-year-dragon': () => import('./es/lunar-new-year-dragon'),
    'moon-who-lost-her-slippers': () => import('./es/moon-who-lost-her-slippers'),
    'night-the-stars-fell-down': () => import('./es/night-the-stars-fell-down'),
    'penguin-who-wanted-to-be-a-flamingo': () => import('./es/penguin-who-wanted-to-be-a-flamingo'),
    'sock-monster-who-wanted-a-pair': () => import('./es/sock-monster-who-wanted-a-pair'),
    'tiny-planet-couldnt-sleep': () => import('./es/tiny-planet-couldnt-sleep'),
    'whale-with-the-hiccups': () => import('./es/whale-with-the-hiccups'),
  },
  zh: {
    'birthday-cake-that-ran-away': () => import('./zh/birthday-cake-that-ran-away'),
    'dinosaur-who-ate-the-homework': () => import('./zh/dinosaur-who-ate-the-homework'),
    'elephant-who-sneezed-glitter': () => import('./zh/elephant-who-sneezed-glitter'),
    'forest-that-forgot-to-glow': () => import('./zh/forest-that-forgot-to-glow'),
    'fox-cub-who-followed-the-moon': () => import('./zh/fox-cub-who-followed-the-moon'),
    'library-of-lost-yawns': () => import('./zh/library-of-lost-yawns'),
    'lunar-new-year-dragon': () => import('./zh/lunar-new-year-dragon'),
    'moon-who-lost-her-slippers': () => import('./zh/moon-who-lost-her-slippers'),
    'night-the-stars-fell-down': () => import('./zh/night-the-stars-fell-down'),
    'penguin-who-wanted-to-be-a-flamingo': () => import('./zh/penguin-who-wanted-to-be-a-flamingo'),
    'sock-monster-who-wanted-a-pair': () => import('./zh/sock-monster-who-wanted-a-pair'),
    'tiny-planet-couldnt-sleep': () => import('./zh/tiny-planet-couldnt-sleep'),
    'whale-with-the-hiccups': () => import('./zh/whale-with-the-hiccups'),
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
