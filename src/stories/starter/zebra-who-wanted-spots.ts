import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Zuri! Hi, {name}!',
  'Spots, please!',
  'Dot, dot, dot!',
  'Stilts! Wobble!',
  'A trunk! Toot!',
  'Who is that?',
  'Mama? Where?',
  'Wash, wash!',
  'Mama! Hug!',
  'Stripy leopard!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream meet a little zebra. Her name is Zuri.',
  'Zuri sees Leo the leopard. He has spots! “I want spots too,” says Zuri. “Stripes are boring.”',
  'So {name} helps her paint big spots on top of her stripes. Dot, dot, dot!',
  'Then she sees a giraffe. “I want to be tall too!” So she stands on two tall sticks. Wobble, wobble!',
  'Then she sees an elephant. “I want a trunk too!” So she puts a garden hose on her nose. Toot!',
  'Now Zuri doesn’t look like Zuri at all. All the animals stare at her. Nobody knows who she is!',
  'It’s time to go home. “Where’s Zuri?” asks her mama. She can’t find her!',
  '“Your mama knows you by your stripes!” says {name}. So they wash off the spots in the river.',
  'Mama sees her stripes. “There you are!” she says. She gives Zuri a big hug.',
  'Now Zuri loves her stripes. And look at Leo! He painted stripes on himself!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On the sunny savanna, {name}, Lumi the fox and Dream the bunny meet Zuri, a little zebra.',
  'Zuri sees Leo the leopard. “I wish I had spots,” she sighs. “Stripes are so boring.”',
  'So {name} helps paint big spots all over her stripes. Dot, dot, dot! Zuri loves them.',
  'Then she sees a giraffe. “I want a long neck too!” She puts on wobbly stilts. Wobble, wobble!',
  'Then she sees an elephant. “I want a trunk!” Dream finds a garden hose. Toot, toot!',
  'Now Zuri is spotty, wobbly and has a hose for a trunk. Nobody knows who she is!',
  'At the river, the zebras line up to cross. “Where’s Zuri?” says her mama. She can’t find her!',
  '{name} remembers something. “Every zebra’s stripes are different!” They wash Zuri in the river.',
  'Mama sees Zuri’s stripes and knows them right away. “There you are!” Zuri gets a big hug.',
  'Zuri loves her stripes now. Then Leo the leopard walks by. He has painted stripes all over himself!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On the wide, sunny savanna, {name}, Lumi the fox and Dream the bunny meet Zuri, a little zebra with a fluffy mane and a swishy tail.',
  'Zuri watches Leo the leopard lazing in a tree. “I wish I had spots like him,” she sighs. “Stripes are so boring. Every zebra has them.”',
  'So {name} mixes some mud and helps paint big round spots all over Zuri’s stripes. Dot, dot, dot! Zuri twirls around. “Look at me! I’m spotty!”',
  'Then Zuri sees a giraffe nibbling the top of a tree. “Ooh, I want a long neck too!” So she climbs onto a pair of tall stilts. Wobble, wobble, wobble!',
  'Then she sees an elephant spraying water. “And I want a trunk!” Dream finds a garden hose, and Zuri wears it on her nose. Toot, toot! Splash!',
  'Now Zuri is spotty and wobbly and very tall, with a hose for a trunk. The other animals stare. “What is that?” they whisper. Nobody knows who she is!',
  'Then it’s time for the zebra herd to cross the big river. They line up, nose to tail. “Where’s Zuri?” says her mama, looking up and down. She can’t find her anywhere!',
  '{name} remembers something special. “Every zebra’s stripes are different, like a fingerprint! Your mama knows yours.” So they wash Zuri in the river, until her stripes shine.',
  'Mama turns around, sees Zuri’s stripes and knows them in one second. “There you are, my Zuri!” She nuzzles her close. “Those are the most special stripes in the world.”',
  'Now Zuri loves her stripes. She swishes her tail proudly. Then Leo the leopard strolls past. He has painted black and white stripes all over himself!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On the wide, sunny savanna, where the grass is golden and the sky goes on forever, {name}, Lumi the fox and Dream the bunny meet Zuri, a little zebra with a fluffy mane and a swishy tail.',
  'Zuri watches Leo the leopard lazing on a branch. “I wish I had spots like him,” she sighs. “Stripes are so boring. Every single zebra has them.”',
  'So {name} mixes some mud in a coconut shell and helps paint big round spots all over Zuri’s stripes. Dot, dot, dot! Zuri twirls around and around. “Look at me! I’m spotty!”',
  'Then Zuri sees a giraffe nibbling leaves from the very top of a tree. “Ooh, I want a long neck too!” So she climbs onto a pair of tall wooden stilts. Wobble, wobble, wobble!',
  'Then she sees an elephant spraying water over its back. “And I want a trunk!” Dream finds a long garden hose, and Zuri wears it on her nose. Toot, toot! Splash!',
  'Now Zuri is spotty and wobbly and very tall, with a hose for a trunk. The other animals stare. “What on earth is that?” they whisper behind their paws. Nobody knows who she is!',
  'Then it’s time for the zebra herd to cross the big river. They line up, nose to tail. “Where’s Zuri?” says her mama, looking up and down the line. She can’t find her anywhere!',
  '{name} remembers something special. “Every zebra’s stripes are different, like a fingerprint! No two are the same. Your mama knows yours.” So they wash Zuri in the river, until her stripes shine.',
  'Mama turns around, sees Zuri’s stripes and knows them in one second. “There you are, my Zuri!” She nuzzles her close. “Those are the most special stripes in the whole wide world.”',
  'Now Zuri loves her stripes, every single one. She swishes her tail proudly as they cross the river. Then Leo the leopard strolls past. He has painted black and white stripes all over himself!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On the wide, sunny savanna, where the grass is golden and the sky goes on forever, {name}, Lumi the fox and Dream the bunny meet Zuri, a little zebra with a fluffy mane, a swishy tail and a very thoughtful face.',
  'Zuri watches Leo the leopard lazing on a branch, his spotty coat glowing in the sun. “I wish I had spots like him,” she sighs. “Stripes are so boring. Every single zebra has them. Nobody even notices mine.”',
  'So {name} mixes some mud in a coconut shell and helps paint big round spots all over Zuri’s stripes. Dot, dot, dot, dot! Zuri twirls around and around, admiring herself in a puddle. “Look at me! I’m spotty!”',
  'Then Zuri sees a giraffe nibbling leaves from the very top of an acacia tree. “Ooh, I want a long neck too!” So she climbs up onto a pair of tall wooden stilts. Wobble, wobble, wobble, whoa!',
  'Then she sees an elephant spraying cool water over its back. “And I want a trunk!” Dream finds a long green garden hose, and Zuri wears it on her nose. Toot, toot! Splash! Everyone gets wet.',
  'Now Zuri is spotty and wobbly and very tall, with a hose for a trunk. The other animals stare and stare. “What on earth is that?” they whisper behind their paws. “A spotty giraffe-elephant on stilts?” Nobody knows who she is!',
  'Then it’s time for the zebra herd to cross the big river. They line up, nose to tail, swishing away flies. “Where’s Zuri?” says her mama, looking anxiously up and down the line. She can’t find her anywhere!',
  '{name} remembers something special. “Every zebra’s stripes are different, like a fingerprint! No two in the world are the same. That’s how your mama knows you.” So they wash Zuri in the river, scrubbing gently, until her stripes shine.',
  'Mama turns around, sees Zuri’s stripes and knows them in one single second. “There you are, my Zuri!” She nuzzles her close. “I’d know those stripes anywhere. They’re the most special stripes in the whole wide world.”',
  'Now Zuri loves her stripes, every single one of them. She swishes her tail proudly as the herd splashes across the river. Then Leo the leopard strolls past on the bank. He has painted black and white stripes all over himself!',
];

export default {
  id: 'zebra-who-wanted-spots',
  title: 'The Zebra Who Wanted Spots',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'Zuri the zebra thinks stripes are boring. So she paints on spots, wobbles on stilts like a giraffe and wears a hose for a trunk, until nobody, not even her mama, knows who she is!',
  lesson: 'Being yourself is special, and the people who love you know you best.',
  artStyle:
    'Sunny, funny picture-book art in warm watercolor and gouache with bold patterns and big savanna skies: golden grass and flat-topped acacia trees, a sweet little zebra with a fluffy mane covered in painted mud spots, wobbling on tall wooden stilts and wearing a green garden hose as a trunk, curious animals staring, a zebra herd lined up nose to tail at a wide river, a mama zebra nuzzling her baby, a leopard with painted stripes. Golden yellows, earthy browns, river blues and crisp black and white. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Playful, warm and clear.',
  scenes: [
    'A golden savanna; the child, Lumi the orange fox and Dream the white bunny meeting a little zebra.',
    'Zuri gazing at a spotty leopard lazing on a branch.',
    'The child painting mud spots on Zuri; Zuri twirling by a puddle.',
    'Zuri wobbling on tall stilts beside a giraffe at an acacia tree.',
    'Zuri wearing a garden hose as a trunk, splashing; an elephant watching.',
    'Spotty, wobbly Zuri with a hose trunk; animals whispering, puzzled.',
    'A zebra herd lined up at a wide river; Zuri’s mama searching.',
    'The child and friends washing Zuri in the river until her stripes shine.',
    'Mama zebra nuzzling Zuri close.',
    'Zuri swishing proudly across the river; a leopard with painted stripes on the bank.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What color spots should {name} add next: sunny yellow, or berry purple?',
      options: [
        {
          icon: '🌼',
          label: 'Sunny yellow',
          line: '{name} adds sunny yellow spots with flower paint. Zuri giggles. But she still wants more.',
        },
        {
          icon: '🫐',
          label: 'Berry purple',
          line: '{name} adds berry purple spots with squished berries. Zuri giggles. But she still wants more.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} say to the staring animals: “It’s Zuri!” or “Guess who this is!”?',
      options: [
        {
          icon: '🦓',
          label: 'It’s Zuri!',
          line: '“It’s Zuri!” says {name}. But nobody believes it, because Zuri looks so silly.',
        },
        {
          icon: '❓',
          label: 'Guess who!',
          line: '“Guess who this is!” says {name}. Nobody can guess.',
        },
      ],
    },
  ],
} satisfies StarterStory;
