import type { StarterStory } from '../types';

import caseOfThePurpleVan from './case-of-the-purple-van';
import gusTheGermGoesOnVacation from './gus-the-germ-goes-on-vacation';
import howToBuyACheese from './how-to-buy-a-cheese';
import ladybugLaw from './ladybug-law';
import passportWithNoStamps from './passport-with-no-stamps';
import whatIfThereWereNoRules from './what-if-there-were-no-rules';
import whyDidYouMoveHere from './why-did-you-move-here';

/**
 * How the World Works: grown-up subjects (moving to a new country, laws,
 * courts, money, germs) explained for children inside a real story. Each book lists
 * the sources its facts were checked against.
 */
export const worldBooks: readonly StarterStory[] = [
  whyDidYouMoveHere,
  passportWithNoStamps,
  whatIfThereWereNoRules,
  ladybugLaw,
  caseOfThePurpleVan,
  howToBuyACheese,
  gusTheGermGoesOnVacation,
];
