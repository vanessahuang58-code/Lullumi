import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Breakfast time!',
  'Wheel! Whisk! Spring!',
  'Turn the crank!',
  'BOING! Splat!',
  'Oh no.',
  '“A flop is a first try!”',
  'Wobble, wobble, try again!',
  'Lumi jumps. Plop!',
  '{name} has an idea!',
  'Wobble, wobble, try again!',
  'Pancake rain!',
  'Wobble, wobble, WOW!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s morning, and everyone is still asleep. {name} has a plan. “I’ll make a machine that makes pancakes!”',
  '{name} and Lumi find some things to use. They get a bike wheel, a big spoon, a spring and lots of tape.',
  'They tape it all together. Then {name} turns the handle. Clank, whirr, whizz!',
  'BOING! The spring is too bouncy! The pancakes fly up. Splat! They stick to the ceiling!',
  'The family comes down. They all laugh. {name} feels small and sad.',
  'But Great-Aunt Ida doesn’t laugh. “It didn’t work the first time,” she says. “That’s okay! That’s how you learn. Try again!”',
  '“Wobble, wobble, try again!” {name} fixes the machine and turns the handle. That’s the crank. It pulls the spring. BOING! Now the pancakes fly out the window!',
  'Lumi is hungry. Lumi jumps up to get a pancake off the ceiling. It falls down and lands on a plate!',
  '“That’s it!” shouts {name}. “It’s okay if the pancakes fly! We just need plates to catch them!”',
  'They put plates all around. BOING! One pancake lands on Lumi’s head! “Wobble, wobble, try again!”',
  '{name} moves it just a little. BOING! It’s raining pancakes! One lands on every plate! Hooray!',
  '“It didn’t work the first time,” says {name}. “And then… WOW!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Saturday morning! The family’s still in bed. “I’ll build a breakfast machine,” is what {name} said.',
  'Lumi fetches the toolbox. {name} finds the bits: a bike wheel, an egg whisk, a spring, and tape for when it splits.',
  'Tape it, twist it, bolt it tight! Turn the crank with all your might! Clank! Whirr! The whisk goes whizz!',
  'BOING! goes the spring, and up the pancakes fly. Splat, splat, splat! They stick to the ceiling, way up high.',
  'Down come the family in slippers and gowns. They point and they laugh. {name} wears the biggest of frowns.',
  'But Great-Aunt Ida pulls her goggles down. “A flop is a first try!” she says. “Best flop in town!”',
  '“Wobble, wobble, try again!” {name} tightens every bolt. Crank! BOING! Out the window the pancakes jolt!',
  'Hungry Lumi leaps for a ceiling pancake. It peels off, flips in the air, and lands on a plate, just so!',
  '“That’s it!” shouts {name}. “The pancakes should fly! They just need somewhere to land.” Lumi spins the cake stand.',
  'Crank! BOING! A pancake lands on Lumi’s head, flat as a hat. “Wobble, wobble, try again!” A nudge to the left. Like that!',
  'FLING, flip, flop! Round goes the stand and down comes the rain: a pancake on every plate! Hooray, hooray again!',
  'Great-Aunt Ida writes in her book: “The Wobbly Wonder Machine. Flops: three. Pancakes: lots. Inventor: {name}. WOW!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Saturday morning! The family’s still asleep in bed. “I’ll build a breakfast-making, pancake-baking machine,” is what {name} said. “It will mix, it will flip, it will serve everyone!”',
  'Lumi drags out the toolbox, clinkety-clank. {name} gathers the bits: a bike wheel, an egg whisk, a big boingy spring, a ladle, and sticky tape for when it splits.',
  'Tape it, twist it, bolt it tight! Turn the crank with all your might! Clank goes the wheel and whirr goes the whisk, and the batter spins round, brisk, brisk, brisk!',
  'BOING! goes the spring, and the pancakes leap and fly! Splat! Splat! Splat! They stick to the ceiling, way up high. One, two, three, four, five, six, a whole flat pancake sky.',
  'Down come the family in slippers and gowns. They point at the ceiling and laugh like clowns. {name} doesn’t laugh. {name}’s cheeks go hot. “It’s a flop. The worst machine I’ve got.”',
  'But Great-Aunt Ida pushes her goggles up her nose. “A flop is a first try!” she says. “That’s how inventing goes.” In her notebook, every page says: “Try again!”',
  '“Wobble, wobble, try again!” {name} tightens every bolt and screw. Crank, crank, BOING! The pancakes sail out the window and into the birdbath. Plip, plop, two by two!',
  'Lumi, who is always hungry, gives one huge leap for a ceiling pancake. Lumi misses, but the pancake peels off, turns over once in the air, and lands on a plate. Plop! Golden side up.',
  '“That’s it!” shouts {name}. “The flinging isn’t the flop! The pancakes SHOULD fly. They just need somewhere to land!” Lumi sets every plate on the old spinning cake stand.',
  'Crank! BOING! A pancake lands on Lumi’s head, as flat as a hat. “Wobble, wobble, try again!” everyone shouts. {name} nudges the stand a tiny bit left. “Like that. One, two, three…”',
  'FLING, flip, flop! Round spins the cake stand, and down comes the pancake rain, landing soft on every plate. One for Dad, one for Gran, and one for Great-Aunt Ida too!',
  'Great-Aunt Ida writes in her old green notebook: “The Wobbly Wonder Machine. Flops: three. Pancakes: lots. Inventor: {name}.” And underneath, in big letters, {name} adds one more word: “WOW!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Saturday morning! The family’s still asleep in bed. “I’ll build a breakfast-making, pancake-baking machine,” is what {name} said. “It will mix and it will flip and it will serve everyone. Breakfast will be fun!”',
  'Lumi drags out the toolbox, clinkety-clank across the floor. {name} gathers the bits: a bike wheel, an egg whisk, a big boingy spring, a soup ladle, and sticky tape. Then {name} goes back for more.',
  'Tape it, twist it, bolt it tight! Turn the crank with all your might! Clank goes the wheel and whirr goes the whisk, and the batter spins round, brisk, brisk, brisk! The pan gets hot. Lumi’s ears go up.',
  'BOING! goes the spring, and the pancakes leap and fly! Splat! Splat! Splat! They stick to the ceiling, way up high. One, two, three, four, five, six, a whole flat pancake sky. Lumi blinks up at them.',
  'Down come the family in slippers and dressing gowns. They point at the ceiling and they laugh like clowns. But {name} doesn’t laugh, and {name}’s cheeks go hot. “It’s a flop,” says {name}. “The worst machine I’ve got.”',
  'But Great-Aunt Ida pushes her goggles up her nose. “A flop is a first try!” she says. “That’s how inventing goes.” She opens her old green notebook. On every page there’s a drawing, a crossing-out, and “Try again!”',
  '“Wobble, wobble, try again!” {name} tightens every bolt with Ida’s screwdriver, Mortimer. Crank, crank, BOING! The pancakes sail out the open window and into the garden birdbath. Plip, plop, two by two! The sparrows look very surprised.',
  'Lumi, who is always, always hungry, gives one huge leap for a ceiling pancake. Lumi misses, of course. But the pancake peels off, turns over once in the air, and lands on a plate, just so. Plop! Golden side up.',
  '“That’s it!” shouts {name}. “The flinging isn’t the flop! The pancakes SHOULD fly. They just need somewhere to land!” So {name} and Lumi set every plate out on the old spinning cake stand.',
  'Crank! BOING! A pancake lands on Lumi’s head, as flat and as floppy as a hat. Lumi tries to eat the hat. “Wobble, wobble, try again!” everyone shouts. {name} nudges the stand a tiny bit to the left. “Just like that. Ready? One, two, three…”',
  'FLING, flip, flop! FLING, flip, flop! Round spins the cake stand, and down comes the pancake rain, landing soft on every plate. One for Dad, one for Gran, and one for Great-Aunt Ida too. Even Lumi gets two!',
  'Great-Aunt Ida writes it all in her old green notebook: “The Wobbly Wonder Machine. Flops: three. Pancakes: lots and lots. Inventor: {name}.” And underneath, in big wobbly letters, {name} adds one more word: “WOW!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Saturday morning! The family’s still asleep upstairs in bed. “I’ll build a breakfast-making, pancake-baking wonder machine,” is what {name} said. “It will mix and it will flip and it will serve up everyone. Breakfast will be easy. Breakfast will be FUN!”',
  'Lumi drags out the old toolbox, clinkety-clank across the kitchen floor. {name} gathers up the bits: a bike wheel, an egg whisk, a big boingy spring, a soup ladle, a sieve, and a roll of sticky tape. Then {name} runs back for more.',
  'Tape it, twist it, bolt it tight! Turn the crank with all your might! Clank goes the wheel and whirr goes the whisk, and the batter spins round, brisk, brisk, brisk! The pan gets hot. The pancake bubbles. Lumi’s ears stand up. Here it comes…',
  'BOING! goes the great big spring, and the pancakes leap and fly! Splat! Splat! Splat! They stick to the kitchen ceiling, way, way up high. One, two, three, four, five, six, a whole flat, floppy pancake sky. Lumi blinks up at them and licks one lip.',
  'Down come the family in slippers and dressing gowns. They point at the ceiling and they laugh like circus clowns. But {name} doesn’t laugh, and {name}’s cheeks go hot. “It’s a flop,” says {name}, very quietly. “The very worst machine I’ve got. It’s going in the bin.”',
  'But Great-Aunt Ida, who used to mend clocks and calls her screwdriver Mortimer, pushes her goggles up her nose. “A flop is a first try!” she says. “That’s just how inventing goes.” She opens her old green notebook. On every page there’s a drawing, a big crossing-out, and the words “Try again!”',
  '“Wobble, wobble, try again!” shouts Great-Aunt Ida, handing over Mortimer, and {name} tightens every bolt and every screw. Crank, crank, BOING! The pancakes sail right out the open window and into the garden birdbath. Plip, plop, two by two! The sparrows look extremely surprised.',
  'Lumi, who is always, always hungry, has been staring at the ceiling this whole time. Now Lumi gives one huge leap. Lumi misses, of course. But the pancake peels off, turns over once in the air like an acrobat, and lands on a plate, just so. Plop! Golden side up.',
  '“That’s it!” shouts {name}. “The flinging isn’t the flop! The pancakes SHOULD fly up high. They just need somewhere soft to land!” So {name} and Lumi set every plate out on the old spinning cake stand, oil the wheel, and point the spring at the sky.',
  'Crank! BOING! A pancake lands right on Lumi’s head, as flat and as floppy as a sunhat, and Lumi tries to eat it. “Wobble, wobble, try again!” the whole family shouts. {name} nudges the cake stand a tiny bit to the left and counts, very carefully, “Just like that. Ready? One, two, three…”',
  'FLING, flip, flop! FLING, flip, flop! Round and round spins the cake stand, and down comes the golden pancake rain, landing soft on every single plate. One for Dad, one for Gran, and one for Great-Aunt Ida too. And Lumi, who was very patient, gets two!',
  'After breakfast, Great-Aunt Ida writes it all in her old green notebook: “The Wobbly Wonder Machine. Flops: three. Pancakes: lots and lots. Inventor: {name}.” And underneath, in big wobbly letters, {name} adds one more word: “WOW!” Then {name} turns the page. Next week: a juice machine.',
];

export default {
  id: 'wobbly-wonder-machine',
  title: 'The Wobbly Wonder Machine',
  mood: 'daytime',
  genre: 'robots',
  voice: 'rhyme-chant',
  touches: ['oops-to-wow', 'shout-along'],
  blurb:
    '{name} builds a pancake machine that flings breakfast onto the ceiling. With Great-Aunt Ida’s motto and Lumi’s help, every flop becomes the next try.',
  lesson: 'A flop is just a first try: try, fail, fix, and try again.',
  artStyle:
    'Busy, joyful pen-and-ink with bright watercolor washes and blueprint-paper end details: a sunny family kitchen with black-and-white floor tiles, a ceiling dotted with stuck golden pancakes, a contraption built from a red bike wheel, an egg whisk, a fat silver spring, a soup ladle, a sieve and lots of curling sticky tape. Little dotted motion lines and labelled arrows like an inventor’s sketchbook. Great-Aunt Ida is tall and bony with white hair in a bun, round brass goggles, a mustard cardigan and an old green notebook; the family wear slippers and stripy dressing gowns. Lumi is a small orange fox with a white-tipped tail. Warm buttery yellows, tomato red, sky blue; funny and never messy-gross.',
  scenes: [
    'Early morning kitchen, {name} in pajamas with a big idea and a pencil.',
    'Lumi dragging a toolbox; a pile of parts: bike wheel, whisk, spring, ladle, tape.',
    'The machine taking shape, {name} turning the crank, batter whirling.',
    'BOING! Pancakes flying up and sticking to the ceiling in a row.',
    'The family in dressing gowns pointing up and laughing; {name} frowning.',
    'Great-Aunt Ida in goggles showing her green notebook full of crossed-out drawings.',
    'Pancakes sailing out the window into a birdbath; startled sparrows.',
    'One ceiling pancake peeling off and landing on a plate, golden side up.',
    '{name} and Lumi setting plates on a spinning cake stand.',
    'A pancake landing on Lumi’s head like a hat; everyone shouting.',
    'Pancake rain falling neatly onto every plate around the table.',
    'Great-Aunt Ida writing in the notebook; {name} adding a big “WOW!”',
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
      ask: 'What should {name} add to the machine: a bicycle bell, or a squeaky rubber duck?',
      options: [
        {
          icon: '🛎️',
          label: 'A bicycle bell',
          line: '{name} adds a bicycle bell on top. Ting-ting!',
        },
        {
          icon: '🦆',
          label: 'A squeaky duck',
          line: '{name} adds a squeaky rubber duck on top. Squeak!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Wobble, wobble! What should {name} try next: a smaller spring, or a slower crank?',
      options: [
        {
          icon: '🌀',
          label: 'A smaller spring',
          line: '{name} swaps in a smaller spring. Boing! Still too high.',
        },
        {
          icon: '🐢',
          label: 'A slower crank',
          line: '{name} turns the crank very slowly. Creak! Still too high.',
        },
      ],
    },
  ],
} satisfies StarterStory;
