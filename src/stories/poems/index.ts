import { ageGroups, readingLevels, type PageTexts, type StarterStory } from '../starter/types';

/**
 * The books that can also be told as a poem, loaded only when a book opens. A poem has the same
 * pages, pictures and questions as its story, and one set of words for every age. The child's name
 * can have any number of beats, so it stands in lines of its own and never inside a rhymed verse.
 * `scripts/narration/poems.py` records new ones.
 */
export const poems: Readonly<Record<string, () => Promise<{ readonly default: PageTexts }>>> = {
  'elephant-who-sneezed-glitter': () => import('./elephant-who-sneezed-glitter'),
  'forest-that-forgot-to-glow': () => import('./forest-that-forgot-to-glow'),
  'fox-cub-who-followed-the-moon': () => import('./fox-cub-who-followed-the-moon'),
  'great-spaghetti-escape': () => import('./great-spaghetti-escape'),
  'library-of-lost-yawns': () => import('./library-of-lost-yawns'),
  'moon-who-lost-her-slippers': () => import('./moon-who-lost-her-slippers'),
  'moonmoths-lost-lullaby': () => import('./moonmoths-lost-lullaby'),
  'night-the-stars-fell-down': () => import('./night-the-stars-fell-down'),
  'pancake-mountain': () => import('./pancake-mountain'),
  'slowest-boat-in-the-world': () => import('./slowest-boat-in-the-world'),
  'tiny-planet-couldnt-sleep': () => import('./tiny-planet-couldnt-sleep'),
  'whale-with-the-hiccups': () => import('./whale-with-the-hiccups'),
};

/** The story told in its poem's words; pictures, questions and everything else stay its own. */
export function inPoem(story: StarterStory, poem: PageTexts): StarterStory {
  const levels = Object.fromEntries(readingLevels.map((level) => [level, poem]));
  const text = Object.fromEntries(ageGroups.map((age) => [age, levels]));
  return { ...story, text: text as StarterStory['text'] };
}
