import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hero School! Test day!',
  'Zip is fast. Zoom!',
  'Catch the balloons!',
  '“Ha! Only one!” says Zip.',
  'Splat! Zip slips in jelly.',
  '{name} helps Zip up.',
  'Uh-oh! Sparky is stuck!',
  'Zoom! Too fast, Zip!',
  'Slow and gentle. Shh.',
  'Jump, Sparky! Got you!',
  '“Sorry,” says Zip. Hug!',
  'New capes! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s test day at Hero School. If {name} and Lumi pass the tests, they will get their first capes!',
  'Zip the squirrel is the fastest. “I’ll win all by myself!” he says.',
  'The first test is to catch the balloons that blew away. Zip grabs ten all for himself. {name} gets just one, and stops to help a little kid.',
  '“Ha! You only got one,” laughs Zip. That hurts. {name} feels very small.',
  'The next test is to cross a river made of jelly. It is very wobbly! Zip runs across all alone. He slips and goes splat!',
  '{name} could go past him. But {name} stops and holds out a hand. “I don’t need help,” grumbles Zip. Then he takes it.',
  'For the last test, they must save Sparky, the baby dragon. Sparky is stuck at the top of the flagpole and is too scared to come down!',
  'Zip zooms up very fast. That scares Sparky even more, so Sparky climbs higher. Oh no!',
  '“Let’s do it together,” says {name}. {name} climbs slowly and talks softly, so Sparky feels calm. Zip runs fast to get Sparky’s blanket.',
  'Everyone holds the blanket out flat under the flagpole. Sparky jumps. Boing! The blanket catches Sparky. Safe!',
  '“The real test was to work together,” says the teacher. “And you did!” Zip looks at {name}. “I’m sorry I laughed at you.”',
  'Everyone gets a cape, and Zip and {name} are now best friends.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s the big test day at Star City Hero School. If {name} and Lumi the fox pass, they get their very first capes!',
  'Zip the squirrel is the fastest kid in school. “I don’t need anybody,” he brags. “I’ll win all by myself!”',
  'First test: catch the runaway balloons. Zip zooms and grabs ten. {name} stops to help a little kid catch hers.',
  '“Ha! You only got one balloon,” laughs Zip. {name}’s cheeks feel hot, and {name} feels very small.',
  'Next test: cross the wobbly Jelly River. Zip races ahead all alone, slips, and SPLAT! He’s covered in jelly.',
  '{name} holds out a hand. Zip grumbles, “I don’t need help.” Then he sighs, and takes it.',
  'Last test: Sparky, the school’s baby dragon, is stuck at the top of the flagpole, crying little puffs of smoke! Somebody has to get Sparky down.',
  'Zip zooms up so fast that Sparky gets scared and climbs even higher. “Oh no,” says Zip. “Too fast!”',
  '{name} has an idea. “Let’s do it together!” Zip races to fetch Sparky’s blanket, while {name} climbs up slowly, talking softly to keep Sparky calm.',
  'Everyone holds the blanket tight at the bottom. “Jump, Sparky!” Boing! Sparky lands safe and snug.',
  'Captain Hoot the teacher smiles. “The real test was teamwork.” Zip turns to {name}. “I’m sorry I laughed.”',
  'Everyone gets a shiny new cape. Now Zip uses his speed to help others, and {name} is his best friend.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s the biggest day of the year at Star City Hero School: Test Day! If {name} and Lumi the fox pass all three tests, they get their very first real capes.',
  'Zip the squirrel is the fastest kid in the whole school, and he knows it. “I don’t need a team,” he brags, polishing his goggles. “I’ll win all by myself!”',
  'Test one: catch the runaway balloons! Zip zooms around and grabs ten at once. But {name} stops to help a little kid who is crying for her lost pink balloon.',
  '“Ha! You only got one balloon,” laughs Zip, and a few kids giggle. {name}’s cheeks go hot, and {name} feels very, very small.',
  'Test two: cross the wobbly Jelly River. Zip races ahead all alone, leaping from blob to blob, until he slips. SPLAT! He’s covered from ears to tail in green jelly.',
  '{name} holds out a hand. “Here, I’ll help you.” Zip grumbles, “I don’t need help.” Then he looks at all the jelly, sighs, and takes it.',
  'Test three is a real emergency! Sparky, the school’s baby dragon, has climbed to the top of the flagpole, and now he’s stuck, crying little puffs of worried smoke.',
  'Zip zooms up the pole in a flash. But he’s so fast and so loud that Sparky gets scared and scrambles even higher. “Oh no,” says Zip. “I went too fast!”',
  '{name} has an idea. “Zip, you’re the fastest. Can you get Sparky’s favorite blanket?” Zip zooms off, while {name} climbs up slowly, talking in a soft, calm voice.',
  'Everyone in the class holds the blanket tight at the bottom of the pole, like a trampoline. “Jump, Sparky!” Boing! Sparky lands safe and snug, and licks everyone’s faces.',
  'Captain Hoot the teacher smiles. “The real test today was teamwork.” Zip looks at his feet, then at {name}. “I’m sorry I laughed at you. You were the real hero.”',
  'Everyone gets a shiny new cape. Now Zip uses his super speed to help others, not just to win. And {name} and Zip are best friends, the fastest and the kindest team in school.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s the biggest day of the year at Star City Hero School: Test Day! If {name} and Lumi the fox pass all three tests, they get their very first real capes, with their names stitched in gold.',
  'Zip the squirrel is the fastest kid in the whole school, and he knows it. “I don’t need a team,” he brags, polishing his racing goggles. “I’ll win all by myself, easy peasy!”',
  'Test one: catch the runaway balloons! Zip zooms around in a blur and grabs ten at once. But {name} stops to help a little kid who is crying for her lost pink balloon.',
  '“Ha! You only got one balloon,” laughs Zip, and a few kids giggle along. {name}’s cheeks go hot, and for a moment, {name} feels very, very small.',
  'Test two: cross the wobbly Jelly River. Zip races ahead all alone, leaping from blob to wobbly blob, until he slips. SPLAT! He’s covered from ears to tail in sticky green jelly.',
  '{name} holds out a hand. “Here, I’ll help you.” Zip grumbles, “I don’t need help.” Then he looks at all the jelly dripping off his nose, sighs, and takes it.',
  'Test three is a real emergency! Sparky, the school’s baby dragon, has climbed right to the top of the flagpole, and now he’s stuck, crying little puffs of worried grey smoke.',
  'Zip zooms up the pole in a flash. But he’s so fast and so loud that Sparky gets scared and scrambles even higher, clinging to the flag. “Oh no,” says Zip. “I went too fast!”',
  '{name} has an idea. “Zip, you’re the fastest. Can you get Sparky’s favorite blanket?” Zip zooms off, while {name} climbs up slowly, step by step, talking in a soft, calm voice.',
  'Everyone in the class holds the blanket tight at the bottom of the pole, like a big trampoline. “Jump, Sparky!” Boing! Sparky lands safe and snug, and licks everyone’s faces.',
  'Captain Hoot the teacher smiles a big, feathery smile. “The real test today was teamwork.” Zip looks at his feet, then at {name}. “I’m sorry I laughed at you. You were the real hero.”',
  'Everyone gets a shiny new cape. Now Zip uses his super speed to help others, not just to win. And {name} and Zip are best friends, the fastest and the kindest team in the whole school.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s the biggest day of the year at Star City Hero School: Test Day! If {name} and Lumi the fox pass all three tests, they get their very first real capes, with their names stitched in shimmering gold.',
  'Zip the squirrel is the fastest kid in the whole school, and he knows it. “I don’t need a team,” he brags, polishing his racing goggles until they shine. “I’ll win all by myself, easy peasy!”',
  'Test one: catch the runaway balloons! Zip zooms around in a blur and grabs ten at once. But {name} stops to help a little kid who is crying for her lost pink balloon, which has floated into a tree.',
  '“Ha! You only got one balloon,” laughs Zip, and a few kids giggle along with him. {name}’s cheeks go hot, and for a moment, {name} feels very, very small.',
  'Test two: cross the wobbly Jelly River. Zip races ahead all alone, leaping from blob to wobbly blob, until he slips. SPLAT! He’s covered from ears to tail in sticky, lime-flavored jelly.',
  '{name} holds out a hand. “Here, I’ll help you.” Zip grumbles, “I don’t need help.” Then he looks at all the jelly dripping off the end of his nose, sighs a big sigh, and takes it.',
  'Test three is a real emergency! Sparky, the school’s baby dragon, has climbed right to the top of the flagpole, and now he’s stuck, crying little puffs of worried grey smoke into the sky.',
  'Zip zooms up the pole in a flash. But he’s so fast and so loud that Sparky gets scared and scrambles even higher, clinging to the very tip of the flag. “Oh no,” says Zip. “I went too fast!”',
  '{name} has an idea. “Zip, you’re the fastest kid I know. Can you get Sparky’s favorite blanket?” Zip zooms off, while {name} climbs up slowly, step by step, talking in a soft, calm voice.',
  'Everyone in the class holds the blanket tight at the bottom of the pole, like a big, soft trampoline. “Jump, Sparky!” Boing! Sparky lands safe and snug, and licks everyone’s faces with his warm, ticklish tongue.',
  'Captain Hoot the teacher smiles a big, feathery smile. “The real test today was teamwork.” Zip looks at his feet, then at {name}. “I’m sorry I laughed at you. You were the real hero all along.”',
  'Everyone gets a shiny new cape. Now Zip uses his super speed to help others, not just to win. And {name} and Zip are best friends, the fastest and the kindest team in the whole of Hero School.',
];

export default {
  id: 'hero-school-test-day',
  title: 'Hero School Test Day',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'It’s Test Day at Hero School, and speedy Zip wants to win alone, until a baby dragon gets stuck on the flagpole and {name} shows what real heroes do.',
  lesson: 'Real heroes help others and work as a team; being kind matters more than being first.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a friendly Hero School with round towers and star flags under a purple sky, kids in practice capes, runaway rainbow balloons, a wobbly lime-green Jelly River, a tall flagpole, a tiny round baby dragon, motion lines and sparkles, warm and joyful, never scary. Lumi is a small orange fox with a softly glowing tail and a tiny cape. Zip is a skinny red squirrel with racing goggles. The child wears a practice cape.',
  scenes: [
    'Star City Hero School on Test Day; the child and Lumi in practice capes; shiny capes waiting on a stand.',
    'Zip the squirrel in racing goggles, bragging with his chest puffed out.',
    'Zip zooming with ten balloons; the child helping a little kid reach her pink balloon.',
    'Zip laughing; the child looking small.',
    'Zip slipping off a wobbly green jelly blob in the Jelly River. SPLAT!',
    'The child holding out a hand to jelly-covered Zip.',
    'Sparky the baby dragon stuck at the top of the flagpole, puffing worried smoke.',
    'Zip zooming up the pole; Sparky climbing higher in fright.',
    'Zip racing off for a blanket; the child climbing slowly, talking softly.',
    'The class holding a blanket like a trampoline; Sparky bouncing safely into it.',
    'Captain Hoot the owl teacher smiling; Zip saying sorry to the child.',
    'Everyone in new capes; Zip and the child high-fiving; Sparky flying happily overhead.',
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
      ask: 'What should {name} wear for Test Day: lucky red sneakers, or a cape covered in stars?',
      options: [
        {
          icon: '👟',
          label: 'Lucky sneakers',
          line: '{name} laces up lucky red sneakers. Squeak, squeak! Ready to go.',
        },
        {
          icon: '⭐',
          label: 'Star cape',
          line: '{name} ties on a practice cape covered in stars. Swish! Ready to go.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help scared little Sparky feel calm: hum a quiet song, or blow soft bubbles?',
      options: [
        {
          icon: '🎵',
          label: 'Hum a song',
          line: '{name} hums a quiet, gentle song up at Sparky. Sparky’s smoke puffs get smaller.',
        },
        {
          icon: '🫧',
          label: 'Blow bubbles',
          line: '{name} blows soft, shiny bubbles up to Sparky. Sparky stops crying to watch them.',
        },
      ],
    },
  ],
} satisfies StarterStory;
