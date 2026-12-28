import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pebble the dragon! Pop, pop!',
  'Light the lantern? Gulp!',
  'Puff! Bubbles!',
  'Grandpa floats! Wheee!',
  'Hic! Bubbles everywhere!',
  'Pebble is sad.',
  'Oh no! Rain!',
  'Fizzle! No fire!',
  '“A big bubble!” says {name}.',
  'BLOOP! No more rain!',
  'Lanterns glow! Ooh!',
  'Pebble! Hooray!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Pebble is a little purple dragon. Big dragons blow fire. Pebble blows bubbles! {name} thinks they are great.',
  'Tonight is the Lantern Festival. Lanterns are lit with fire. Grandpa Ember says, “Pebble, you will light the first one!” Gulp. Pebble can’t blow fire!',
  'Pebble tries to light a candle. He puffs. But only bubbles come out. Pop, pop, pop! The candle stays dark.',
  'He puffs harder. Out comes a huge bubble. It goes right around Grandpa Ember and lifts him up! “Put me down!”',
  'Pebble puffs so much that he gets hiccups. Hic! Bubble! Hic! Bubble! Now the cave is full of bubbles!',
  'Pebble sits on a rock. “I am the only dragon who can’t make fire.”',
  'That night, everyone comes to see the lanterns. Then, drip, drop, SPLASH! It starts to rain very hard!',
  'The big dragons blow fire to light the lanterns. Fizzle! The rain puts out every flame. No one can light them now.',
  '{name} thinks about Grandpa in the bubble. Nothing could get in! “Pebble! Blow a giant bubble over everyone, to keep us dry!”',
  'BLOOOP! Pebble blows a giant bubble. It covers everyone, like a big, clear roof. The rain bounces off. Plink, plink!',
  'It is dry inside the bubble. Now the big dragons can light the lanterns. The bubble glows pink and gold. So pretty!',
  'Everyone thanks Pebble. Now he has a new name: the Umbrella Dragon! And his bubbles make bath time the best time of all!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'High in the Cloud Mountains lives Pebble, a little purple dragon. Big dragons blow fire. But Pebble blows bubbles! {name}, Lumi and Dream think they are wonderful.',
  'Tonight is the Lantern Festival. Grandpa Ember smiles. “This year, Pebble will light the very first lantern!” Pebble gulps.',
  'Pebble practices on a candle. He takes a big breath and puffs. Out come bubbles. Pop, pop, pop! The candle doesn’t even flicker.',
  'He puffs harder. One huge bubble floats up, with Grandpa Ember inside it! “Whoa! Wheee! Put me down, please!” {name} pops it with a feather, and Grandpa lands softly.',
  'Then Pebble gets the hiccups. Hic! A bubble. Hic! Another bubble. Soon the whole cave is full of bubbles, and Dream can’t find her own ears!',
  'Pebble sits on a rock and sighs a tiny, sad bubble. “I’m the only dragon in the whole mountain who can’t make fire.”',
  'That night, the festival begins. Everyone gathers by the lanterns. Then, drip, drop, SPLASH! A big rainstorm pours down!',
  'The big dragons blow fire at the lanterns. Fizzle! Sizzle! The rain puts out every single flame. Everyone groans.',
  '{name} remembers Grandpa floating inside the bubble, safe and dry. “Pebble! Blow the biggest bubble ever, right over everyone!”',
  'Pebble takes the deepest breath of his life. BLOOOOP! A giant bubble covers the whole festival like a glass dome. The rain bounces off. Plink, plink, plink!',
  'Inside the bubble, the big dragons light the lanterns, one by one. The bubble glows pink and orange and gold. It’s the most beautiful festival ever!',
  'Now Pebble is the Official Umbrella Dragon of the Cloud Mountains. And at the dragon cave, bath time is the best time of all.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'High in the Cloud Mountains lives Pebble, a little purple dragon with wiggly wings. All the big dragons blow fire. But when Pebble blows, out come bubbles! {name}, Lumi and Dream think they are wonderful.',
  'Tonight is the Lantern Festival, when the dragons light a hundred paper lanterns. Grandpa Ember smiles. “This year, Pebble will light the very first lantern!” Pebble gulps a big gulp.',
  'Pebble practices on a candle. He takes a big breath, squeezes his eyes shut and puffs. Out come bubbles. Pop, pop, pop! The candle doesn’t even flicker.',
  'He puffs harder. One huge bubble floats up, with Grandpa Ember inside it! “Whoa! Wheee! Put me down, please!” {name} pops it with a feather, and Grandpa lands softly on a pile of moss.',
  'Then Pebble gets the hiccups. Hic! A bubble. Hic! Another bubble. Hic, hic, hic! Soon the whole cave is so full of bubbles that Dream can’t find her own ears!',
  'Pebble sits on a rock and sighs a tiny, sad bubble. “I’m the only dragon in the whole mountain who can’t make fire. I’ll never light the lantern.”',
  'That night, the festival begins, and everyone gathers by the lanterns in their best scarves. Then, drip, drop, SPLASH! A big rainstorm pours down from the clouds!',
  'The big dragons blow fire at the lanterns as hard as they can. Fizzle! Sizzle! Hiss! The rain puts out every single flame. Everyone groans. “No festival this year.”',
  '{name} remembers Grandpa Ember floating inside the bubble, safe and dry. “Pebble! Blow the biggest bubble you’ve ever blown, right over everyone!”',
  'Pebble takes the deepest breath of his life. BLOOOOOP! A giant bubble covers the whole festival like a shiny glass dome. The rain bounces right off the top. Plink, plink, plink!',
  'Inside the bubble, the big dragons light the lanterns, one by one. The bubble glows pink and orange and gold, like a giant lantern itself. It’s the most beautiful festival ever!',
  'Grandpa Ember lets Pebble hold the first lantern. Now Pebble is the Official Umbrella Dragon of the Cloud Mountains. And at the dragon cave, bath time is the best time of all.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'High in the Cloud Mountains lives Pebble, a little purple dragon with wiggly wings. All the big dragons blow fire, whoosh! But when Pebble blows, out come bubbles! {name}, Lumi and Dream think they are wonderful.',
  'Tonight is the Lantern Festival, when the dragons light a hundred paper lanterns all over the mountain. Grandpa Ember smiles. “This year, Pebble will light the very first lantern!” Pebble gulps a big gulp.',
  'Pebble practices on a candle. He takes a big breath, squeezes his eyes shut and puffs with all his might. Out come bubbles. Pop, pop, pop! The candle doesn’t even flicker.',
  'He puffs even harder. One huge bubble floats up, with Grandpa Ember inside it! “Whoa! Wheee! Put me down, please!” {name} pops it with a feather, and Grandpa lands softly on a pile of moss.',
  'Then Pebble gets the hiccups. Hic! A bubble. Hic! Another bubble. Hic, hic, hic! Soon the whole cave is so full of bubbles that Dream can’t find her own ears, and Lumi can’t find Dream!',
  'Pebble sits on a rock and sighs a tiny, sad bubble. “I’m the only dragon in the whole mountain who can’t make fire. I’ll never be able to light the lantern.”',
  'That night, the festival begins, and everyone gathers by the lanterns in their best scarves. Then, drip, drop, SPLASH! A big rainstorm pours down from the dark clouds!',
  'The big dragons blow fire at the lanterns as hard as they can. Fizzle! Sizzle! Hiss! The rain puts out every single flame. Everyone groans. “There will be no festival this year.”',
  '{name} remembers Grandpa Ember floating inside the bubble, completely safe and dry. “Pebble! Blow the biggest bubble you’ve ever blown, right over everyone!”',
  'Pebble takes the deepest breath of his whole life. BLOOOOOP! A giant bubble covers the whole festival like a shiny glass dome. The rain bounces right off the top. Plink, plink, plink!',
  'Inside the bubble, the big dragons light the lanterns, one by one. The bubble glows pink and orange and gold, like a giant lantern itself. It’s the most beautiful festival anyone has ever seen!',
  'Grandpa Ember lets Pebble hold the very first lantern. Now Pebble is the Official Umbrella Dragon of the Cloud Mountains. And at the dragon cave, bath time is the best time of all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'High in the Cloud Mountains lives Pebble, a little purple dragon with wiggly wings and a curly tail. All the big dragons blow fire, whoosh! But when Pebble blows, out come bubbles! {name}, Lumi and Dream think they are wonderful.',
  'Tonight is the Lantern Festival, when the dragons light a hundred paper lanterns all over the mountain. Grandpa Ember, the oldest dragon of all, smiles. “This year, Pebble will light the very first lantern!” Pebble gulps a big gulp.',
  'Pebble practices on a candle. He takes a big breath, squeezes his eyes shut and puffs with all his might. Out come bubbles. Pop, pop, pop! The candle doesn’t even flicker. It almost looks like it’s laughing.',
  'He puffs even harder. One huge bubble floats up, with Grandpa Ember inside it! “Whoa! Wheee! Put me down, please!” {name} pops it with a long feather, and Grandpa lands softly on a pile of moss, chuckling.',
  'Then Pebble gets the hiccups. Hic! A bubble. Hic! Another bubble. Hic, hic, hic! Soon the whole cave is so full of bubbles that Dream can’t find her own ears, and Lumi can’t find Dream!',
  'Pebble sits on a rock and sighs a tiny, sad bubble that floats away and pops. “I’m the only dragon in the whole mountain who can’t make fire. I’ll never be able to light the lantern.”',
  'That night, the festival begins, and everyone gathers by the lanterns in their best scarves. Then, drip, drop, SPLASH! A big rainstorm pours down from the dark clouds, out of nowhere!',
  'The big dragons blow fire at the lanterns as hard as they can. Fizzle! Sizzle! Hiss! The rain puts out every single flame, one after another. Everyone groans. “There will be no festival this year.”',
  '{name} remembers Grandpa Ember floating around the cave inside the bubble, completely safe and dry. “Pebble! I know! Blow the biggest bubble you’ve ever blown, right over everyone!”',
  'Pebble takes the deepest breath of his whole life, all the way down to his curly tail. BLOOOOOP! A giant bubble covers the whole festival like a shiny glass dome. The rain bounces right off the top. Plink, plink, plink!',
  'Inside the bubble, the big dragons light the lanterns, one by one. The bubble glows pink and orange and gold, like a giant lantern itself, and all the valleys below can see it. It’s the most beautiful festival anyone has ever seen!',
  'Grandpa Ember lets Pebble hold the very first lantern. Now Pebble is the Official Umbrella Dragon of the Cloud Mountains. And at the dragon cave, bath time is the best, bubbliest time of all.',
];

export default {
  id: 'dragon-who-only-blew-bubbles',
  title: 'The Dragon Who Only Blew Bubbles',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'All the big dragons blow fire, but Pebble only blows bubbles, and tonight he must light the first lantern! Then the rain comes, and {name} remembers what happened to Grandpa Ember.',
  lesson:
    'You don’t have to be like everyone else; your own gift might be exactly what everyone needs.',
  artStyle:
    'Bright, playful picture-book art in glowing gouache: misty purple-blue mountains above the clouds, a cozy dragon cave with moss and candles, a little round purple dragon with wiggly wings and a curly tail, big gentle dragons in warm reds and oranges, an old grey-whiskered grandpa dragon, shimmering rainbow soap bubbles everywhere, a hundred paper lanterns, a rainstorm, a giant glowing bubble dome over the festival, warm and funny with a starry night sky. Lumi is a small orange fox with a softly glowing tail; Dream a white bunny with a pink nose.',
  scenes: [
    'Pebble the little purple dragon blowing bubbles; big dragons blowing fire; the child, Lumi and Dream clapping.',
    'Grandpa Ember announcing that Pebble will light the first lantern; Pebble gulping.',
    'Pebble puffing at a candle; bubbles everywhere, the flame unbothered.',
    'Grandpa Ember floating around the cave inside a giant bubble.',
    'Pebble hiccuping; a cave full of bubbles; Dream hunting for her ears.',
    'Pebble sitting sadly on a rock, sighing a tiny bubble.',
    'The festival beginning; a sudden rainstorm pouring down.',
    'Big dragons’ flames fizzling out in the rain.',
    'The child remembering Grandpa in the bubble, arms wide.',
    'A giant bubble dome over the festival; rain bouncing off.',
    'Lanterns glowing inside the bubble, pink, orange and gold.',
    'Pebble holding the first lantern; bubbly bath time at the cave.',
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
      ask: 'How should {name} help Pebble get ready: practice deep breaths, or a big dragon roar?',
      options: [
        {
          icon: '🌬️',
          label: 'Deep breaths',
          line: '{name} and Pebble practice deep breaths. In… and out. Now let’s try a candle!',
        },
        {
          icon: '🐲',
          label: 'Big roar',
          line: '{name} and Pebble practice a big dragon roar. RAWR! Now let’s try a candle!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do to cheer Pebble up: say “Your bubbles are amazing!”, or give him a big hug?',
      options: [
        {
          icon: '🫧',
          label: 'Amazing bubbles!',
          line: '“Your bubbles are amazing!” says {name}. Pebble smiles a tiny smile. Soon it is time for the festival.',
        },
        {
          icon: '🤗',
          label: 'Big hug',
          line: '{name} gives Pebble a big hug. Pebble smiles a tiny smile. Soon it is time for the festival.',
        },
      ],
    },
  ],
} satisfies StarterStory;
