import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Captain Teacup is tiny!',
  '“Too small,” they say.',
  'Hello, {name}! Hello, Lumi!',
  'Uh-oh. The big clock stops!',
  'Big hands don’t fit.',
  'A tiny door! Just right!',
  'In you go, Captain!',
  'A sticky jellybean!',
  'Push! Lever! Pop!',
  'Tick-tock! Lights on!',
  'Hooray for Captain Teacup!',
  'A tiny tea party!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Captain Teacup is a superhero. He’s very, very small. He can fit inside a teacup!',
  'He wants to help people. But the big superheroes say, “You’re too small. You can’t help us.” That makes him sad.',
  '{name} and Lumi the fox see him sitting by a window, all alone. “Hi!” says {name}. “Do you want to be our friend?”',
  'Then the big town clock stops! The clock makes everything in town go. So now the trains stop, and all the lights go out!',
  'Luna the wolf pup tries to fix the clock. But her paws are too big! They don’t fit inside. Nobody can fit in there.',
  'Then {name} sees a tiny door in the clock. It’s as small as a cookie! “Captain Teacup can fit in there! He’s just the right size!”',
  'Captain Teacup goes in. It’s dark inside. There are wheels with teeth all around. They’re called gears. {name} holds up a light and tells him which way to go.',
  'He finds out what’s wrong! A sticky jellybean is stuck in the smallest gear. So the gear can’t turn, and the clock can’t go.',
  'He pushes the jellybean, but it’s too heavy for him. So {name} gives him a toothpick. He pushes with that. Push! Pop! Out it comes!',
  'Tick-tock! The clock is going again! The lights come back on. The trains start to move. Choo-choo!',
  'The big superheroes cheer. “We’re sorry. You’re not too small. You did what we couldn’t do!”',
  'Then they all have a tea party. Captain Teacup gets a tiny medal. And he gives {name} a tiny hug.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Star City has big, strong superheroes. And it has Captain Teacup, a superhero no bigger than a teacup, with a thimble for a helmet.',
  'Every time he tries to help, the big heroes say, “Sorry, you’re too small. Mind you don’t get stepped on!” He feels very sad.',
  '{name} and Lumi the fox find him sitting all alone on a windowsill. “Hello,” says {name}. “Want to be friends?”',
  'Then, clunk! The Great Clock in the middle of town stops. That clock makes everything in town run on time! The trains stop. The lights go out. Everything is stuck!',
  'Luna the wolf pup tries to fix it, but her paws are too big. Nova’s tools are too big too. Nobody can fit inside.',
  'Then {name} spots a tiny door, no bigger than a cookie. “Captain Teacup can fit in there! He’s just the right size!”',
  'In goes Captain Teacup, into a dark maze of gears. {name} shines a flashlight through the keyhole and calls out the way.',
  'And there, in the smallest gear of all, is the problem: a big, sticky jellybean, jammed tight! The gear can’t turn, so the whole clock can’t either.',
  'Captain Teacup pushes and pushes, but it’s too heavy. So {name} slides a toothpick through the keyhole. “Use it like a lever!” Push… POP!',
  'Tick-tock, tick-tock! The Great Clock starts again. The lights come on, and the trains go choo-choo!',
  'The big heroes lift Captain Teacup up high. “We’re sorry. You weren’t too small. You were just right!”',
  'Then everyone has a tea party to celebrate. Captain Teacup gets a tiny medal, and {name} gets a tiny hug.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Star City has lots of big, strong superheroes. And it has Captain Teacup, a superhero no bigger than a teacup, with a thimble for a helmet and a cape made from a handkerchief.',
  'But every time Captain Teacup tries to help, the big heroes say, “Sorry, little guy, you’re too small. Mind you don’t get stepped on!” And he feels sadder and smaller every day.',
  'One morning, {name} and Lumi the fox find him sitting all alone on a windowsill, swinging his tiny legs. “Hello,” says {name}. “I like your cape. Want to be friends?”',
  'Just then, CLUNK! The Great Clock in the middle of town stops ticking. The trains stop. The streetlights go out. The bakery ovens go cold. All of Star City is stuck!',
  'Luna the wolf pup tries to open the clock, but her paws are much too big. Nova the cat brings her toolbox, but her tools are too big too. Nobody can fit inside.',
  'Then {name} spots something at the bottom of the clock: a tiny door, no bigger than a cookie. “I know who can fit through there! Captain Teacup! He’s exactly the right size!”',
  'In goes Captain Teacup, into a dark maze of giant gears and springs. {name} shines a flashlight through the keyhole and calls out directions, while Lumi’s glowing tail lights up the cracks.',
  'And there, wedged in the very smallest gear of all, Captain Teacup finds the problem: a big, sticky jellybean that somebody dropped, jammed in tight.',
  'He pushes and pushes, but it’s much too heavy for him. So {name} slides a toothpick through the keyhole. “Put it under the jellybean and push down, like a lever!” Push… push… POP!',
  'Tick-tock, tick-tock! The Great Clock starts again. The streetlights flicker on, the ovens warm up, and the trains go choo-choo down the tracks!',
  'The big heroes lift Captain Teacup up onto their shoulders. “We’re so sorry,” they say. “You were never too small. You were exactly the right size for the job.”',
  'Then everyone has a tea party to celebrate, with big cups for the big heroes and a thimble cup for Captain Teacup. He gets a tiny gold medal, and {name} gets a tiny, very strong hug.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Star City has lots of big, strong superheroes. And it has Captain Teacup, a superhero no bigger than a teacup, with a thimble for a helmet and a cape made from a polka-dot handkerchief.',
  'But every time Captain Teacup tries to help, the big heroes say, “Sorry, little guy, you’re too small. Mind you don’t get stepped on!” And he feels sadder and smaller every single day.',
  'One morning, {name} and Lumi the fox find him sitting all alone on a windowsill, swinging his tiny legs and sighing. “Hello,” says {name}. “I like your cape. Want to be friends?”',
  'Just then, CLUNK! The Great Clock in the middle of town stops ticking. The trains stop. The streetlights go out. The bakery ovens go cold. All of Star City is stuck, just like that!',
  'Luna the wolf pup tries to open the clock, but her paws are much too big. Nova the cat brings her toolbox, but even her smallest screwdriver is too big. Nobody can fit inside.',
  'Then {name} spots something at the very bottom of the clock: a tiny door, no bigger than a cookie. “I know who can fit through there! Captain Teacup! He’s exactly the right size!”',
  'In goes Captain Teacup, into a dark maze of giant gears and twisty springs. {name} shines a flashlight through the keyhole and calls out directions, while Lumi’s glowing tail lights up the cracks.',
  'And there, wedged in the very smallest gear of all, Captain Teacup finds the problem: a big, sticky, strawberry jellybean that somebody dropped, jammed in tight.',
  'He pushes and pushes, but it’s much too heavy for him alone. So {name} slides a toothpick through the keyhole. “Put it under the jellybean and push down, like a lever!” Push… push… POP!',
  'Tick-tock, tick-tock! The Great Clock starts again. The streetlights flicker on, the ovens warm up, the smell of bread fills the air, and the trains go choo-choo down the tracks!',
  'The big heroes lift Captain Teacup up onto their shoulders and carry him around the square. “We’re so sorry,” they say. “You were never too small. You were exactly the right size for the job.”',
  'Then everyone has a tea party to celebrate, with big cups for the big heroes and a thimble cup for Captain Teacup. He gets a tiny gold medal, and {name} gets a tiny, very strong, very happy hug.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Star City has lots of big, strong superheroes. And it has Captain Teacup, a superhero no bigger than a teacup, with a thimble for a helmet and a cape made from a polka-dot handkerchief, tied with a bow.',
  'But every time Captain Teacup tries to help, the big heroes say, “Sorry, little guy, you’re too small. Mind you don’t get stepped on!” And he feels sadder and smaller every single day.',
  'One morning, {name} and Lumi the fox find him sitting all alone on a windowsill, swinging his tiny legs and sighing tiny sighs. “Hello,” says {name}. “I like your cape. Want to be friends?”',
  'Just then, CLUNK! The Great Clock in the middle of town stops ticking. The trains stop. The streetlights go out. The bakery ovens go cold. All of Star City is stuck, just like that, as if someone pressed pause!',
  'Luna the wolf pup tries to open the clock, but her paws are much too big. Nova the cat brings her toolbox, but even her very smallest screwdriver is too big. Nobody can fit inside.',
  'Then {name} spots something at the very bottom of the clock, half hidden by ivy: a tiny door, no bigger than a cookie. “I know who can fit through there! Captain Teacup! He’s exactly the right size!”',
  'In goes Captain Teacup, into a dark maze of giant gears and twisty springs. {name} shines a flashlight through the keyhole and calls out directions, while Lumi’s glowing tail lights up the cracks.',
  'And there, wedged in the very smallest gear of all, Captain Teacup finds the problem: a big, sticky, strawberry jellybean that somebody must have dropped from the tower, jammed in tight.',
  'He pushes and pushes, but it’s much too heavy for him alone. So {name} slides a toothpick through the keyhole. “Put it under the jellybean and push down on the end, like a lever!” Push… push… POP!',
  'Tick-tock, tick-tock! The Great Clock starts again. The streetlights flicker on, the ovens warm up, the smell of fresh bread fills the air, and the trains go choo-choo down the tracks once more!',
  'The big heroes lift Captain Teacup up onto their shoulders and carry him around the square. “We’re so sorry,” they say. “You were never too small. You were exactly the right size for the job, and the bravest of us all.”',
  'Then everyone has a tea party to celebrate, with big cups for the big heroes and a thimble cup for Captain Teacup. He gets a tiny gold medal, and {name} gets a tiny, very strong, very happy hug.',
];

export default {
  id: 'tiniest-superhero',
  title: 'The Tiniest Superhero',
  mood: 'daytime',
  genre: 'heroes',
  blurb:
    'Captain Teacup is a superhero no bigger than a teacup, and everyone says he’s too small, until the Great Clock stops and {name} realizes he’s exactly the right size.',
  lesson:
    'Nobody is too small to make a big difference, and everyone has something special to give.',
  artStyle:
    'Bright, bold galaxy comic-book picture art in glowing gouache: a friendly Star City square with a tall Great Clock under a purple sky, tall cheerful superheroes, a tiny superhero with a thimble helmet and polka-dot cape, a maze of giant brass gears and springs inside the clock, a red jellybean, a toothpick lever, warm tea party, motion lines and sparkles, joyful and cozy. Lumi is a small orange fox with a softly glowing tail; Nova a fluffy grey cat with a toolbox; Luna a small grey wolf pup with a glowing gold star on her head. The child wears a little cape.',
  scenes: [
    'Big superheroes in Star City; tiny Captain Teacup in his thimble helmet beside a teacup for scale.',
    'Big heroes waving Captain Teacup away; him looking sad.',
    'The child and Lumi finding Captain Teacup on a windowsill.',
    'The Great Clock stopped; dark streetlights; a stopped train.',
    'Luna’s big paws and Nova’s big tools failing to fit in the clock.',
    'The child pointing at a cookie-sized door at the bottom of the clock.',
    'Captain Teacup in a maze of giant gears; the child’s flashlight beam through the keyhole; Lumi’s glowing tail.',
    'A sticky red jellybean jammed in the smallest gear.',
    'Captain Teacup pushing a toothpick lever; the jellybean popping free.',
    'The clock ticking; lights on; a train choo-chooing.',
    'Big heroes carrying Captain Teacup on their shoulders.',
    'A tea party with big cups and a thimble cup; Captain Teacup with a tiny medal hugging the child’s finger.',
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
      ask: 'What snack should {name} share with Captain Teacup: one crumb of cookie, or a single blueberry?',
      options: [
        {
          icon: '🍪',
          label: 'A cookie crumb',
          line: '{name} shares a cookie crumb. To Captain Teacup, it’s as big as a pizza!',
        },
        {
          icon: '🫐',
          label: 'A blueberry',
          line: '{name} shares one blueberry. Captain Teacup hugs it like a beach ball!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Which way should {name} send Captain Teacup: left past the big gear, or up the bouncy spring?',
      options: [
        {
          icon: '⚙️',
          label: 'Past the big gear',
          line: '“Go left, past the big gear!” calls {name}. Captain Teacup tiptoes past it.',
        },
        {
          icon: '🌀',
          label: 'Up the spring',
          line: '“Go up the bouncy spring!” calls {name}. Boing, boing, up goes Captain Teacup.',
        },
      ],
    },
  ],
} satisfies StarterStory;
