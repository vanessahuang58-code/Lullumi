import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pat, pat. A snowball!',
  'Oops! Roll, roll!',
  'A mitten! Roll!',
  'A hat! Roll!',
  'A sled! Roll!',
  'A snowman! Roll!',
  'Rosco! Woof! Roll!',
  'Bunting! Roll!',
  '“Stop, snowball!”',
  'BUMP! So big!',
  '{name} sees a nose!',
  'Hats off! Woof!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is on top of a snowy hill. {name} makes a tiny snowball. Pat, pat, pat.',
  'Oops! The snowball falls. Roll, roll, roll, down the hill! It picks up more snow, so it gets bigger!',
  'It rolls over a blue mitten. The mitten sticks to the snow! Now it’s a mittened snowball!',
  'It rolls over a red hat. The hat sticks too! Now it’s a mittened, hatted snowball!',
  'It picks up a sled! Now it’s a mittened, hatted, sledding snowball!',
  'Bump! It rolls into a snowman and picks him up too! His carrot nose sticks out of the snow!',
  'Rosco the dog jumps on top for a ride. Woof! Now it’s a doggy snowball!',
  'It rolls right into town. It picks up a string of little flags. Flap, flap!',
  'Everyone runs after it. “Stop, snowball! That’s my hat! That’s my sled! That’s my dog!”',
  'BUMP! It stops in the middle of town. Now it’s HUGE!',
  '“What a mess!” everyone says. But {name} sees the carrot. “It’s not a mess. Look! It has a nose!”',
  'They all make it into a giant snow friend! Everyone gets their things back. But Rosco wants to stay on top. Woof!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On top of Hoot Hill, {name} pats a snowball, round and small, the size of a plum. Pat, pat, pat.',
  'Oops! The snowball slips out of {name}’s mittens. Roll, roll, roll, down Hoot Hill it goes!',
  'Bumpity-bump! It rolls over a blue mitten and picks it up. Now it’s a mittened snowball.',
  'Bumpity-bump! It rolls over a red bobble hat. Now it’s a mittened, hatted snowball.',
  'Bumpity-bump! It scoops up a wooden sled. Now it’s a mittened, hatted, sledding snowball, and it’s getting bigger.',
  'Bumpity-bump! It bumps into a snowman with a carrot nose. Now it’s a mittened, hatted, sledding, snowman-ish snowball.',
  'Rosco the dog leaps on top for a ride. Woof! A mittened, hatted, sledding, snowman-ish, doggy snowball!',
  'It rolls under a string of flags and wears them like a scarf, all the way down Kettle Street. Flap, flap!',
  'Everyone runs after it. “Stop, snowball! That’s my mitten! That’s my hat! That’s my sled! That’s my dog!”',
  'BUMP! The snowball stops in the town square, next to the clock. It is as tall as the bandstand!',
  'Everyone stares at the mess. But {name} spots the carrot poking out. “Look! It isn’t a mess. It has a nose!”',
  'Everyone pats and shapes, and there stands the biggest snow friend ever. Then everyone gets their things back. Except Rosco. Rosco stays on top. And Grandpa Ferdie drops his mitten again.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of Hoot Hill, the snow is fresh and squeaky. {name} pats a snowball, round and small, the size of a plum. Pat, pat, pat. A perfect little snowball.',
  'Oops! The snowball slips right out of {name}’s mittens. Roll, roll, roll, down Hoot Hill it goes, faster and faster! “Come back!”',
  'Bumpity-bump! It rolls over a blue mitten that Grandpa Ferdie dropped. (Grandpa Ferdie drops everything.) It picks it up. Now it’s a mittened snowball, and a little bigger.',
  'Bumpity-bump! It rolls over a red bobble hat that blew off the mail carrier. Now it’s a mittened, hatted snowball, and bigger still.',
  'Bumpity-bump! It scoops up a wooden sled, rope and all. Now it’s a mittened, hatted, sledding snowball, as big as a wheelbarrow.',
  'Bumpity-bump! It bumps into a schoolyard snowman with a carrot nose and swallows him up. Now it’s a mittened, hatted, sledding, snowman-ish snowball.',
  'Rosco the dog leaps on top for a ride, tail going like a flag. Woof! Now it’s a mittened, hatted, sledding, snowman-ish, doggy snowball!',
  'It rolls under the bunting at the bakery and wears the little flags like a scarf, all the way down Kettle Street. Flap, flap, flap!',
  'Everyone runs after it. “Stop, snowball! That’s my mitten! That’s my hat! That’s my sled! That’s my snowman! That’s my DOG!”',
  'BUMP! The snowball stops in the town square, right next to the old clock. It is as tall as the bandstand, and it doesn’t move.',
  'Everyone stares at the giant lumpy mess. Then {name} spots one small thing: a carrot, poking out at just the right height. “Look! It isn’t a mess. It has a nose!”',
  'Everyone pats and shapes, and there stands the biggest snow friend ever, wearing everything at once. Then everyone gets their things back. Except Rosco. Rosco stays on top. And Grandpa Ferdie drops his mitten again.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of Hoot Hill, the snow is fresh and squeaky under every boot. {name} pats a snowball, round and small, the size of a plum. Pat, pat, pat. A perfect little snowball.',
  'Oops! The snowball slips right out of {name}’s mittens. Roll, roll, roll, down Hoot Hill it goes, faster and faster, leaving a skinny track behind it. “Come back!”',
  'Bumpity-bump! It rolls over a blue mitten that Grandpa Ferdie dropped by the gate. Grandpa Ferdie drops everything. The snowball picks it up. Now it’s a mittened snowball, and a little bit bigger.',
  'Bumpity-bump! It rolls over a red bobble hat that blew off the mail carrier’s head. Now it’s a mittened, hatted snowball, and bigger still.',
  'Bumpity-bump! It scoops up a wooden sled, rope and all, from outside the library. Now it’s a mittened, hatted, sledding snowball, as big as a wheelbarrow.',
  'Bumpity-bump! It bumps into a schoolyard snowman with a carrot nose and swallows him up, coal buttons and all. Now it’s a mittened, hatted, sledding, snowman-ish snowball.',
  'Rosco the dog leaps on top for a ride, ears flying, tail going like a flag. Woof! Now it’s a mittened, hatted, sledding, snowman-ish, doggy snowball!',
  'It rolls under the bunting at Bumbleby’s Bakery and wears the little flags like a party scarf, all the way down Kettle Street. Flap, flap, flap! Bumpity-bump!',
  'Everyone runs after it, slipping and sliding. “Stop, snowball! That’s my mitten! That’s my hat! That’s my sled! That’s my snowman! That’s my DOG!”',
  'BUMP! The snowball stops in the town square, right next to the old clock. It is as tall as the bandstand, as round as the moon, and it doesn’t budge.',
  'Everyone stares at the giant lumpy mess. Then {name} spots one small thing: a carrot, poking out at just the right height. “Look! It isn’t a mess at all. It has a nose!”',
  'Everyone pats and shapes, and there stands the biggest snow friend ever, wearing everything at once. Then, one by one, everyone gets their things back. Except Rosco. Rosco stays on top. And Grandpa Ferdie? He drops his mitten again, right on the snow friend’s nose.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On top of Hoot Hill, the snow is fresh and squeaky under every boot, and the whole town is spread out below like a sugar-dusted cake. {name} pats a snowball, round and small, the size of a plum. A perfect little snowball.',
  'Oops! The snowball slips right out of {name}’s mittens. Roll, roll, roll, down Hoot Hill it goes, faster and faster, leaving a skinny track behind it like a zipper. “Come back!” shouts {name}.',
  'Bumpity-bump! It rolls over a blue mitten that Grandpa Ferdie dropped by the gate. (Grandpa Ferdie drops everything: mittens, keys, the end of his jokes.) The snowball picks it up, thumb sticking out like it’s waving. Now it’s a mittened snowball, and a little bit bigger.',
  'Bumpity-bump! It rolls over a red bobble hat that blew off the mail carrier’s head, and wears it at a jaunty tilt. Now it’s a mittened, hatted snowball, and bigger still.',
  'Bumpity-bump! It scoops up a wooden sled, rope and all, from outside the library steps. Now it’s a mittened, hatted, sledding snowball, as big as a wheelbarrow and twice as wobbly.',
  'Bumpity-bump! It bumps into a schoolyard snowman with a carrot nose and swallows him up, coal buttons and all, with a soft whumph. Now it’s a mittened, hatted, sledding, snowman-ish snowball.',
  'Rosco the dog leaps on top for a ride, ears flying, tail going like a flag in the wind. Woof! Woof! Now it’s a mittened, hatted, sledding, snowman-ish, doggy snowball, and Rosco has never been happier.',
  'It rolls under the bunting at Bumbleby’s Bakery and wears the little flags like a party scarf, all the way down Kettle Street, past the post office and the toy shop. Flap, flap, flap! Bumpity-bump!',
  'Everyone runs after it, slipping and sliding in a long, puffing line. “Stop, snowball! That’s my mitten! That’s my hat! That’s my sled! That’s my snowman! And that’s definitely my DOG!”',
  'BUMP! The snowball stops in the town square, right next to the old clock, just as it strikes twelve. It is as tall as the bandstand, as round as the moon, and it does not budge one inch.',
  'Everyone stares at the giant lumpy mess, puffing clouds of breath. Then {name} spots one small thing: a carrot, poking out at exactly the right height. “Look! It isn’t a mess at all. It has a nose!”',
  'Everyone pats and shapes and smooths, and there stands the biggest snow friend the town has ever seen, wearing everything at once. Then, one by one, everyone gets their things back. Except Rosco. Rosco stays on top until suppertime. And Grandpa Ferdie? He drops his mitten again, right on the snow friend’s nose, and decides it can keep it.',
];

export default {
  id: 'snowball-that-rolled-through-town',
  title: 'The Snowball That Rolled Through Town',
  mood: 'daytime',
  genre: 'seasons',
  voice: 'cumulative',
  touches: ['pile-up'],
  blurb:
    '{name}’s tiny snowball slips away down Hoot Hill and picks up a mitten, a hat, a sled, a snowman and one delighted dog on its way through town!',
  lesson: 'A mess can turn into something wonderful if you look for the good part.',
  artStyle:
    'Bright, snowy picture-book art in thick wax crayon and white gouache on toned blue-grey paper, so the snow looks chalky and real: a small hilly town with a clock in the square, a round bandstand, Bumbleby’s Bakery with paper bunting, a library with steps and a winding street called Kettle Street. The snowball grows bigger on every page, with things stuck in it at funny angles: a blue mitten, a red bobble hat, a wooden sled with a rope, a snowman’s coal buttons and carrot nose, a string of little flags. Rosco is a scruffy brown dog with one white ear, riding on top. Townspeople in bright scarves chase in a long line. Cold blues and whites with pops of red, yellow and green; bouncy and cheerful, nothing scary.',
  scenes: [
    '{name} patting a tiny snowball on top of Hoot Hill, the town below.',
    'The snowball slipping away down the hill, leaving a thin track.',
    'The snowball rolling over a blue mitten.',
    'A red bobble hat stuck on the growing snowball.',
    'A wooden sled poking out of the snowball.',
    'The snowball bumping into a surprised snowman.',
    'Rosco the dog riding on top, ears flying.',
    'Bunting from the bakery wrapped around it like a scarf on Kettle Street.',
    'Townspeople running and slipping after the snowball.',
    'The giant snowball stopped in the town square by the old clock.',
    '{name} pointing at a carrot poking out: a nose!',
    'The biggest snow friend ever, everyone taking their things back, Rosco on top.',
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
      ask: 'The snowball is getting away! How should {name} chase it?',
      options: [
        {
          icon: '🐧',
          label: 'Slide on my tummy',
          line: '{name} slides down the hill on a tummy. Wheee!',
        },
        {
          icon: '🏃',
          label: 'Run and hop',
          line: '{name} runs and hops through the snow. Puff, puff!',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'The snow friend needs a smile! What should {name} use?',
      options: [
        {
          icon: '🌲',
          label: 'Pinecones',
          line: '{name} gives the snow friend a smile made of pinecones.',
        },
        {
          icon: '🔘',
          label: 'Big buttons',
          line: '{name} gives the snow friend a smile made of big buttons.',
        },
      ],
    },
  ],
} satisfies StarterStory;
