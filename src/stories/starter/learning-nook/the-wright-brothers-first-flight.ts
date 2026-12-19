import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about the first airplane flight, guided by Sparky the
// dragon, who tells tall tales, lands with a PLOMP and gets star hiccups when
// he is excited: as boys, Wilbur and Orville Wright were given a little toy
// helicopter; they ran a bicycle shop in Dayton, Ohio; they watched birds and
// learned to twist the wing tips to steer; they tested kites and gliders on
// the windy sand dunes of Kitty Hawk, North Carolina; they built a small wind
// tunnel and tested about 200 tiny wing shapes; with their mechanic Charlie
// Taylor they built a light engine and their own propellers; a coin toss
// decided who went first; on 17 December 1903 Orville flew for 12 seconds and
// 120 feet, and that day Wilbur flew 59 seconds; their 1903 Flyer is in the
// Smithsonian, and small pieces of it went to the Moon and to Mars.
//
// Facts checked against: Smithsonian National Air and Space Museum, "The
// Wright Brothers: The Invention of the Aerial Age"; National Park Service,
// Wright Brothers National Memorial; NASA, "Ingenuity carries a piece of the
// Wright Flyer"; Britannica, "Wright brothers."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'PLOMP! Hi, {name}! I’m Sparky!',
  'A little toy! Whirr!',
  'Bikes, bikes, bikes!',
  'Look at the birds!',
  'Windy sand! Whoosh!',
  'Lots of little wings!',
  'Build, build, build!',
  'Who goes first?',
  'Up, up! They fly!',
  'Bye-bye, plane! Bye, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'PLOMP! It’s me, Sparky the dragon! Hi, {name}! Dragons invented flying, you know. Hic! Well, maybe not. How did people learn to fly?',
  'Two brothers, Wilbur and Orville Wright, got a little toy that whirred up into the air. They loved it!',
  'When they grew up, they fixed and built bicycles in their own shop.',
  'They watched birds tip their wings to turn. Could people do that too?',
  'They took gliders to a windy beach with soft sand dunes. Whoosh! Bump! Try again!',
  'They made a box with a fan and tested lots of tiny wings to find the best one.',
  'They built a light engine and two long propellers. They named their plane the Flyer.',
  'Who should fly first? They tossed a coin to decide!',
  'On a cold, windy day, Orville flew for 12 seconds. People could fly!',
  'Now planes take families all over the world. Hic! Star hiccups! Bye, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'PLOMP! It’s me, Sparky the dragon, with a crash landing! Hi, {name}! Dragons invented flying, you know. Hic! Well, maybe not. Dragons are pretend. So how did real people learn to fly? Let’s find out!',
  'Long ago, two brothers named Wilbur and Orville Wright got a little toy from their dad. It had a spinning top and a rubber band. Whirr! It flew up to the ceiling. They called it the bat!',
  'When they grew up, Wilbur and Orville opened a bicycle shop in Dayton, Ohio. They fixed bikes and built their own. Bikes taught them a lot about balance.',
  'They watched birds very closely. Birds tip the ends of their wings to turn and balance. The brothers tried it on a big kite. It worked!',
  'Then they built gliders, which are planes with no engine. They took them to Kitty Hawk, a beach with strong wind and soft sand dunes. Whoosh! Bump! Lots of tries.',
  'The gliders didn’t lift enough, so the brothers made a little wind tunnel, a box with a fan. They tested about 200 tiny wings to find the best shape!',
  'With their helper Charlie Taylor, they built a light engine and two long propellers. Their new plane was called the Flyer.',
  'Who should fly first? They tossed a coin. Wilbur won, but the Flyer dipped into the sand. A small fix, and it was Orville’s turn!',
  'On 17 December 1903, on a cold, windy morning, Orville flew for 12 seconds! It was the first powered airplane flight ever. Later, Wilbur flew for almost a whole minute!',
  'Today, planes take families all over the world. And a tiny piece of the Flyer has even been to the Moon! Hic! Star hiccups! People learned to fly by trying again and again, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'PLOMP! It’s me, Sparky the dragon, with another crash landing! Hi, {name}! Dragons invented flying, you know. A thousand years ago, I taught the eagles. Hic! Okay, that’s a tall tale. Dragons are pretend. So how did real people learn to fly? Let’s zoom back in time and find out!',
  'Long ago, two brothers named Wilbur and Orville Wright got a little toy from their dad. It was made of cork, bamboo, paper and a rubber band. Wind it up, let go, and whirr! It flew up to the ceiling. They called it the bat, and they built more of their own.',
  'When they grew up, Wilbur and Orville opened a bicycle shop in Dayton, Ohio. They fixed bikes, built their own, and saved their money for a big dream. Riding a bike taught them that balance and steering matter more than anything.',
  'They watched birds very closely. Birds twist the tips of their wings to turn and stay balanced. Wilbur twisted an empty box in his hands and had an idea! The brothers built a big kite with wings that could twist. It worked!',
  'Next, they built gliders, big planes with no engine. They took them to Kitty Hawk, North Carolina, a beach with strong, steady wind and soft sand dunes for bumpy landings. Whoosh! Bump! Try again!',
  'The gliders didn’t lift as much as the old books said they would. So the brothers built a little wind tunnel, a long box with a fan blowing through it, and tested about 200 tiny metal wings. Now they knew which shapes worked best!',
  'With their mechanic, Charlie Taylor, they built an engine light enough to fly. They carved two long wooden propellers to pull the plane through the air. Their new plane was called the Flyer.',
  'Who should fly first? They tossed a coin. Wilbur won! But the Flyer climbed too steeply and dipped into the sand. After a small fix, it was Orville’s turn.',
  'On 17 December 1903, on a cold, windy morning, Orville lay on the wing and flew for 12 seconds, about as far as a few school buses parked in a row. It was the first powered airplane flight ever! Later that day, Wilbur flew for almost a whole minute!',
  'Today, planes carry families all over the world. The Flyer sits in a museum, and tiny pieces of it have been to the Moon and even to Mars! Hic! Star hiccups! People didn’t learn to fly by magic, {name}. They learned by trying, testing and trying again.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'PLOMP! It’s me, Sparky the dragon, with another crash landing! Hi, {name}! Dragons invented flying, you know. A thousand years ago, I taught the eagles everything. Hic! Okay, that’s a tall tale. Dragons are pretend, and even my landings need work. So how did real people learn to fly? Let’s zoom back in time and find out!',
  'In 1878, two brothers named Wilbur and Orville Wright got a little toy from their dad. It was made of cork, bamboo, paper and a rubber band. Wind it up, let go, and whirr! It flew up to the ceiling. They called it the bat, and when it broke, they built their own.',
  'When they grew up, Wilbur and Orville opened a bicycle shop in Dayton, Ohio. They fixed bikes, built their own, and saved their money for a big dream. Riding a bike taught them that balance and steering matter just as much as speed. A flying machine would need both.',
  'They watched birds very closely. Birds twist the tips of their wings to turn and stay balanced in the wind. One day, Wilbur twisted an empty cardboard box in his hands and had an idea! The brothers built a big kite with wings that could twist. They called it wing warping, and it worked!',
  'Next, they built gliders, big planes with no engine that ride the wind. They took them to Kitty Hawk, North Carolina, a faraway beach with strong, steady wind and soft sand dunes for bumpy landings. Whoosh! Bump! They camped in a little shed and tried again and again.',
  'The gliders didn’t lift as much as the old books said they would. So the brothers built a little wind tunnel, a long box with a fan blowing through it, and tested about 200 tiny metal wings of different shapes. Now they had their own careful numbers, and knew which shapes worked best!',
  'No company could sell them an engine that was light enough. So, with their mechanic, Charlie Taylor, they built their own! They also carved two long wooden propellers, which spin like twisty wings to pull the plane through the air. Their new plane was called the Flyer.',
  'Who should fly first? They tossed a coin. Wilbur won! But on his try, the Flyer climbed too steeply, slowed down and dipped into the sand. Nobody was hurt, and after a few days of small fixes, it was Orville’s turn.',
  'On 17 December 1903, on a cold, windy morning, Orville lay on the wing and flew for 12 seconds and about 120 feet, about as far as a few school buses parked in a row. Wilbur ran alongside. It was the first powered airplane flight ever! They took turns, and the last flight that day, by Wilbur, lasted almost a whole minute!',
  'Today, planes carry families all over the world, every single day. The Flyer sits in a museum in Washington, and tiny pieces of it have travelled to the Moon and even to Mars! Hic! Star hiccups! People didn’t learn to fly by magic, {name}. They learned by watching, testing and trying again.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'PLOMP! It’s me, Sparky the dragon, with another crash landing! Hi, {name}! Dragons invented flying, you know. A thousand years ago, I taught the eagles everything they know. Hic! Okay, that’s a tall tale. Dragons are pretend, and even my landings need work. People dreamed of flying for thousands of years. So how did they finally do it? Let’s zoom back in time and find out!',
  'In 1878, two brothers named Wilbur and Orville Wright got a little toy from their dad, a bishop who travelled a lot. It was made of cork, bamboo, paper and a twisted rubber band. Wind it up, let go, and whirr! It flew up to the ceiling. They called it the bat, and when it broke, they built their own, bigger and bigger.',
  'When they grew up, Wilbur and Orville opened a bicycle shop in Dayton, Ohio. They fixed bikes, designed and built their own, and saved their money for a big dream. Riding a bike taught them that balance and steering matter just as much as speed. A flying machine would need all three: wings to lift, an engine to push, and a way to steer.',
  'They watched birds very closely. Birds twist the tips of their wings to turn and stay balanced in gusty wind. One day, Wilbur twisted an empty cardboard box in his hands and had an idea! In 1899, the brothers built a big kite with wings that could twist. They called it wing warping, and it worked!',
  'Next, they built gliders, big planes with no engine that ride the wind. They asked the weather service where the wind was strong and steady, and picked Kitty Hawk, North Carolina, a faraway beach with soft sand dunes for bumpy landings. Whoosh! Bump! For three years, they camped in a little shed and tried again and again.',
  'The gliders didn’t lift as much as the old books said they would. So instead of giving up, the brothers built a little wind tunnel, a long box with a fan blowing through it, and tested about 200 tiny metal wings of different shapes. Now they had their own careful numbers, and their next glider soared much better!',
  'No company could sell them an engine that was light and strong enough. So, with their mechanic, Charlie Taylor, they built their own in about six weeks! They also worked out that propellers are really spinning wings, and carved two long wooden ones to pull the plane through the air. Their new plane was called the Flyer.',
  'Who should fly first? They tossed a coin. Wilbur won! But on his try, on 14 December, the Flyer climbed too steeply, slowed down and dipped into the sand. Nobody was hurt, and after a few days of small fixes, it was Orville’s turn.',
  'On 17 December 1903, on a cold, windy morning, Orville lay on the wing and flew for 12 seconds and about 120 feet, about as far as a few school buses parked in a row. Wilbur ran alongside, and a helper took a famous photo. It was the first powered, steerable airplane flight ever! They took turns, and the last flight that day, by Wilbur, lasted 59 seconds!',
  'Today, planes carry families all over the world, every single day. The Flyer sits in a museum in Washington, and tiny pieces of it have travelled to the Moon with astronauts, and even to Mars on a little helicopter. Hic! Star hiccups! People didn’t learn to fly by magic, {name}. They learned by watching, testing, keeping careful notes and trying again.',
];

export default {
  id: 'the-wright-brothers-first-flight',
  title: 'The Wright Brothers’ First Flight',
  mood: 'daytime',
  genre: 'learnInventions',
  blurb:
    'Sparky the dragon brags that dragons invented flying, then crash-lands with {name} into the true story of Wilbur and Orville Wright: a whirring toy, a bicycle shop, twisting wings like birds, windy Kitty Hawk, 200 tiny test wings, a coin toss and the first 12-second flight in 1903.',
  lesson:
    'True facts: Wilbur and Orville Wright were given a toy helicopter as boys (1878); they ran a bicycle shop in Dayton, Ohio; they copied how birds twist their wing tips (wing warping), first on a kite in 1899; they tested gliders at Kitty Hawk, North Carolina; they built a wind tunnel and tested about 200 wing shapes; with mechanic Charlie Taylor they built a light engine and designed their own propellers; a coin toss let Wilbur try first on 14 December 1903; on 17 December 1903 Orville flew 12 seconds and 120 feet, and Wilbur later flew 59 seconds; the 1903 Flyer is in the Smithsonian, and pieces of it went to the Moon (Apollo 11) and Mars (Ingenuity).',
  artStyle:
    'Breezy, sunny history-of-inventions picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a sky-and-sand palette: open sky blue, dune sand, canvas cream, spruce-wood brown and bicycle red, with a little kite-string border. Sparky is a round green dragon with iridescent wings, a crooked grin and a backpack; he lands PLOMP in rainbow smoke and glitter, and tiny gold stars pop out when he hiccups. The pages show a toy helicopter whirring up to a ceiling, the Wright bicycle shop with bikes and tools, birds twisting their wing tips over a field, a big twisting kite, a glider over sand dunes at Kitty Hawk, a wind-tunnel box with rows of tiny metal wings, a light engine and two long wooden propellers, a coin spinning in the air, the Flyer lifting off the sand with Wilbur running alongside, and a modern plane high over clouds. Peaceful.',
  scenes: [
    'Sparky the dragon crash-landing PLOMP in rainbow smoke on a grassy hill, puffing out his chest, the child laughing beside him.',
    'Two young brothers long ago watching a little toy helicopter of cork, bamboo and paper whirr up to the ceiling.',
    'The Wright bicycle shop in Dayton: shiny bicycles, tools and wheels, the grown-up brothers working.',
    'Birds twisting the tips of their wings over a field; a big box kite with twisting wings flying on a string.',
    'A glider sailing over soft sand dunes at windy Kitty Hawk, a little wooden shed nearby.',
    'A long wind-tunnel box with a fan, and rows of tiny metal test wings laid out on a workbench.',
    'A light engine and two long carved wooden propellers being fitted onto the Flyer in the shed.',
    'A coin spinning high in the air between the two brothers beside the Flyer on its wooden rail.',
    'The Flyer lifting off the sand on a cold, windy morning, one brother lying on the wing, the other running alongside.',
    'A modern plane flying high above fluffy clouds; Sparky hiccuping tiny gold stars and waving with the child.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'In the wind tunnel, which tiny wing should {name} test: a long, thin wing, or a short, fat wing?',
      options: [
        {
          icon: '🪽',
          label: 'Long and thin',
          line: '{name} tests the long, thin wing. Whoosh! It lifts best, so the brothers use that shape for the Flyer.',
        },
        {
          icon: '🥞',
          label: 'Short and fat',
          line: '{name} tests the short, fat wing. It wobbles! So the brothers pick long, thin wings for the Flyer.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'If {name} could fly on a plane today, where should {name} go: to visit family far away, or to a sunny beach?',
      options: [
        {
          icon: '👵',
          label: 'Visit family',
          line: '{name} imagines a plane ride to visit family far away, with big hugs at the airport.',
        },
        {
          icon: '🏖️',
          label: 'Sunny beach',
          line: '{name} imagines a plane ride to a sunny beach, with sandcastles waiting.',
        },
      ],
    },
  ],
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'oops-to-wow', 'you-can-be'],
} satisfies StarterStory;
