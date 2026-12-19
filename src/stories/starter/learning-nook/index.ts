import type { StarterStory } from '../types';
import astronautsAndRockets from './astronauts-and-rockets';
import earthOurBlueHome from './earth-our-blue-home';
import jupiterTheGiantPlanet from './jupiter-the-giant-planet';
import marsTheRedPlanet from './mars-the-red-planet';
import mercuryAndVenusTheHotNeighbours from './mercury-and-venus-the-hot-neighbours';
import saturnAndItsSparklyRings from './saturn-and-its-sparkly-rings';
import starsAndStarPictures from './stars-and-star-pictures';
import theMoonIsNotCheese from './the-moon-is-not-cheese';
import theSunOurVeryOwnStar from './the-sun-our-very-own-star';
import uranusNeptuneAndLittlePluto from './uranus-neptune-and-little-pluto';

/**
 * The Learning Nook: true, fun picture books about space, oceans, dinosaurs,
 * inventions, the body, weather, music, artists and feelings, each guided by a
 * Lullumi friend.
 */
export const learningNookBooks: readonly StarterStory[] = [
  // Space and Planets.
  theSunOurVeryOwnStar,
  theMoonIsNotCheese,
  mercuryAndVenusTheHotNeighbours,
  earthOurBlueHome,
  marsTheRedPlanet,
  jupiterTheGiantPlanet,
  saturnAndItsSparklyRings,
  uranusNeptuneAndLittlePluto,
  starsAndStarPictures,
  astronautsAndRockets,
];
