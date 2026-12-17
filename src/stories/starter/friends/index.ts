import type { StarterStory } from '../types';
import cheddarsGrandPlanToEatTheMoon from './cheddars-grand-plan-to-eat-the-moon';
import grandmaSaysTheMoonIsNotCheese from './grandma-says-the-moon-is-not-cheese';
import howLumisTailLearnedToGlow from './how-lumis-tail-learned-to-glow';
import lumiCanDoItAllByMyself from './lumi-can-do-it-all-by-myself';

/**
 * Meet the Lullumi Friends: one or two books for each companion, telling where
 * they come from, what is hard for them and the gift inside it. Each book is
 * told in its own voice.
 */
export const friendsBooks: readonly StarterStory[] = [
  howLumisTailLearnedToGlow,
  lumiCanDoItAllByMyself,
  cheddarsGrandPlanToEatTheMoon,
  grandmaSaysTheMoonIsNotCheese,
];
