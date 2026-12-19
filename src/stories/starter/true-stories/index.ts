import type { StarterStory } from '../types';
import aBookFullOfLists from './a-book-full-of-lists';
import aBoyABearAndAZoo from './a-boy-a-bear-and-a-zoo';
import aFunnyNameForAStory from './a-funny-name-for-a-story';
import aLetterFullOfRabbits from './a-letter-full-of-rabbits';
import aPoemAndAFlower from './a-poem-and-a-flower';
import abrahamLincolnAndTheTallHat from './abraham-lincoln-and-the-tall-hat';
import akbarAndTheCleverCourt from './akbar-and-the-clever-court';
import alfredTheGreatAndTheBurntCakes from './alfred-the-great-and-the-burnt-cakes';
import ancientChinaSilkAndKites from './ancient-china-silk-and-kites';
import ancientEgyptWhereCatsWereRoyal from './ancient-egypt-where-cats-were-royal';
import ancientGreeceGamesAndStars from './ancient-greece-games-and-stars';
import ancientRomeRoadsAndBaths from './ancient-rome-roads-and-baths';
import ashokaAndTheKindnessPillars from './ashoka-and-the-kindness-pillars';
import barkRagsAndFishingNets from './bark-rags-and-fishing-nets';
import beforeItHappened from './before-it-happened';
import benitoJuarezTheShepherdBoyWhoLearnedToRead from './benito-juarez-the-shepherd-boy-who-learned-to-read';
import clinkClankPrint from './clink-clank-print';
import curtainUpLouisa from './curtain-up-louisa';
import cyrusTheGreatAndTheParadiseGarden from './cyrus-the-great-and-the-paradise-garden';
import emperorPedroAndTheTalkingMachine from './emperor-pedro-and-the-talking-machine';
import fiftyFunnyWords from './fifty-funny-words';
import gandhiAndTheLongWalkToTheSea from './gandhi-and-the-long-walk-to-the-sea';
import hatshepsutAndTheShipsToPunt from './hatshepsut-and-the-ships-to-punt';
import howToStudyEverything from './how-to-study-everything';
import hypatiaAndTheStarFinder from './hypatia-and-the-star-finder';
import indusValleyTheTidyCities from './indus-valley-the-tidy-cities';
import joseRizalAndTheOtherSlipper from './jose-rizal-and-the-other-slipper';
import kingMoshoeshoeAndTheMountainOfNight from './king-moshoeshoe-and-the-mountain-of-night';
import kushTheKingdomOfTallPyramids from './kush-the-kingdom-of-tall-pyramids';
import lettersForEveryone from './letters-for-everyone';
import mandelaAndTheRainbowNation from './mandela-and-the-rainbow-nation';
import mansaMusaAndTheGoldenRoad from './mansa-musa-and-the-golden-road';
import martinLutherKingAndTheBigDream from './martin-luther-king-and-the-big-dream';
import mesopotamiaWhereWritingBegan from './mesopotamia-where-writing-began';
import notHomeYet from './not-home-yet';
import passItOn from './pass-it-on';
import placesPlease from './places-please';
import plopGoesTheFrog from './plop-goes-the-frog';
import polynesianWayfindersSailingByTheStars from './polynesian-wayfinders-sailing-by-the-stars';
import princeShotokuWhoListenedToTen from './prince-shotoku-who-listened-to-ten';
import queenElizabethAndTheGoldenAge from './queen-elizabeth-and-the-golden-age';
import queenLiliuokalaniAndHerSongs from './queen-liliuokalani-and-her-songs';
import safeWaterMarkTwain from './safe-water-mark-twain';
import sixLittleDots from './six-little-dots';
import teddyRooseveltAndTheVeryFirstTeddyBear from './teddy-roosevelt-and-the-very-first-teddy-bear';
import theBackwardsNotebook from './the-backwards-notebook';
import theBlankPage from './the-blank-page';
import theCaseOfTheCandyBox from './the-case-of-the-candy-box';
import theCaseOfTheSecretCodes from './the-case-of-the-secret-codes';
import theCaseOfTheStoryMaker from './the-case-of-the-story-maker';
import theCreakyDoor from './the-creaky-door';
import theGirlWhoListened from './the-girl-who-listened';
import theIncaCitiesInTheClouds from './the-inca-cities-in-the-clouds';
import theKangxiEmperorAndTheNoonShadow from './the-kangxi-emperor-and-the-noon-shadow';
import theLandOfBlanketHills from './the-land-of-blanket-hills';
import theManWhoAskedWhy from './the-man-who-asked-why';
import theMayaStargazersOfTheRainforest from './the-maya-stargazers-of-the-rainforest';
import theOliveTreeSchool from './the-olive-tree-school';
import thePoetAtTheWindow from './the-poet-at-the-window';
import theSchoolUnderTheTrees from './the-school-under-the-trees';
import theSongThatSailed from './the-song-that-sailed';
import theStoryCollectors from './the-story-collectors';
import theTallBoyAndTheSwan from './the-tall-boy-and-the-swan';
import theTeacherWhoWroteLullabies from './the-teacher-who-wrote-lullabies';
import theTiniestBooks from './the-tiniest-books';
import turnTurnLittlePoem from './turn-turn-little-poem';
import wangariMaathaiAndTheMillionTrees from './wangari-maathai-and-the-million-trees';
import whatDidTeacherKongSay from './what-did-teacher-kong-say';
import wingsAndNumbers from './wings-and-numbers';
import wordsThatSwing from './words-that-swing';

/**
 * True Stories: fun, true picture books about real writers, thinkers,
 * inventors and great leaders, and about ancient worlds, each told like a
 * story by a Lullumi friend. A book about the
 * person a friend is named after is told by that friend, opens and closes with
 * a star note linking the two, and unlocks an accessory for the friend.
 */
export const trueStoryBooks: readonly StarterStory[] = [
  // The friends' namesakes first, then thinkers, inventors, classic writers
  // and children's authors.
  sixLittleDots,
  theSongThatSailed,
  hypatiaAndTheStarFinder,
  theOliveTreeSchool,
  theCaseOfTheSecretCodes,
  theCreakyDoor,
  passItOn,
  theManWhoAskedWhy,
  howToStudyEverything,
  whatDidTeacherKongSay,
  turnTurnLittlePoem,
  plopGoesTheFrog,
  aBookFullOfLists,
  theGirlWhoListened,
  barkRagsAndFishingNets,
  clinkClankPrint,
  lettersForEveryone,
  notHomeYet,
  theBackwardsNotebook,
  wingsAndNumbers,
  beforeItHappened,
  placesPlease,
  theTiniestBooks,
  theCaseOfTheStoryMaker,
  safeWaterMarkTwain,
  curtainUpLouisa,
  theTallBoyAndTheSwan,
  theStoryCollectors,
  aPoemAndAFlower,
  theLandOfBlanketHills,
  aLetterFullOfRabbits,
  fiftyFunnyWords,
  theBlankPage,
  aBoyABearAndAZoo,
  wordsThatSwing,
  thePoetAtTheWindow,
  theSchoolUnderTheTrees,
  theTeacherWhoWroteLullabies,
  aFunnyNameForAStory,
  theCaseOfTheCandyBox,
  // Great Leaders Around the World.
  mansaMusaAndTheGoldenRoad,
  ashokaAndTheKindnessPillars,
  akbarAndTheCleverCourt,
  gandhiAndTheLongWalkToTheSea,
  mandelaAndTheRainbowNation,
  martinLutherKingAndTheBigDream,
  abrahamLincolnAndTheTallHat,
  teddyRooseveltAndTheVeryFirstTeddyBear,
  queenElizabethAndTheGoldenAge,
  hatshepsutAndTheShipsToPunt,
  queenLiliuokalaniAndHerSongs,
  princeShotokuWhoListenedToTen,
  theKangxiEmperorAndTheNoonShadow,
  cyrusTheGreatAndTheParadiseGarden,
  benitoJuarezTheShepherdBoyWhoLearnedToRead,
  wangariMaathaiAndTheMillionTrees,
  emperorPedroAndTheTalkingMachine,
  alfredTheGreatAndTheBurntCakes,
  joseRizalAndTheOtherSlipper,
  kingMoshoeshoeAndTheMountainOfNight,
  // Ancient Worlds.
  ancientEgyptWhereCatsWereRoyal,
  mesopotamiaWhereWritingBegan,
  indusValleyTheTidyCities,
  ancientChinaSilkAndKites,
  ancientGreeceGamesAndStars,
  ancientRomeRoadsAndBaths,
  kushTheKingdomOfTallPyramids,
  theMayaStargazersOfTheRainforest,
  theIncaCitiesInTheClouds,
  polynesianWayfindersSailingByTheStars,
];
