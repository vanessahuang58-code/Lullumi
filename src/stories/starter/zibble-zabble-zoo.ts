import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Zibble-Zabble Zoo!',
  'Boing! Snort! Toes!',
  'Zibble, where are you?',
  'A teeny sock!',
  'Jam jar. Empty!',
  'Zee-zee-zoo!',
  'Snorkelope? “Hoom.” No.',
  'Hmm, thinks {name}.',
  'Peek in the pond!',
  'Zibble on the hat!',
  'Six! All found!',
  'Zee-zee-zoo, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'On Higgle Hill, by a gate painted blue, Keeper {name} runs a zoo!',
  'The Flumph goes boing, the Snorkelope snorts, the Tizz counts toes.',
  'The Tizz counts: “Five!” But there are six! Zibble, Zibble, where can you be?',
  'A sock! A teeny striped sock. Then two, then three!',
  'An empty jam jar, licked clean by a very small tongue.',
  'A sound like a kazoo! “Zee-zee-zoo!” It’s close!',
  '“Is it the Snorkelope?” No. It only hums, “Hoom.”',
  'The socks, the jam, the zee… they all follow {name}!',
  '{name} peeks in the shiny pond. What’s on that hat?',
  'The Zibble! It rode on {name}’s hat all day!',
  'Flumph, Snorkelope, Tizz, Glub, Bopple, Zibble. Six! Hooray!',
  'When the Zibble is happy, off go its socks! Zee-zee-zoo!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On top of Higgle Hill, through a gate painted blue, Keeper {name}, in a big hat, runs the Zibble-Zabble Zoo!',
  'There’s a Flumph who goes boing and a Snorkelope who snorts, and a Twelve-Toed Tizz who counts toes of all sorts.',
  'A Glub, a Bopple… and the Tizz counts everyone twice: “Five!” Where is the Zibble? Shout it! “Zibble, Zibble, where can you be?”',
  'Then {name} spots a sock, a teeny striped sock, no bigger than a thimble. Then two, then three, in a wiggly line.',
  'By the Snorkelope’s pen sits an empty jam jar. Plum jam, licked so clean you can see right through it.',
  'Then a sound! A tiny buzzing toot, “Zee-zee-zoo!” like a kazoo. It’s close. It’s always close!',
  '“It’s the Snorkelope!” says {name}. “That nose can toot!” But the Snorkelope only hums, low and slow: “Hoom.”',
  '{name} thinks hard. The socks are on the path {name} walked. The jam was {name}’s lunch. And the zee follows {name} everywhere!',
  '{name} leans over the Flumph’s shiny pond and looks at the top of that big hat. Something up there waves back!',
  'It’s the Zibble! Small as a jelly bean, with six bare feet and jam on its chin, riding on {name}’s hat all day!',
  'One Flumph, one Snorkelope, one Tizz, one Glub, one Bopple, one Zibble. Six! And six teeny socks go back on six teeny feet.',
  'Now the Zibble lives in a thimble house on {name}’s hat. But when it’s happy, it kicks off its socks. So now the Tizz counts socks all day!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of Higgle Hill, through a gate painted blue, Keeper {name}, in a big floppy hat, runs the Zibble-Zabble Zoo. Every morning at eight, it’s roll call: who’s who?',
  'There’s a Flumph who goes boing on a big bouncy pond, and a Snorkelope snorting the tunes it is fond of, and a Twelve-Toed Tizz counting toes all day long.',
  'There’s a Glub in a puddle and a Bopple on a box. The Tizz, who counts everything, counts twice: “Five!” Five? Where’s the Zibble, the smallest of all? Everybody shout: “Zibble, Zibble, where can you be?”',
  'Then {name} spots a sock, a teeny striped sock, no bigger than a thimble. Then two socks, then three, in a wiggly line down the path. Who wears socks so small?',
  'By the Snorkelope’s pen sits a jam jar. Plum jam, licked so clean that you can see right through it. Somebody tiny has a very sweet tooth.',
  'Then there’s a sound, a teeny buzzing toot: “Zee-zee-zoo!” It sounds just like a kazoo. It’s close. Very close. No matter where {name} goes, it’s close!',
  '“The Snorkelope!” says {name}. “That nose is a trumpet! That nose is a flute!” But the Snorkelope only hums, low and slow and a little hurt: “Hoom.” Not zee.',
  '{name} thinks and thinks. The socks are on the path {name} walked. The jam jar was {name}’s own lunch. And that zee-zee follows {name} every single step.',
  '{name} leans over the Flumph’s shiny pond, as still as a spoon, and looks at the reflection of that big floppy hat. Something up there is waving!',
  'It’s the Zibble! As small as a jelly bean, with six bare feet and plum jam on its chin, it’s been riding on {name}’s hat since breakfast, kicking off a sock each time it felt happy.',
  'One Flumph, one Snorkelope, one Twelve-Toed Tizz, one Glub, one Bopple, one Zibble. Six! The whole zoo is found, and six teeny socks go back on six teeny feet.',
  'Now the Zibble has a thimble house on top of {name}’s hat. But whenever it’s happy, it kicks off its socks, pop, pop, pop. So the Tizz spends all day counting socks, and loves it!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of Higgle Hill, through a gate painted blue, past the pickle-pine trees and the puddles of dew, Keeper {name}, in a big floppy hat, runs the Zibble-Zabble Zoo. Roll call at eight: who’s who?',
  'There’s a Flumph who goes boing on a big bouncy pond, and a Snorkelope snorting the tunes it is fond of, and a Twelve-Toed Tizz who counts toes, then counts them again, just in case.',
  'There’s a Glub in a puddle who blows bubbles in rows, and a Bopple on a box who bops wherever it goes. The Tizz, who counts everything, counts twice: “Five!” Five? Where’s the Zibble, the smallest of all? Shout it out: “Zibble, Zibble, where can you be?”',
  'Then {name} spots a sock, a teeny striped sock, no bigger than a thimble. Then two socks, then three, in a wiggly, squiggly line down the path. Who in this zoo wears socks so small?',
  'By the Snorkelope’s pen sits a jam jar. Plum jam, licked so clean you could look right through it like a window. Somebody tiny has a sweet tooth, and a very busy tongue.',
  'Then comes a sound, a teeny buzzing toot: “Zee-zee-zoo!” It sounds like a kazoo in a cupboard. It’s close. Very close. No matter where {name} goes, it is always, always close!',
  '“The Snorkelope!” says {name}. “That nose is a trumpet! That nose is a flute!” But the Snorkelope only hums, low and slow, like a cello at night: “Hoom.” Not zee. Not even close.',
  'So {name} thinks and thinks. The socks are on the path {name} walked. The jam jar was {name}’s own lunch. And that zee-zee-zoo follows {name} everywhere, every single step of the day.',
  '{name} leans over the Flumph’s shiny pond, which is as still as a spoon, and looks at the reflection of that big floppy hat. Something up there is waving a tiny, sticky hand!',
  'It’s the Zibble! As small as a jelly bean, with six bare feet and plum jam on its chin, it has been riding on {name}’s hat since breakfast, kicking off a sock every time it felt happy. “Zee-zee-zoo!” it sings.',
  'One Flumph, one Snorkelope, one Twelve-Toed Tizz, one Glub, one Bopple, one Zibble. Six! The whole zoo is found! And six teeny socks go back on six teeny feet, left, right, left, right, left, right.',
  'Now the Zibble has a thimble house, with a door and a flag, on top of {name}’s hat. But whenever it’s happy, it kicks off its socks, pop, pop, pop! So the Tizz spends all day counting socks, and has never been happier. Zee-zee-zoo!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On top of Higgle Hill, through a gate painted blue, past the pickle-pine trees and the puddles of dew, Keeper {name}, in a big floppy hat with a brim like a pancake, runs the Zibble-Zabble Zoo. Roll call at eight: who’s who?',
  'There’s a Flumph who goes boing on a big bouncy pond, and a Snorkelope snorting the tunes it is fond of, and a Twelve-Toed Tizz who counts toes, then counts them again, then once more, just to be sure it’s still twelve.',
  'There’s a Glub in a puddle who blows bubbles in rows, and a Bopple on a box who bops wherever it goes. The Tizz, who counts everything, counts everyone twice: “Five!” Five? Where’s the Zibble, the smallest and zippiest of all? Everyone shout it out: “Zibble, Zibble, where can you be?”',
  'Then {name} spots a sock, a teeny striped sock, no bigger than a thimble, lying in the grass. Then two socks, then three, in a wiggly, squiggly line down the path. Who in this whole zibble-zabbling zoo wears socks so small?',
  'By the Snorkelope’s pen sits a jam jar. Plum jam, licked so clean you could look right through it like a window. Somebody tiny has a terrible sweet tooth, a very busy tongue, and no manners about crumbs.',
  'Then comes a sound, a teeny buzzing toot: “Zee-zee-zoo!” It sounds like a kazoo in a cupboard, or a bee with a bad cold. It’s close. Very close. No matter where {name} goes, left or right, up or down, it is always, always close!',
  '“The Snorkelope!” says {name}. “That nose is a trumpet! That nose is a flute!” But the Snorkelope only hums, low and slow, like a cello at night: “Hoom.” Not zee. Not even close. And it looks a little bit hurt about the whole idea.',
  'So {name} says sorry, and thinks and thinks. The socks are on the very path {name} walked this morning. The jam jar was {name}’s own lunch. And that zee-zee-zoo follows {name} everywhere, every single step of the day. Hmm.',
  '{name} leans over the Flumph’s shiny pond, which is as still as a spoon, and looks very carefully at the reflection of that big floppy hat with the brim like a pancake. Something up there is waving a tiny, sticky hand!',
  'It’s the Zibble! As small as a jelly bean, with six bare feet, stripy ears and plum jam on its chin, it has been riding on {name}’s hat since breakfast, kicking off a sock every time it felt happy. “Zee-zee-zoo!” it sings. “What a view!”',
  'One Flumph, one Snorkelope, one Twelve-Toed Tizz, one Glub, one Bopple, one Zibble. Six! The whole Zibble-Zabble Zoo is found! And six teeny socks go back on six teeny feet, left, right, left, right, left, right, with a wiggle for luck.',
  'Now the Zibble has a thimble house, with a door and a flag and a jam jar for a pantry, on top of {name}’s hat. But whenever it’s happy, it kicks off its socks, pop, pop, pop! So the Tizz spends all day counting socks, and has never been happier in its life. Zee-zee-zoo!',
];

export default {
  id: 'zibble-zabble-zoo',
  title: 'The Zibble-Zabble Zoo',
  mood: 'daytime',
  genre: 'mysteries',
  voice: 'nonsense-bounce',
  touches: ['collect-them', 'shout-along'],
  blurb:
    'Keeper {name} runs a zoo of wonderfully odd creatures on Higgle Hill, but the tiny Zibble is missing! Follow the teeny socks, the empty jam jar and a kazoo-ish zee-zee-zoo to the answer.',
  lesson: 'Good detectives notice small things, and sometimes the answer is right on top of us.',
  artStyle:
    'Bouncy, loose ink-line drawings with flat bright fills in three inks only (tomato red, teal and sunflower yellow) on creamy paper, like an old-fashioned printed picture book: curly hills, a zigzag gate painted blue, pickle-shaped pine trees. The creatures are invented and round: the Flumph is a fuzzy yellow ball with springy legs, the Snorkelope a tall teal antelope with a trumpet-shaped nose, the Twelve-Toed Tizz a lanky striped thing with enormous bare feet, the Glub a blob in a puddle, the Bopple a polka-dot creature on a crate. The Zibble is jelly-bean small, red with stripy ears and six feet, and readers can spot it hiding on the brim of the child’s huge floppy hat in every picture from page 1. Cheerful, never scary.',
  scenes: [
    'Keeper {name} in a huge floppy hat opening the blue zoo gate on a curly hill; a tiny red dot on the hat brim.',
    'The Flumph bouncing, the Snorkelope snorting music notes, the Tizz counting twelve toes.',
    'The Glub and the Bopple in a roll-call line with one empty spot and a little name sign: ZIBBLE.',
    'A wiggly line of teeny striped socks across the path.',
    'An empty plum-jam jar, licked clean, by the Snorkelope’s pen.',
    'Everyone turning to look for a “zee-zee-zoo” sound drawn as wiggly lines near the child’s head.',
    'The Snorkelope humming a big low “Hoom,” looking hurt; the child pointing.',
    'The child thinking, with a dotted path showing socks, the jam jar and the sound all along the child’s own route.',
    'The child leaning over a shiny pond; the reflection shows something on the hat.',
    'Close-up of the jelly-bean Zibble on the hat brim, jam on its chin, waving.',
    'All six creatures in a happy row, the Zibble pulling on teeny socks.',
    'The Zibble’s thimble house with a flag on top of the child’s hat, riding off down the hill.',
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
      ask: 'Where should Keeper {name} look first for the Zibble: by the bouncy pond, or behind the Bopple’s box?',
      options: [
        {
          icon: '💧',
          label: 'The bouncy pond',
          line: '{name} hurries to the bouncy pond. No Zibble. But look down!',
        },
        {
          icon: '📦',
          label: 'Behind the box',
          line: '{name} peeks behind the Bopple’s box. No Zibble. But look down!',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How can {name} see the top of that big hat: peek in the shiny pond, or ask the tall Tizz to look?',
      options: [
        {
          icon: '🪞',
          label: 'Peek in the pond',
          line: '{name} tiptoes to the shiny pond to take a look.',
        },
        {
          icon: '🦶',
          label: 'Ask the tall Tizz',
          line: 'The tall Tizz points a long toe at the shiny pond. “Look there!”',
        },
      ],
    },
  ],
} satisfies StarterStory;
