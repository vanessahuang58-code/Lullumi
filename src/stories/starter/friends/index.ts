import type { StarterStory } from '../types';
import cheddarsGrandPlanToEatTheMoon from './cheddars-grand-plan-to-eat-the-moon';
import grandmaSaysTheMoonIsNotCheese from './grandma-says-the-moon-is-not-cheese';
import howLumisTailLearnedToGlow from './how-lumis-tail-learned-to-glow';
import justOneMoreMinuteLuna from './just-one-more-minute-luna';
import lettersToTheMoon from './letters-to-the-moon';
import lumiCanDoItAllByMyself from './lumi-can-do-it-all-by-myself';
import lunaFellOutOfTheSky from './luna-fell-out-of-the-sky';
import theDayLumiMetLuna from './the-day-lumi-met-luna';

/**
 * Meet the Lullumi Friends: one or two books for each companion, telling where
 * they come from, what is hard for them and the gift inside it. Each book is
 * told in its own voice.
 */
export const friendsBooks: readonly StarterStory[] = [
  howLumisTailLearnedToGlow,
  lumiCanDoItAllByMyself,
  theDayLumiMetLuna,
  lunaFellOutOfTheSky,
  justOneMoreMinuteLuna,
  lettersToTheMoon,
  cheddarsGrandPlanToEatTheMoon,
  grandmaSaysTheMoonIsNotCheese,
];
