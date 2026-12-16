import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Movie night, {name}!',
  'Pop, pop, pop!',
  'More popcorn!',
  'Out the window!',
  'Popcorn snow!',
  'Popcorn sled!',
  'A popcorn wave!',
  'Hic! A dragon!',
  'Boo! Hiccups gone!',
  'Hic! Plop!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and friends make popcorn for movie night.',
  'Pop, pop, pop! It won’t stop!',
  'Popcorn fills up the whole kitchen!',
  'Popcorn flows out of the windows!',
  'The street is white, like popcorn snow!',
  'Kids sled down hills of popcorn!',
  'A giant popcorn wave rolls through town!',
  '{name} hears “hic!” under the stove. A baby dragon!',
  '{name} says, “Boo!” The hiccups stop. So does the popcorn!',
  'Hic! One more pop lands in Grandma’s tea!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s movie night! {name}, Lumi the fox and Dream the bunny pour corn kernels into a big pot.',
  'Pop! Pop, pop, pop! The popcorn pops and pops, but it doesn’t stop. It spills over the top of the pot!',
  'Soon popcorn fills the kitchen, up to the cupboards and up to the ceiling. Dream is buried up to her ears!',
  'Popcorn flows out of the windows and down the front steps, like a big, fluffy river.',
  'The whole street turns white, like snow. Neighbors make popcorn angels and popcorn snowmen!',
  'Kids sled down hills of popcorn on trays. Ducks float in the pond on popcorn rafts.',
  'Then a giant popcorn wave rolls through town, toward the cinema! Everyone runs!',
  '{name} hears a tiny sound under the stove. “Hic!” It’s a baby dragon! Every hiccup heats the pot, and POP!',
  '{name} creeps up and says, “BOO!” The dragon jumps. The hiccups stop. And the popping stops too!',
  'Everyone watches the movie in a big popcorn fort. Then the dragon goes “hic!” once more. One popcorn lands in Grandma’s tea.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s movie night! {name}, Lumi the fox and Dream the bunny pour a cup of corn kernels into a big pot, put on the lid and wait, holding the biggest bowl in the house.',
  'Pop! Pop, pop, pop, POP! The popcorn pops and pops and pops, but it doesn’t stop. It lifts the lid right off and spills over the top of the pot like a fluffy white volcano!',
  'Soon popcorn fills the whole kitchen, up to the cupboards, up to the light and up to the ceiling. Lumi eats as fast as possible, but it’s no use. Dream is buried up to her ears!',
  'Popcorn pours out of the windows, out of the cat flap and down the front steps, like a big, fluffy, buttery river. It flows down the garden path and out into the street.',
  'The whole street turns white, like the first snow of winter. Neighbors come out and make popcorn angels and popcorn snowmen with raisin eyes. A dog digs a popcorn tunnel.',
  'Kids sled down hills of popcorn on trays, whooping. Ducks float about the pond on little popcorn rafts. The ice cream van is completely buried, except its tinkly music.',
  'Then a giant popcorn wave rises up and rolls through town, crunching and rustling, heading straight for the cinema! “Popcorn tsunami!” shouts the mayor. Everyone runs!',
  'Back in the kitchen, {name} hears a tiny sound under the stove. “Hic!” {name} peeks under. It’s a baby dragon, warm and hiccuping! Every hiccup puffs heat into the pot. Hic, POP! Hic, POP!',
  'So {name} creeps up very quietly and says, “BOO!” The baby dragon jumps right out of its scales. And just like that, the hiccups stop. And the popping stops too!',
  'That night, everyone in town watches the movie together, inside a giant popcorn fort. The baby dragon cuddles up in a blanket. Then it goes “hic!” just once more, and one single popcorn lands, plop, in Grandma’s tea.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s movie night! {name}, Lumi the fox and Dream the bunny pour a cup of corn kernels into a big pot, put on the lid and wait, holding the biggest bowl in the whole house, ready.',
  'Pop! Pop, pop, pop, POP! The popcorn pops and pops and pops, but it doesn’t stop. It lifts the lid right off with a clang and spills over the top of the pot like a fluffy white volcano!',
  'Soon popcorn fills the whole kitchen, up to the cupboards, up to the light and up to the ceiling. Lumi eats as fast as possible, cheeks bulging, but it’s no use at all. Dream is buried up to the tips of her ears!',
  'Popcorn pours out of the windows, out of the cat flap and down the front steps, like a big, fluffy, buttery river. It flows down the garden path, through the gate and out into the street.',
  'The whole street turns white, like the first snow of winter. Neighbors come out and make popcorn angels and popcorn snowmen with raisin eyes and carrot noses. A dog digs a long, happy popcorn tunnel.',
  'Kids sled down hills of popcorn on trays, whooping and crunching. Ducks float about the pond on little popcorn rafts. The ice cream van is completely buried, except for its tinkly music, still playing somewhere underneath.',
  'Then a giant popcorn wave rises up and rolls through town, crunching and rustling, heading straight for the cinema on Main Street! “Popcorn tsunami!” shouts the mayor, running in her slippers. Everyone runs with her!',
  'Back in the kitchen, {name} hears a tiny sound coming from under the stove. “Hic!” {name} peeks underneath. It’s a baby dragon, warm and hiccuping! Every hiccup puffs a little burst of heat into the pot above. Hic, POP! Hic, POP!',
  'So {name} creeps up very, very quietly, on tiptoes, and says, “BOO!” The baby dragon jumps right out of its scales. And just like that, the hiccups stop. And all the popping stops too!',
  'That night, everyone in town watches the movie together, inside a giant popcorn fort in the square. The baby dragon cuddles up in a blanket next to {name}. Then it goes “hic!” just once more, and one single popcorn sails across the room and lands, plop, in Grandma’s tea.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s movie night, the best night of the week! {name}, Lumi the fox and Dream the bunny pour a cup of corn kernels into a big pot, put on the lid and wait, holding the biggest bowl in the whole house, ready and drooling.',
  'Pop! Pop, pop, pop, POP! The popcorn pops and pops and pops, but it doesn’t stop. It lifts the lid right off with a clang and spills over the top of the pot like a fluffy white volcano erupting buttery clouds!',
  'Soon popcorn fills the whole kitchen, up to the cupboards, up to the light and right up to the ceiling. Lumi eats as fast as possible, cheeks bulging like a hamster, but it’s no use at all. Dream is buried up to the very tips of her ears!',
  'Popcorn pours out of the windows, out of the cat flap and down the front steps, like a big, fluffy, buttery river. It flows down the garden path, squeezes through the gate and spreads out into the street.',
  'The whole street turns white, like the first snow of winter. Neighbors come out and make popcorn angels and popcorn snowmen with raisin eyes and carrot noses. A dog digs a long, happy popcorn tunnel and pops out wearing a popcorn beard.',
  'Kids sled down hills of popcorn on trays and saucepan lids, whooping and crunching. Ducks float about the pond on little popcorn rafts. The ice cream van is completely buried, except for its tinkly music, which is still playing somewhere underneath.',
  'Then a giant popcorn wave rises up and rolls through town, crunching and rustling like a thousand paper bags, heading straight for the cinema on Main Street! “Popcorn tsunami!” shouts the mayor, running in her fluffy slippers. Everyone runs with her!',
  'Back in the kitchen, {name} hears a tiny sound coming from under the stove. “Hic!” {name} lies flat and peeks underneath. It’s a baby dragon, warm, pink and hiccuping! Every hiccup puffs a little burst of heat up into the pot above. Hic, POP! Hic, POP! That’s the secret!',
  'So {name} creeps up very, very quietly, on tiptoes, holding a breath, and says, “BOO!” The baby dragon jumps so high it bumps the stove. And just like that, the hiccups stop. And all the popping in the whole town stops too!',
  'That night, everyone in town watches the movie together, inside a giant popcorn fort in the square, with plenty of snacks. The baby dragon cuddles up in a blanket next to {name}. Then it goes “hic!” just once more, and one single popcorn sails across the room and lands, plop, in Grandma’s tea.',
];

export default {
  id: 'popcorn-that-wouldnt-stop-popping',
  title: 'The Popcorn That Wouldn’t Stop Popping',
  mood: 'daytime',
  genre: 'funny',
  blurb:
    'On movie night, the popcorn pops and pops and doesn’t stop. It fills the kitchen, pours down the street like snow and rolls toward the cinema in a giant popcorn wave!',
  lesson:
    'When everything goes bananas, stop and listen: the cause might be very small and very sweet.',
  artStyle:
    'Fever-dream comic picture-book art with exaggerated scale and rich buttery textures: a cozy kitchen with a pot erupting popcorn like a fluffy volcano, popcorn filling the room to the ceiling with a bunny buried to her ears, a buttery popcorn river pouring out of windows and a cat flap, a street white like snow with popcorn angels and snowmen, kids sledding on trays, ducks on popcorn rafts, a buried ice cream van, a giant popcorn wave rolling toward a cinema, a tiny pink baby dragon hiccuping under the stove, a popcorn fort movie night. Butter yellow, cream white, cozy reds and night blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Funny and clear.',
  scenes: [
    'A cozy kitchen on movie night; the child, Lumi the orange fox and Dream the white bunny with a big pot and a huge bowl.',
    'Popcorn erupting from the pot like a fluffy volcano.',
    'Popcorn filling the kitchen to the ceiling; Dream buried to her ears; Lumi’s cheeks bulging.',
    'A popcorn river pouring out of windows and the cat flap, down the steps.',
    'A street white with popcorn; neighbors making popcorn angels and snowmen.',
    'Kids sledding on trays down popcorn hills; ducks on popcorn rafts; a buried ice cream van.',
    'A giant popcorn wave rolling toward the cinema; the mayor running in slippers.',
    'The child peeking under the stove at a tiny pink hiccuping baby dragon.',
    'The child saying BOO; the dragon jumping; the popping stopping.',
    'A town popcorn fort movie night; one popcorn landing in Grandma’s tea.',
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
      ask: 'How should {name} rescue Dream from the popcorn: dig her out, or eat a tunnel to her?',
      options: [
        {
          icon: '🥄',
          label: 'Dig her out',
          line: '{name} digs with a big spoon until Dream’s nose pops out. “Thank you!”',
        },
        {
          icon: '😋',
          label: 'Eat a tunnel',
          line: '{name} munches a tunnel all the way to Dream. Crunch, crunch, hello!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} ride down the popcorn hill: a tray, or a big saucepan lid?',
      options: [
        {
          icon: '🛷',
          label: 'A tray',
          line: '{name} zooms down on a tray. Wheee! Then {name} sees something big coming.',
        },
        {
          icon: '🍳',
          label: 'A saucepan lid',
          line: '{name} spins down on a saucepan lid. Wheee! Then {name} sees something big coming.',
        },
      ],
    },
  ],
} satisfies StarterStory;
