import type { StarterStory } from '../types';

import allTheWayDownInMaplesBag from './all-the-way-down-in-maples-bag';
import askedForAPlumberGotAUnicorn from './asked-for-a-plumber-got-a-unicorn';
import barnabysDreamGotOut from './barnabys-dream-got-out';
import blanketThatWantedADayOff from './blanket-that-wanted-a-day-off';
import brambleGoesToTheEndOfTheWorld from './bramble-goes-to-the-end-of-the-world';
import caseOfTheGreenMoon from './case-of-the-green-moon';
import cloudOnStretchsHead from './cloud-on-stretchs-head';
import finallyTheStoryAboutTheGoat from './finally-the-story-about-the-goat';
import starInTheLostAndFound from './star-in-the-lost-and-found';
import tinysEggHatchesAMoon from './tinys-egg-hatches-a-moon';
import townOnMimisBack from './town-on-mimis-back';

/** Lumiverse stories: one magical storyteller (the `lumiverse` voice), one friend and the child. */
export const lumiverseBooks: readonly StarterStory[] = [
  starInTheLostAndFound,
  barnabysDreamGotOut,
  caseOfTheGreenMoon,
  cloudOnStretchsHead,
  blanketThatWantedADayOff,
  allTheWayDownInMaplesBag,
  townOnMimisBack,
  brambleGoesToTheEndOfTheWorld,
  tinysEggHatchesAMoon,
  finallyTheStoryAboutTheGoat,
  askedForAPlumberGotAUnicorn,
];
