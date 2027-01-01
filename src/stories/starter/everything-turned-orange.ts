import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Orange! Orange! Orange!',
  'Toys on blankets.',
  'A cake on a string!',
  'Snap! Missed!',
  'Bonk! Nose!',
  'Everyone missed.',
  'Oh, Daan.',
  '{name} sees it swing.',
  'Wait… now! Chomp!',
  'Hooray, Daan!',
  'Orange party!',
  'Chomp, Lumi!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Daan in the Netherlands. It’s King’s Day, and everyone wears orange!',
  'Kids sell their old toys on the street. Daan sells an old robot.',
  'There’s a game, too. A cake hangs on a string. You have to take a bite, but you can’t use your hands!',
  'Daan tries to bite it. Snap! The cake swings away.',
  'He tries again. Bonk! The cake swings back and hits his nose!',
  'Everyone tries it, and everyone misses! They all have orange icing on their noses!',
  '“I can’t do it,” says Daan. “The cake won’t stay still.”',
  '{name} watches the cake. It swings away, and then it always comes back. Back and forth, back and forth.',
  '“Don’t go after it,” says {name}. “Wait for it to come to you.” Daan waits. The cake swings close… Chomp! He did it!',
  'Everyone cheers for Daan!',
  'They dance and eat orange cakes all day.',
  'Then Lumi tries. Lumi just sits still, mouth open. The cake swings right in. Chomp!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the Netherlands, on King’s Day, everything turns orange! Orange shirts, orange flags, orange hair and even orange boats on the canals.',
  'All over the city, kids sell their old toys on blankets in the street. Daan sells his old robot and three puzzles.',
  'Then it’s time for a game: koekhappen! A slice of spice cake hangs on a string, and you have to bite it with no hands!',
  'Daan puts his hands behind his back and goes for it. Snap! The cake swings away, and he bites the air.',
  'He tries again, faster. Bonk! The cake swings back and bops him right on the nose!',
  'Everyone tries, and everyone misses! There are bonked noses and sticky orange icing everywhere.',
  '“I can’t do it,” says Daan, rubbing his nose. “The cake is too wiggly.”',
  'Then {name} notices something small. The cake swings back and forth, back and forth, always the same way, like a clock.',
  '“Don’t chase it,” says {name}. “Wait for it.” Daan stands still. The cake swings close… now! Chomp! He did it!',
  'Everyone cheers for Daan, the cake champion!',
  'They dance in the street, eat orange pastries and wave orange flags all day long.',
  'Then Lumi tries. Lumi just sits very still with an open mouth, and the cake swings right in. Chomp! First try! Everyone laughs.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the Netherlands, on King’s Day, everything turns orange! Orange shirts, orange flags, orange balloons, orange hair, and even orange boats floating down the canals.',
  'All over the city, kids sell their old toys on blankets in the street. Daan sells his old robot, three puzzles and a yo-yo that only goes down.',
  'Then it’s time for a funny old game: koekhappen! A slice of spice cake hangs on a string, and you have to bite it with no hands at all!',
  'Daan puts his hands behind his back and lunges. Snap! The cake swings away, and he bites nothing but air.',
  'He tries again, faster. Bonk! The cake swings back and bops him right on the nose, leaving a sticky orange spot!',
  'Everyone tries, grown-ups and kids, and everyone misses! There are bonked noses, sticky chins and orange icing everywhere.',
  '“I can’t do it,” says Daan, rubbing his nose. “The cake is just too wiggly.”',
  'Then {name} notices something small. The cake swings back and forth, back and forth, always the same way, like the pendulum of a clock.',
  '“Don’t chase it,” says {name}. “Wait for it to come to you.” Daan stands very still. The cake swings close… closer… now! Chomp! He did it!',
  'Everyone cheers for Daan, the cake-biting champion of the whole street!',
  'They dance to music, eat orange-iced pastries and wave orange flags until the sun goes down.',
  'Then Lumi has a turn. Lumi just sits very still with an open mouth, and the cake swings right in. Chomp! First try! Everyone laughs.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the Netherlands, on King’s Day, everything turns orange! Orange shirts, orange flags, orange balloons, orange hair and orange glasses, and even orange boats floating down the canals.',
  'All over the city, kids sell their old toys on blankets in the street, at a giant market where anyone can sell. Daan sells his old robot, three puzzles and a yo-yo that only goes down.',
  'Then it’s time for a funny old Dutch game: koekhappen! A slice of sticky spice cake hangs on a string, and you have to bite it with no hands at all!',
  'Daan puts his hands behind his back and lunges. Snap! The cake swings away, and he bites nothing but air.',
  'He tries again, even faster. Bonk! The cake swings back and bops him right on the nose, leaving a sticky orange spot!',
  'Everyone tries, grown-ups and kids, and everyone misses! There are bonked noses, sticky chins, orange icing in people’s hair, and lots of laughing.',
  '“I can’t do it,” says Daan, rubbing his sticky nose. “The cake is just too wiggly.”',
  'Then {name} notices something small. The cake swings back and forth, back and forth, always along the same path, like the pendulum of a clock.',
  '“Don’t chase it,” says {name}. “Wait for it to come to you.” Daan stands very still, mouth ready. The cake swings close… closer… now! Chomp! He did it!',
  'Everyone cheers for Daan, the cake-biting champion of the whole street, and someone gives him an orange paper crown.',
  'They dance to music from the boats, eat orange-iced pastries and wave orange flags until the sun goes down over the canals.',
  'Then Lumi has a turn. Lumi just sits very, very still with an open mouth, and the cake swings right in. Chomp! First try! Everyone laughs.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In the Netherlands, on King’s Day in April, everything turns orange! Orange shirts, orange flags, orange balloons, orange hair and orange sunglasses, and even orange boats floating down the canals. Orange is the color of the royal family.',
  'All over the city, kids sell their old toys on blankets in the street, at a giant market where anyone can sell. Daan sells his old robot, three puzzles and a yo-yo that only goes down, never up.',
  'Then it’s time for a funny old Dutch game: koekhappen! A slice of sticky spice cake hangs on a string from a pole, and you have to bite it with no hands at all!',
  'Daan puts his hands behind his back and lunges at the cake. Snap! The cake swings away, and he bites nothing but air.',
  'He tries again, even faster. Bonk! The cake swings back and bops him right on the nose, leaving a sticky orange spot that makes everyone giggle.',
  'Everyone tries, grown-ups and kids, and everyone misses! There are bonked noses, sticky chins, orange icing in people’s hair, and lots and lots of laughing.',
  '“I can’t do it,” says Daan, rubbing his sticky nose. “The cake is just too wiggly. It runs away every time.”',
  'Then {name} notices something small. The cake swings back and forth, back and forth, always along the same path and at the same speed, like the pendulum of a big old clock.',
  '“Don’t chase it,” says {name}. “Wait for it to come to you.” Daan stands very still, mouth ready. The cake swings close… closer… now! Chomp! He did it!',
  'Everyone cheers for Daan, the cake-biting champion of the whole street, and someone puts an orange paper crown on his head.',
  'They dance to music drifting from the boats, eat orange-iced pastries and wave orange flags until the sun goes down, orange too, over the canals.',
  'Then Lumi has a turn. Lumi just sits very, very still with an open mouth, and the cake swings right in. Chomp! First try! Everyone laughs, and Daan says, “Lumi learned it fastest of all!”',
];

export default {
  id: 'everything-turned-orange',
  title: 'The Day Everything Turned Orange',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'On King’s Day in the Netherlands, everything turns orange! Daan tries the game where you bite a swinging cake with no hands, but the cake keeps getting away.',
  lesson: 'Sometimes patience works better than rushing.',
  artStyle:
    'Bright, cheerful Dutch picture-book art with crisp gouache and lots of orange: a canal street in the Netherlands with tall narrow brick houses, bicycles and bridges, orange flags, balloons and bunting everywhere, boats full of people in orange on the canal, children selling old toys on blankets, a slice of spice cake hanging on a string from a pole, kids with hands behind their backs and orange icing on their noses. Joyful, funny and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A canal street where everything is orange.',
    'Kids selling old toys on blankets in the street.',
    'A slice of spice cake hanging on a string.',
    'Daan biting the air as the cake swings away.',
    'The cake bopping Daan on the nose.',
    'Everyone missing; orange icing everywhere.',
    'Daan rubbing his sticky nose.',
    'The cake swinging back and forth like a pendulum.',
    'Daan standing still, then chomp!',
    'Everyone cheering for Daan in an orange crown.',
    'Dancing and orange pastries by the canal at sunset.',
    'Lumi sitting with an open mouth as the cake swings in.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} do at the toy market: trade for an old toy boat, or buy a bag of orange candy?',
      options: [
        {
          icon: '⛵',
          label: 'A toy boat',
          line: '{name} trades a marble for an old toy boat with an orange sail.',
        },
        {
          icon: '🍬',
          label: 'Orange candy',
          line: '{name} buys a little bag of orange candy, sweet and fizzy.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Daan: jump up to the cake, or blow on it to slow it down?',
      options: [
        {
          icon: '🦘',
          label: 'Jump',
          line: '{name} tells Daan to jump. Boing! The cake swings right over his head.',
        },
        {
          icon: '🌬️',
          label: 'Blow on it',
          line: '{name} blows on the cake. It wiggles even more!',
        },
      ],
    },
  ],
} satisfies StarterStory;
