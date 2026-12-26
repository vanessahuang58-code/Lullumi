import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Morning, Herbert!”',
  '“What if…?” Twist!',
  'A knot! Oh no!',
  'Breathe. One, two, three!',
  'Splash! Oven! Brown!',
  'Bonk! Twist! Breathe.',
  'So many breads!',
  '{name} sings too.',
  '“A perfect knot!”',
  'Best Twist!',
  'Bubble, bubble, Herbert!',
  '“I’m not stuck yet!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'In a little German bakery, Oma Hilde says, “Good morning, Herbert!” to her bread dough.',
  'Brezi the pretzel worries. “What if I’m too twisty?” Every worry twists him tighter.',
  'Soon Brezi is one big knot. “I’m stuck!” he cries. {name} has an idea.',
  '“When I’m in a knot, I take a breath. I count my loops. I’m not stuck yet!”',
  'Splash, a quick bath! Into the oven! Out comes Brezi, shiny and brown.',
  'Bonk! Luna’s big tail bumps the tray. Twist! Brezi sings his song.',
  'In the market square are breads of every shape. They look so straight.',
  '{name} and Luna sing with Brezi. “I count my loops. I’m not stuck yet!”',
  'The judge picks up Brezi. “A perfect knot! That’s what pretzels are for!”',
  'Brezi wins a blue ribbon: Best Twist!',
  'Oma Hilde tells Herbert. Herbert bubbles. Bloop!',
  'Now Brezi teaches the knot song to every nervous bread.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Over a little bakery in a German town hangs a golden pretzel sign. Inside, Oma Hilde says, “Good morning, Herbert!” Herbert is her bubbly bread dough.',
  'Tomorrow is the Bread Show. Brezi the pretzel worries. “What if I’m too salty? What if I’m too twisty?” Every what-if twists him a little tighter.',
  'Soon Brezi is one big, tangled knot. He can’t even find his own loops. “I’m stuck!” he cries. {name} sits down beside him.',
  '“Let’s make a song,” says {name}. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!” Brezi untwists.',
  'Next morning, Brezi gets a quick dip in a special bath, then goes into the hot oven. He comes out shiny and brown, with salt like snow.',
  'Luna carries the tray to the market. But her big tail swishes and bonks a crate. Twist! Brezi breathes. “I count my loops. I’m not stuck yet!”',
  'The market square is full of bread: dark round loaves, seedy rolls, a braided loaf as long as a bench. They all look so neat and straight.',
  '“They’re so straight, and I’m so twisty,” whispers Brezi. So {name} and Luna sing with him. “When I’m in a knot, I take a breath…”',
  'The judge looks at every bread. Then she picks up Brezi and smiles. “A perfect knot! Twisty is exactly what a pretzel is for.”',
  'Brezi wins a blue ribbon that says Best Twist. He is so proud, he does not twist at all. Well, maybe a little.',
  'Back at the bakery, Oma Hilde tells Herbert the news. Herbert bubbles. Bloop. “He’s very proud,” says Oma Hilde.',
  'Now, whenever a bread roll gets nervous, Brezi teaches it his song. “When I’m in a knot, I take a breath. I count my loops. I’m not stuck yet!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Over a little bakery in a German town hangs a golden pretzel sign, the bakers’ sign. Inside, Oma Hilde ties on her apron and says, “Good morning, Herbert!” Herbert is her bubbly bread dough. She asks his opinion about everything.',
  'Tomorrow is the Bread Show in the market square. Brezi the pretzel worries. “What if I’m too salty? What if I’m too brown? What if I’m too twisty?” And every what-if twists him a little tighter.',
  'Soon Brezi is one big, tangled knot, all arms and no holes. He can’t even find his own loops. “I’m stuck!” he cries. {name} sits down on the floury table beside him.',
  '“Let’s make a song,” says {name}. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!” Brezi breathes in slowly, counts, and untwists, loop by loop.',
  'Next morning, Brezi gets a quick dip in a special bath that pretzels need, then slides into the hot oven. Out he comes, shiny and brown, with big flakes of salt like snow on top.',
  'Luna the wolf pup carries the tray to the market. But Luna is very fluffy, and her tail is very swishy. Bonk! It knocks a crate. Twist! Brezi breathes. “I count my loops. I’m not stuck yet!”',
  'The market square is full of bread, all around the tall striped pole: dark round rye loaves, seedy rolls, a braided loaf as long as a bench. They all look so neat and so straight.',
  '“They’re so straight, and I’m so twisty,” whispers Brezi, starting to knot. So {name} and Luna hold the tray steady and sing with him, softly. “When I’m in a knot, I take a breath…”',
  'The judge, a tall lady with tiny glasses, looks at every single bread. Then she picks up Brezi and smiles. “A perfect knot! Look at these loops. Twisty is exactly what a pretzel is for.”',
  'Brezi wins a blue ribbon that says Best Twist. He is so proud that he does not twist at all. Well, maybe one tiny wiggle. Luna wags so hard she knocks over another crate.',
  'Back at the bakery, Oma Hilde tells Herbert all the news. Herbert bubbles. Bloop. Bloop. “He says he always knew,” says Oma Hilde. {name} is not sure dough can say that.',
  'Now, whenever a bread roll gets nervous before the oven, Brezi teaches it his song. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Over a little bakery in a German town hangs a golden pretzel sign, the old sign of the bakers. Inside, Oma Hilde ties on her apron and says, “Good morning, Herbert!” Herbert is her bubbly bread dough, and she asks his opinion about everything, even the weather.',
  'Tomorrow is the Bread Show in the market square. Brezi the pretzel worries. “What if I’m too salty? What if I’m too brown? What if I’m too twisty? What if I sneeze?” And every what-if twists him a little tighter.',
  'Soon Brezi is one big, tangled knot, all arms and no holes, like a necklace left in a pocket. He can’t even find his own loops. “I’m stuck!” he cries. {name} sits down on the floury table beside him.',
  '“Let’s make a song,” says {name}. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!” Brezi breathes in slowly through his nose, counts, and untwists, loop by loop by loop.',
  'Next morning, Brezi gets a quick dip in a special bath that only pretzels need, then slides into the hot oven. Out he comes, shiny and brown as a chestnut, with big flakes of salt sparkling like snow on top.',
  'Luna the wolf pup carries the tray to the market. But Luna is very fluffy, and her tail is very swishy, and the bakery door is very small. Bonk! The tail knocks a crate. Twist! Brezi breathes. “I count my loops. I’m not stuck yet!”',
  'The market square is full of bread, all around the tall striped pole: dark round rye loaves, seedy rolls, a braided loaf as long as a bench, a bread shaped like a sun. They all look so neat and so straight.',
  '“They’re so straight, and I’m so twisty,” whispers Brezi, starting to knot up again. So {name} and Luna hold the tray steady and sing with him, softly, so only he can hear. “When I’m in a knot, I take a breath…”',
  'The judge, a tall lady with tiny glasses on a chain, looks at every single bread. Then she picks up Brezi and smiles. “A perfect knot! Look at these loops. Twisty is exactly what a pretzel is for.”',
  'Brezi wins a blue ribbon that says Best Twist. He is so proud that he does not twist at all. Well, maybe one tiny wiggle. Luna wags so hard that her tail knocks over another crate, and nobody minds.',
  'Back at the bakery, Oma Hilde tells Herbert all the news. Herbert bubbles. Bloop. Bloop. “He says he always knew,” says Oma Hilde, nodding. {name} is not at all sure that dough can say that, but Herbert does look pleased.',
  'Now, whenever a bread roll gets nervous before the oven, Brezi teaches it his song, and soon the whole shelf is humming. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Over a little bakery in a German town hangs a golden pretzel sign, the old sign that bakers have used for hundreds of years. Inside, Oma Hilde ties on her apron and says, “Good morning, Herbert!” Herbert is her bubbly bread dough, and she asks his opinion about everything, even the weather.',
  'Tomorrow is the Bread Show in the market square. Brezi the pretzel worries. “What if I’m too salty? What if I’m too brown? What if I’m too twisty? What if I sneeze in front of the judge?” And every what-if twists him a little tighter.',
  'Soon Brezi is one big, tangled knot, all arms and no holes, like a necklace left too long in a pocket. He can’t even find his own loops. “I’m stuck!” he cries. {name} sits down on the floury table beside him, very close.',
  '“Let’s make a song,” says {name}. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!” Brezi breathes in slowly through his nose, out through his mouth, counts, and untwists, loop by loop by loop.',
  'Next morning, Brezi gets a quick dip in a special bath that only pretzels need, the secret to their color, then slides into the hot oven. Out he comes, shiny and brown as a chestnut, with big flakes of salt sparkling like snow on top.',
  'Luna the wolf pup carries the tray to the market. But Luna is very fluffy, and her tail is very swishy, and the bakery door is very small. Bonk! The tail knocks a crate of apples. Twist! Brezi breathes. “I count my loops. I’m not stuck yet!”',
  'The market square is full of bread, set out on tables all around the tall striped pole: dark round rye loaves, seedy rolls, a braided loaf as long as a bench, a bread shaped like a sun. They all look so neat, so calm and so straight.',
  '“They’re so straight, and I’m so twisty,” whispers Brezi, starting to knot up all over again. So {name} and Luna hold the tray steady and sing with him, softly, so only he can hear. “When I’m in a knot, I take a breath. I count my loops…”',
  'The judge, a tall lady with tiny glasses on a beaded chain, looks at every single bread and writes in her notebook. Then she picks up Brezi and smiles. “A perfect knot! Look at these loops. Twisty is exactly what a pretzel is for.”',
  'Brezi wins a blue ribbon that says Best Twist. He is so proud that he does not twist at all. Well, maybe one tiny, happy wiggle. Luna wags so hard that her tail knocks over another crate, and this time nobody minds one bit.',
  'Back at the bakery, Oma Hilde tells Herbert all the news, every detail. Herbert bubbles. Bloop. Bloop. “He says he always knew,” says Oma Hilde, nodding seriously. {name} is not at all sure that dough can say that, but Herbert does look rather pleased.',
  'Now, whenever a bread roll gets nervous before the oven, Brezi teaches it his song, and soon the whole shelf is humming along, even the grumpy rye. “When I’m in a knot, I take a breath. I count my loops: one, two, three. I’m not stuck yet!”',
];

export default {
  id: 'pretzel-tied-in-knots',
  title: 'The Pretzel Who Was Tied in Knots',
  mood: 'daytime',
  genre: 'cultures',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'silly-food'],
  blurb:
    'Brezi the pretzel is so worried about the Bread Show that every “What if?” twists him into a tighter knot. {name} makes up a little song to untangle him, and on show day it turns out that twisty is exactly what a pretzel is for.',
  lesson: 'When worry ties you up, take a breath, count, and remember you’re not stuck.',
  artStyle:
    'Cozy, textured soft-pastel and colored-pencil art on warm brown paper, in toasty browns, cream, apple red and Bavarian blue and white: a half-timbered bakery with a golden pretzel sign over the door, wooden shelves of loaves, a big crock of bubbly dough with a calm face, a market square with a tall blue-and-white striped pole and tables of breads of every shape. Brezi is a glossy brown pretzel with three loops, salt flakes, worried eyebrows and arms that tangle when he frets. Oma Hilde is small and silver-haired in a checked apron; the judge is tall with tiny glasses on a beaded chain. Luna is a small grey wolf pup with a glowing gold star on her head and a fluffy, swishy tail. Warm, calm and gently funny, nothing scary.',
  scenes: [
    'A half-timbered bakery with a golden pretzel sign; Oma Hilde greeting her dough.',
    'Brezi worrying, his loops beginning to twist.',
    'Brezi tied in one big knot; {name} sitting beside him.',
    '{name} and Brezi breathing and counting loops together.',
    'Brezi coming out of the oven shiny brown with salt like snow.',
    'Luna’s big tail bonking a crate; Brezi twisting on the tray.',
    'The market square full of breads around a tall striped pole.',
    '{name} and Luna singing softly to Brezi.',
    'The judge with tiny glasses holding Brezi up, smiling.',
    'Brezi with a blue Best Twist ribbon; Luna wagging.',
    'Oma Hilde telling the bubbling dough the news.',
    'Brezi teaching the song to a shelf of nervous rolls.',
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
      ask: 'How should {name} help Brezi take a big breath?',
      options: [
        {
          icon: '🌸',
          label: 'Smell a flower',
          line: '“Smell a flower,” says {name}. In through the nose…',
        },
        {
          icon: '🎂',
          label: 'Blow out a candle',
          line: '“Blow out a candle,” says {name}. Out through the mouth…',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} help Brezi feel brave at the show?',
      options: [
        {
          icon: '🤝',
          label: 'Hold his loop',
          line: '{name} holds one of Brezi’s loops, gently.',
        },
        {
          icon: '😊',
          label: 'Give a big smile',
          line: '{name} gives Brezi the biggest, brightest smile.',
        },
      ],
    },
  ],
} satisfies StarterStory;
