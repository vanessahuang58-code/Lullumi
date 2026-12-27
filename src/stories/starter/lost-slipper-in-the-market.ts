import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A busy market!',
  'Yellow slippers!',
  'Spices! Lamps!',
  'Bump! Pop!',
  'Achoo! Spicy!',
  'Where? Where?',
  'One bare foot.',
  '{name} sees a cat.',
  'Kittens! Cozy!',
  'A basket bed.',
  'Pour! Bubbles!',
  'Splash! Ha ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Amina lives in a country called Morocco. Today she takes {name} and Lumi to a big, busy market.',
  'Grandma buys Amina a pair of new slippers. They are yellow, and the toes are pointy!',
  'They walk past piles of spices, shiny lamps and soft carpets. Everyone says hello!',
  'Bump! A donkey pulls a cart past them. Amina wobbles, and one slipper pops off her foot!',
  'The slipper lands in a big pile of cinnamon. Poof! Orange dust flies up. “Achoo!” says the spice man.',
  'When the dust is gone, the slipper is gone too! Where did it go? Everyone helps look.',
  'Amina looks at her bare foot. “My new slipper!” she says. She is sad.',
  'Then {name} sees a cat. Her nose is orange! It has cinnamon on it. Did she take the slipper?',
  'They follow the cat’s orange paw prints. There is the slipper! Three baby kittens are asleep inside it.',
  'The mother cat just wanted a soft bed for her kittens. The spice man gives them a soft basket. Now Amina gets her slipper back!',
  'Then they all have mint tea. Grandma holds the pot up high when she pours. That makes bubbles on the tea!',
  'Lumi tries to pour from up high too. Splash! The tea lands on Lumi’s nose!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Amina lives in Marrakech, in Morocco, in the old city full of twisty little streets. Today she’s taking {name} and Lumi to the souk, the market.',
  'First, Grandma buys Amina a pair of new slippers called babouches. They’re yellow, soft and pointy at the front!',
  'They walk through the souk. There are hills of colorful spices, shining lamps and carpets everywhere. “Salam!” everyone says. That means hello.',
  'Then, bump! A donkey cart squeezes past. Amina wobbles, and one of her new slippers pops right off!',
  'It bounces into the spice stall. Poof! A cloud of cinnamon flies up. The spice man sneezes. “Achoo!”',
  'When the cloud clears, the slipper is gone! The lamp seller, the carpet seller and the spice man all help look.',
  'Amina looks down at her one bare foot. “My brand-new slipper,” she says sadly.',
  'Then {name} notices something. A cat trots by with a nose dusted orange with cinnamon, and leaves orange paw prints!',
  'They follow the paw prints to a quiet corner. There’s the slipper, and three tiny kittens are curled up asleep inside it!',
  'The mother cat just wanted a cozy bed. The spice man brings a soft wool basket, and the kittens snuggle into that instead.',
  'Then they drink mint tea. Grandma pours it from up high, so it makes bubbles on top. It’s sweet and warm.',
  'Lumi tries pouring from up high too. Splash! Right on Lumi’s nose! Everyone laughs. Thank you for visiting Morocco, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Amina lives in Marrakech, in Morocco, in the old part of the city, where the streets are narrow and twisty, like a maze. Today she’s taking {name} and Lumi to the souk, the big market.',
  'First, Grandma buys Amina a pair of new slippers called babouches. They’re made of soft yellow leather, and they’re pointy at the front like little boats!',
  'They walk deeper into the souk. There are hills of red, orange and yellow spices, metal lamps with star-shaped holes, piles of carpets and walls of colorful tiles. “Salam!” the shopkeepers call, which means “Peace!” and “Hello!”',
  'Then, bump! A donkey pulling a little cart squeezes past in the narrow street. Amina wobbles, and one of her new yellow slippers pops right off her foot!',
  'It flies up, bounces and lands right in the middle of the spice stall. Poof! A big cloud of cinnamon flies up, and the spice man gives a giant sneeze. “ACHOO!”',
  'When the spicy cloud clears, the slipper is gone! The lamp seller, the carpet seller and the spice man all help look, peeking behind sacks and under rugs. No slipper!',
  'Amina looks down at her one bare foot and her one yellow slipper. “It was brand-new,” she says sadly, and Grandma gives her a hug.',
  'Then {name} notices something small. A skinny gray cat trots past with its nose dusted orange with cinnamon, leaving tiny orange paw prints on the stones!',
  'They follow the paw prints round a corner to a quiet little fountain. There’s the yellow slipper, and three tiny kittens are curled up fast asleep inside it!',
  'The mother cat wasn’t being naughty. She just wanted a soft, cozy bed for her babies. The spice man brings a basket lined with soft wool, and the kittens snuggle into that instead.',
  'Then they all sit down for mint tea at a little café. Grandma pours it from way up high, so it makes a frothy layer of bubbles on top. It’s sweet, minty and warm.',
  'Lumi decides to try pouring from up high too. Higher… higher… splash! Right on Lumi’s nose! Everyone laughs, even the kittens. Thank you for visiting Morocco, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Amina lives in Marrakech, in Morocco, in the very old part of the city called the medina, where the streets are so narrow and twisty that they feel like a maze. Today she’s taking {name} and Lumi to the souk, the busy market.',
  'First, Grandma buys Amina a pair of new slippers called babouches from the slipper shop, where hundreds of them hang on the walls. Amina’s are made of soft yellow leather, and they’re pointy at the front like little boats!',
  'They walk deeper into the souk. There are hills of red, orange and yellow spices, metal lamps with star-shaped holes, piles of carpets with zigzag patterns and walls covered in tiny colorful tiles. “Salam!” the shopkeepers call, which means “Peace!” and is a way of saying hello.',
  'Then, bump! A donkey pulling a little wooden cart squeezes past in the narrow street, ringing its bell. Amina wobbles to make room, and one of her new yellow slippers pops right off her foot!',
  'It flies up, bounces off a carpet and lands right in the middle of the spice stall, on top of the cinnamon hill. Poof! A big brown cloud flies up, and the spice man gives a giant sneeze. “ACHOO!”',
  'When the spicy cloud clears, the slipper is gone! The lamp seller, the carpet seller and the spice man all help look, peeking behind sacks, under rugs and inside baskets. No slipper anywhere!',
  'Amina looks down at her one bare foot and her one lonely yellow slipper. “It was brand-new,” she says sadly, and Grandma wraps her in a warm hug.',
  'Then {name} notices something small. A skinny gray cat trots past with its nose dusted orange with cinnamon, leaving a trail of tiny orange paw prints on the old stones!',
  'They follow the paw prints round a corner to a quiet little fountain covered in blue tiles. There’s the yellow slipper, and three tiny kittens are curled up fast asleep inside it, like peas in a pod!',
  'The mother cat wasn’t being naughty. She just wanted a soft, cozy bed for her babies. The spice man brings a basket lined with soft wool, and they gently move the kittens, who snuggle right in.',
  'Then they all sit down for mint tea at a little café. Grandma lifts the silver teapot and pours from way up high, so the tea lands in the glass with a frothy layer of bubbles on top. It’s sweet, minty and warm.',
  'Lumi decides to try pouring from up high too. Higher… higher… even higher… splash! Right on Lumi’s nose! Everyone laughs, even the sleepy kittens. Thank you for visiting Morocco, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Amina lives in Marrakech, in Morocco, in the very old part of the city called the medina, where the streets are so narrow and twisty that they feel like a maze, and the walls glow pinkish red in the sunshine. Today she’s taking {name} and Lumi to the souk, the busy market.',
  'First, Grandma buys Amina a pair of new slippers called babouches from the slipper shop, where hundreds of them hang on the walls in every color. Amina’s are made of soft yellow leather, and they’re pointy at the front like little boats!',
  'They walk deeper into the souk. There are hills of red, orange and yellow spices, metal lamps with star-shaped holes, piles of carpets with zigzag patterns and walls covered in zellige, tiny colorful tiles fitted together like a puzzle. “Salam!” the shopkeepers call, which means “Peace!” and is a way of saying hello.',
  'Then, bump! A donkey pulling a little wooden cart squeezes past in the narrow street, ringing its bell. Amina wobbles to make room for it, and one of her new yellow slippers pops right off her foot and flies through the air!',
  'It bounces off a carpet and lands right in the middle of the spice stall, on top of the tall cinnamon hill. Poof! A big brown cloud flies up, and the spice man, who has a very big mustache, gives a giant sneeze. “ACHOO!”',
  'When the spicy cloud clears, the slipper is gone! The lamp seller, the carpet seller and the spice man all help look, peeking behind sacks, under rugs and inside baskets, calling to each other across the street. No slipper anywhere!',
  'Amina looks down at her one bare foot and her one lonely yellow slipper. “It was brand-new, and I only wore it for ten minutes,” she says sadly, and Grandma wraps her in a warm hug.',
  'Then {name} notices something small. A skinny gray cat trots past with its nose dusted orange with cinnamon, leaving a trail of tiny orange paw prints on the old gray stones!',
  'They follow the paw prints round a corner to a quiet little fountain covered in blue and green tiles. There’s the yellow slipper, and three tiny kittens are curled up fast asleep inside it, like peas in a pod!',
  'The mother cat wasn’t being naughty at all. She just wanted a soft, cozy bed for her babies, away from the busy street. The spice man brings a basket lined with soft sheep’s wool, and they gently move the kittens, who snuggle right in without waking up.',
  'Then they all sit down for mint tea at a little café. Grandma lifts the silver teapot and pours from way up high, so the tea lands in the little glass with a frothy layer of bubbles on top. In Morocco, offering mint tea is how you say “welcome.” It’s sweet, minty and warm.',
  'Lumi decides to try pouring from up high too. Higher… higher… even higher, standing on tiptoe… splash! Right on Lumi’s nose! Everyone laughs, even the sleepy kittens in their basket. Thank you for visiting Morocco, {name}!',
];

export default {
  id: 'lost-slipper-in-the-market',
  title: 'The Lost Slipper in the Market',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'In the busy market of Marrakech, in Morocco, Amina gets brand-new pointy yellow slippers. Then a donkey cart bumps past, and one slipper vanishes into the twisty streets!',
  lesson:
    'When something goes missing, look for small clues; and sometimes the “thief” only needed help.',
  artStyle:
    'Rich, warm Moroccan-inspired picture-book art with jewel colors and intricate patterns: narrow winding market streets with pinkish-red walls, hills of red, orange and yellow spices, star-patterned metal lamps, piles of zigzag carpets, walls of colorful mosaic tiles, a little donkey cart, walls hung with pointy leather slippers, a spice man with a big mustache sneezing in a cinnamon cloud, a gray cat with an orange nose, three kittens asleep in a yellow slipper beside a tiled fountain, mint tea poured from high from a silver teapot. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Amina, the child and Lumi entering the twisty old city.',
    'Grandma buying yellow pointy slippers at the slipper shop.',
    'The souk with spices, lamps, carpets and tiles.',
    'A donkey cart bumping past; a slipper popping off.',
    'The slipper landing in the cinnamon; the spice man sneezing.',
    'Shopkeepers searching behind sacks and under rugs.',
    'Amina with one bare foot; Grandma hugging her.',
    'A cat with a cinnamon nose leaving orange paw prints.',
    'Three kittens asleep in the slipper by a tiled fountain.',
    'The kittens moved into a soft wool basket.',
    'Grandma pouring mint tea from up high.',
    'Lumi splashing tea on Lumi’s own nose; everyone laughing.',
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
      ask: 'Which slippers should {name} try on: bright red ones, or blue ones with silver stars?',
      options: [
        {
          icon: '❤️',
          label: 'Bright red',
          line: '{name} tries on bright red slippers. Pointy and perfect!',
        },
        {
          icon: '⭐',
          label: 'Blue with stars',
          line: '{name} tries on blue slippers with silver stars. Pointy and perfect!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Where should {name} look next: up on the rooftops, or inside the big baskets?',
      options: [
        {
          icon: '🏠',
          label: 'The rooftops',
          line: '{name} looks up at the rooftops. Just pigeons. No slipper there!',
        },
        {
          icon: '🧺',
          label: 'The baskets',
          line: '{name} peeks inside the big baskets. Just dates. No slipper there!',
        },
      ],
    },
  ],
} satisfies StarterStory;
