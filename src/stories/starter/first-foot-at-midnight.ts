import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hogmanay! New Year!',
  'Gifts for Granny.',
  'Wait for midnight.',
  'Dong! Too early!',
  'Cuckoo! Too late!',
  'Which clock?',
  'Oh, Isla.',
  '{name} sees the tower.',
  'Bong! Go, go!',
  'Knock, knock! Hello!',
  'Sing and hug.',
  'Sleepy Lumi. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Isla in Scotland. It’s the last night of the year. At midnight, the new year starts!',
  'In Scotland, the first person to visit you in the new year brings good luck. This year, Isla will be the first to visit Granny!',
  'She has a basket of gifts for Granny. She has to knock on the door right after midnight.',
  'Dong! The clock in the kitchen rings. Isla runs out! “Come back!” says Mum. “That clock is too fast!”',
  'Cuckoo! Then another clock rings. “That clock is too slow!” says Dad.',
  'All the clocks in the house are wrong! How will they know when it’s midnight?',
  '“I’ll miss it,” says Isla. She is sad.',
  '{name} looks out the window. There’s a big clock on a tower. The whole town uses that one. It must be right!',
  'Bong! Bong! The big clock rings. It’s midnight! Isla runs to Granny’s house, next door.',
  'Knock, knock! “Happy New Year, Granny!” Isla is the first one! She gives Granny the gifts.',
  'Everyone sings and hugs. Fireworks light up the sky!',
  'And Lumi falls asleep by Granny’s door. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Scotland, New Year’s Eve is called Hogmanay! Everyone stays up late, singing and dancing, to welcome the new year.',
  'There’s a tradition called first-footing. The first visitor through the door after midnight brings gifts and good luck. This year, Isla will be Granny’s first-footer!',
  'She has a basket with a lump of coal for warmth, shortbread for sweetness and a pinch of salt for plenty. She has to knock on Granny’s door right after midnight.',
  'Dong, dong! The kitchen clock rings twelve. Isla runs out the door! But Mum calls her back. “That clock is fast!”',
  'Cuckoo! Cuckoo! Then the cuckoo clock rings twelve, ten minutes later. “That one’s slow!” says Dad. Lumi chases the cuckoo bird.',
  'The watch says one thing, the oven says another. Every clock in the house is different!',
  '“I’ll miss midnight,” says Isla sadly, holding her basket.',
  'Then {name} notices something small. Through the window, the big town clock tower is glowing on the hill, its hands nearly at twelve.',
  'Bong! Bong! The tower rings twelve, loud and clear, and fireworks burst over the town. Now! Isla runs next door to Granny’s house.',
  'Knock, knock! Granny opens the door. “Happy New Year, my first-footer!” Isla gives her the coal, the shortbread and the salt.',
  'Everyone holds hands in a big circle and sings an old song about friendship. Then they hug, and share shortbread.',
  'And Lumi, all tired out from chasing cuckoos, falls fast asleep on Granny’s doormat. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Scotland, New Year’s Eve is called Hogmanay! Everyone stays up late, singing and dancing, to welcome the new year with a big, cozy party.',
  'There’s a tradition called first-footing. The very first visitor through the door after midnight brings little gifts and good luck for the whole year. This year, Isla will be Granny’s first-footer!',
  'She has a basket with a lump of coal for warmth, shortbread for sweetness and a little pinch of salt for plenty. She has to knock on Granny’s door right after midnight, not a moment before.',
  'Dong, dong! The kitchen clock rings twelve. Isla runs out the door in her coat! But Mum calls her back. “Wait! That clock is always fast!”',
  'Cuckoo! Cuckoo! Then the cuckoo clock rings twelve, ten minutes later. “That one’s always slow!” says Dad. Lumi leaps up to chase the little cuckoo bird.',
  'Dad’s watch says one thing, the oven says another, and the clock in the hall has stopped. Every clock in the house is different!',
  '“I’ll miss midnight,” says Isla sadly, holding her basket tight. “And Granny’s waiting.”',
  'Then {name} notices something small. Through the frosty window, the big town clock tower is glowing on the hill, its golden hands nearly at twelve.',
  'Bong! Bong! The tower rings twelve, loud and clear, and fireworks burst over the town. Now! Isla runs next door to Granny’s house, crunching through the frost.',
  'Knock, knock! Granny opens the door with a big smile. “Happy New Year, my first-footer!” Isla gives her the coal, the shortbread and the salt.',
  'Everyone holds hands in a big circle and sings an old song about remembering old friends. Then they hug, and share the shortbread.',
  'And Lumi, all tired out from chasing cuckoos, curls up and falls fast asleep on Granny’s doormat. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Scotland, New Year’s Eve is called Hogmanay! Everyone stays up late, singing and dancing, to welcome the new year with a big, cozy party and lots of good food.',
  'There’s an old tradition called first-footing. The very first visitor through the door after midnight brings little gifts and good luck for the whole year ahead. This year, Isla will be Granny’s first-footer!',
  'She has a basket with a lump of coal for warmth, buttery shortbread for sweetness and a little pinch of salt for plenty. She has to knock on Granny’s door right after midnight, not a single moment before.',
  'Dong, dong! The kitchen clock rings twelve. Isla zooms out the door in her coat and boots! But Mum calls her back. “Wait! That clock is always five minutes fast!”',
  'Cuckoo! Cuckoo! Then the cuckoo clock rings twelve, ten minutes later. “That one’s always slow!” says Dad. Lumi leaps up to chase the little wooden cuckoo bird.',
  'Dad’s watch says one thing, the oven says another, and the grandfather clock in the hall stopped ticking last week. Every clock in the house is different!',
  '“I’ll miss midnight,” says Isla sadly, holding her basket tight. “And Granny’s been waiting all evening.”',
  'Then {name} notices something small. Through the frosty window, the big town clock tower is glowing on the hill, its golden hands nearly touching twelve.',
  'Bong! Bong! The tower rings twelve, loud and clear, and fireworks burst over the rooftops. Now! Isla runs next door to Granny’s house, crunching through the frosty grass.',
  'Knock, knock! Granny opens the door with a big smile. “Happy New Year, my wee first-footer!” Isla gives her the coal, the shortbread and the salt, one by one.',
  'Everyone holds crossed hands in a big circle and sings “Auld Lang Syne,” an old song about remembering old friends. Then they hug, and share the shortbread.',
  'And Lumi, all tired out from chasing cuckoos, curls up and falls fast asleep on Granny’s warm doormat. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Scotland, New Year’s Eve is called Hogmanay! Everyone stays up late, singing and dancing, to welcome the new year with a big, cozy party, lots of good food and fireworks at midnight.',
  'There’s an old tradition called first-footing. The very first visitor through the door after midnight brings little gifts and good luck for the whole year ahead. This year, for the first time ever, Isla will be Granny’s first-footer!',
  'She has a basket with a lump of coal for warmth, buttery shortbread for sweetness and a little pinch of salt for plenty. She has to knock on Granny’s door right after midnight, not a single moment before.',
  'Dong, dong! The kitchen clock rings twelve. Isla zooms out the door in her coat and boots! But Mum calls her back. “Wait! That clock is always five minutes fast!”',
  'Cuckoo! Cuckoo! Then the cuckoo clock rings twelve, ten minutes later. “That one’s always slow!” says Dad. Lumi leaps up to chase the little wooden cuckoo bird and knocks over a cushion.',
  'Dad’s watch says one thing, the oven says another, and the tall grandfather clock in the hall stopped ticking last week. Every clock in the house is different!',
  '“I’ll miss midnight,” says Isla sadly, holding her basket tight. “And Granny’s been waiting all evening for her first-footer.”',
  'Then {name} notices something small. Through the frosty window, the big town clock tower is glowing on the hill, its golden hands nearly touching twelve. Everyone in town trusts that clock.',
  'Bong! Bong! The tower rings twelve, loud and clear across the town, and fireworks burst over the rooftops. Now! Isla runs next door to Granny’s house, crunching through the frosty grass.',
  'Knock, knock! Granny opens the door with a big smile. “Happy New Year, my wee first-footer!” Isla gives her the coal, the shortbread and the salt, one by one, and Granny hugs each one.',
  'Everyone holds crossed hands in a big circle and sings “Auld Lang Syne,” an old Scottish song about remembering old friends. Then they hug, and share the shortbread by the fire.',
  'And Lumi, all tired out from chasing cuckoos, curls up and falls fast asleep on Granny’s warm doormat, the very first fox of the new year. Goodnight, {name}.',
];

export default {
  id: 'first-foot-at-midnight',
  title: 'First Foot at Midnight',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'At Hogmanay in Scotland, Isla gets to be Granny’s first visitor of the new year, right after midnight. But every clock in the house says a different time!',
  lesson: 'Starting the new year with kindness and friends brings good luck.',
  artStyle:
    'Cozy, glowing Scottish picture-book art with soft gouache and winter lamplight: a stone house with warm windows on a frosty New Year’s Eve, a kitchen with a wall clock and a wooden cuckoo clock, a girl in a coat and boots holding a basket with a lump of coal, shortbread and a little dish of salt, a town clock tower glowing on a hill, fireworks over snowy rooftops, a grandmother opening her door, family holding crossed hands in a circle by the fire. Warm, merry and calm, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'A cozy Hogmanay party on New Year’s Eve.',
    'Isla getting ready to be the first-footer.',
    'Isla’s basket of coal, shortbread and salt.',
    'The kitchen clock ringing; Mum calling Isla back.',
    'The cuckoo clock ringing; Lumi leaping at the bird.',
    'Clocks and watches all showing different times.',
    'Isla holding her basket sadly.',
    'The town clock tower glowing through the frosty window.',
    'The tower ringing; fireworks; Isla running next door.',
    'Granny opening the door to her first-footer.',
    'Everyone in a circle with crossed hands, singing.',
    'Lumi asleep on Granny’s doormat.',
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
      ask: 'What extra gift should {name} add to Isla’s basket: a sprig of green holly, or a little drawing for Granny?',
      options: [
        {
          icon: '🌿',
          label: 'Green holly',
          line: '{name} tucks in a sprig of green holly, bright and shiny.',
        },
        {
          icon: '🖍️',
          label: 'A drawing',
          line: '{name} tucks in a little drawing of Granny’s house with a big smile on it.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help find the real time: ask the neighbors, or listen to the radio?',
      options: [
        {
          icon: '🏘️',
          label: 'Ask the neighbors',
          line: '{name} peeks outside, but all the neighbors are busy at their own parties.',
        },
        {
          icon: '📻',
          label: 'The radio',
          line: '{name} turns on the radio, but it’s only crackly bagpipe music.',
        },
      ],
    },
  ],
} satisfies StarterStory;
