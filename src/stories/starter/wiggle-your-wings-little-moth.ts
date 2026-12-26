import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Moonmoths!',
  'Wiggle, wiggle, wiggle!',
  'One more wiggle, Smidge!',
  'Now… slow… wiggle.',
  'Stretch like the moon. Plop!',
  'Tap… tap… nose.',
  'Sway… sway… tree.',
  'Smidge can’t stop.',
  'Breathe in. Wings up.',
  'Breathe out. Wings down.',
  'Goodnight, moths.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The Moonmoths land on {name}’s washing line. Time for the sleepy song!',
  '“Wiggle your wings! Wiggle, wiggle, wiggle! Fast, fast, fast!”',
  'Little Smidge does one extra wiggle. And one more. And one more.',
  '“Now slow… wiiiggle… your… wiiings.” Smidge is still going fast.',
  '“Stretch like the moon.” Smidge stretches too far. Plop! Onto a sock.',
  '“Tap your nose. Tap… tap…” Smidge taps {name}’s nose instead.',
  '“Sway like a sleepy tree. Side… to… side.” Swaaay.',
  '“I can’t stop wiggling!” says Smidge. {name} has an idea.',
  '“Breathe in,” says {name}. “Wings go up. That’s a wiggle too.”',
  '“Breathe out. Wings go down.” In… and out. Slower… and slower.',
  'Goodnight, Smidge. Goodnight, Moonmoths. Goodnight, snoring Grandmoth Oswald.',
  'Luna’s glow goes soft. The washing line is still. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'When the moon comes up, the Moonmoths land on {name}’s washing line, between a sock and some pajamas. Luna the star pup glows. Time for the sleepy song!',
  'Verse one! “Wiggle your wings, wiggle, wiggle, wiggle! Fast, fast, fast!” {name} wiggles too. Can you wiggle with them?',
  'Little Smidge, the smallest moth, always does one extra wiggle. And one more. Old Grandmoth Oswald is asleep already.',
  'Verse two! “Now slow… wiiiggle… your… wiiings.” Everybody slows down. Everybody except Smidge. Wiggle-wiggle-wiggle!',
  'Verse three! “Stretch like the moon, round and wide.” Smidge stretches so far she tips off the line. Plop! Onto the soft sock.',
  'Verse four, slower. “Tap your nose. Tap… tap… tap.” Smidge flutters over and taps {name}’s nose instead. It tickles.',
  'Verse five, slower still. “Sway like a sleepy tree. Side… to… side.” Even the apple tree sways along.',
  '“I can’t stop wiggling,” sighs Smidge. Then {name} notices something. When Smidge yawns, her wings lift up, all by themselves.',
  'The last verse is only breathing. “Breathe in,” whispers {name}, “and your wings go up. That’s the slowest wiggle of all.”',
  '“Breathe out… and your wings go down.” In… and out. Smidge’s wings rise and fall, slower, and slower, and slower.',
  'Goodnight, Smidge. Goodnight, Moonmoths. Goodnight, Grandmoth Oswald, still snoring, fzzz, since verse one.',
  'Luna’s glow goes soft and dim. The washing line is still. The moon is still. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'When the moon comes up, the Moonmoths come floating down to {name}’s garden and land on the washing line, between a stripy sock and some pajamas. Luna the star pup glows. Time for the sleepy song!',
  'Verse one, nice and fast! “Wiggle your wings, wiggle, wiggle, wiggle! Fast, fast, fast!” {name} wiggles fingers like wings. Can you wiggle with them? Wiggle, wiggle, wiggle!',
  'Little Smidge, the smallest moth, always does one extra wiggle at the end. And one more. And one more after that. Down the line, old Grandmoth Oswald is already asleep.',
  'Verse two, a bit slower. “Now slow… wiiiggle… your… wiiings.” Everybody slows down. Everybody except Smidge, who goes wiggle-wiggle-wiggle-wiggle, very fast and very pleased.',
  'Verse three. “Stretch like the moon, round and wide.” Everyone stretches their wings up high. Smidge stretches so far that she tips right off the line. Plop! Onto the soft stripy sock.',
  'Verse four, slower. “Tap your nose. Tap… tap… tap.” Smidge flutters up, forgets which nose is hers, and taps {name}’s nose instead. It tickles. Ah… ah… no sneeze.',
  'Verse five, slower still. “Sway like a sleepy tree. Side… to… side… to… side.” Everyone sways. Even the old apple tree at the end of the garden sways along, creak, creak.',
  '“I can’t stop wiggling,” sighs Smidge, a little sad. Then {name} notices something small. Every time Smidge yawns, her silver wings lift up, all by themselves, and float down again.',
  'So the last verse is only breathing. “Breathe in,” whispers {name}, “and your wings go up. That’s a wiggle too. It’s the slowest wiggle of all.” Can you breathe in?',
  '“Breathe out… and your wings go down.” In… and out. In… and out. Smidge’s wings rise and fall, rise and fall, slower, and slower, and slower, until…',
  'Goodnight, Smidge. Goodnight, Moonmoths, all in a row. Goodnight, Grandmoth Oswald, who has been snoring, fzzz, fzzz, ever since verse one.',
  'Luna’s glow goes soft, and softer, and dim. The washing line is still. The sock is still. The moon is still. Breathe in… breathe out. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'When the moon comes up, the Moonmoths come floating down to {name}’s garden, soft and silver, and land on the washing line, between a stripy sock and some pajamas. Luna the star pup glows. Time for the sleepy song!',
  'Verse one, nice and fast! “Wiggle your wings, wiggle, wiggle, wiggle! Fast, fast, fast!” {name} wiggles fingers like wings, then elbows, then toes. Can you wiggle with them? Wiggle, wiggle, wiggle!',
  'Little Smidge, the smallest moth, always does one extra wiggle at the end of every song. And one more. And one more after that. Down the line, old Grandmoth Oswald is already fast asleep.',
  'Verse two, a bit slower. “Now slow… wiiiggle… your… wiiings.” Everybody slows right down. Everybody except Smidge, who goes wiggle-wiggle-wiggle-wiggle, very fast and very pleased with herself.',
  'Verse three. “Stretch like the moon, round and wide.” Everyone stretches their wings up high and round. Smidge stretches so far that she tips right off the line. Plop! Onto the soft stripy sock. She is fine.',
  'Verse four, slower. “Tap your nose. Tap… tap… tap.” Smidge flutters up, forgets which nose is hers, and taps {name}’s nose instead. It tickles. Ah… ah… ah… no sneeze. Phew.',
  'Verse five, slower still. “Sway like a sleepy tree. Side… to… side… to… side.” Everyone sways. Even the old apple tree at the end of the garden sways along, creak… creak.',
  '“I can’t stop wiggling,” sighs Smidge, a little sad. Then {name} notices something small. Every time Smidge yawns, her silver wings lift up, all by themselves, and float slowly down again.',
  'So the last verse is only breathing. “Breathe in,” whispers {name}, “and your wings go up. That’s a wiggle too, Smidge. It’s the slowest wiggle of all.” Can you breathe in, nice and slow?',
  '“Breathe out… and your wings go down.” In… and out. In… and out. All along the washing line, silver wings rise and fall, rise and fall, slower, and slower, and slower, until…',
  'Goodnight, Smidge, curled up on the sock. Goodnight, Moonmoths, all in a row. Goodnight, Grandmoth Oswald, who has been snoring, fzzz, fzzz, ever since verse one.',
  'Luna’s glow goes soft, and softer, and dim. The washing line is still. The sock is still. The apple tree is still. Breathe in… breathe out. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'When the moon comes up, the Moonmoths come floating down to {name}’s garden, soft and silver as dandelion fluff, and land on the washing line, between a stripy sock and some pajamas. Luna the star pup glows. Time for the sleepy song!',
  'Verse one, nice and fast! “Wiggle your wings, wiggle, wiggle, wiggle! Fast, fast, fast!” {name} wiggles fingers like wings, then elbows, then toes, then everything at once. Can you wiggle with them? Wiggle, wiggle, wiggle!',
  'Little Smidge, the smallest moth, always does one extra wiggle at the end of every song. And one more. And one more after that, just in case. Down the line, old Grandmoth Oswald is already fast asleep, upside down.',
  'Verse two, a bit slower. “Now slow… wiiiggle… your… wiiings.” Everybody slows right down, like honey off a spoon. Everybody except Smidge, who goes wiggle-wiggle-wiggle-wiggle, very fast and very pleased with herself.',
  'Verse three. “Stretch like the moon, round and wide.” Everyone stretches their wings up high and round. Smidge stretches so far that she tips right off the line. Plop! Onto the soft stripy sock. She is fine. The sock is fine too.',
  'Verse four, slower. “Tap your nose. Tap… tap… tap.” Smidge flutters up, forgets which nose is hers, and taps {name}’s nose instead, very gently. It tickles. Ah… ah… ah… no sneeze. Phew.',
  'Verse five, slower still. “Sway like a sleepy tree. Side… to… side… to… side.” Everyone sways in the cool night air. Even the old apple tree at the end of the garden sways along, creak… creak.',
  '“I can’t stop wiggling,” sighs Smidge, a little bit sad, a little bit tired. Then {name} notices something small. Every time Smidge yawns, her silver wings lift up, all by themselves, and float slowly down again.',
  'So the last verse has no words at all, only breathing. “Breathe in,” whispers {name}, “and your wings go up. That’s a wiggle too, Smidge. It’s the slowest wiggle of all.” Can you breathe in, nice and slow?',
  '“Breathe out… and your wings go down.” In… and out. In… and out. All along the washing line, silver wings rise and fall, rise and fall, slower, and slower, and slower, like the sea far away, until…',
  'Goodnight, Smidge, curled up on the sock, one wing still twitching. Goodnight, Moonmoths, all in a row. Goodnight, Grandmoth Oswald, who has been snoring, fzzz, fzzz, ever since verse one.',
  'Luna’s glow goes soft, and softer, and dim. The washing line is still. The sock is still. The apple tree is still, and the moon is still. Breathe in… breathe out. Goodnight, {name}.',
];

export default {
  id: 'wiggle-your-wings-little-moth',
  title: 'Wiggle Your Wings, Little Moth',
  mood: 'bedtime',
  genre: 'sleepy',
  voice: 'sing-along',
  touches: ['dance-break', 'slow-down'],
  blurb:
    'A bedtime sing-along with the Moonmoths on {name}’s washing line: wiggle, stretch, tap and sway, each verse slower, until little Smidge, who can never stop wiggling, finds the slowest wiggle of all.',
  lesson: 'Slow, deep breaths help a busy body settle down for sleep.',
  artStyle:
    'Hushed night picture-book art in soft pastel chalk on deep blue paper, with dusty, glowing edges: a moonlit back garden with a long washing line, wooden pegs, a stripy sock and a pair of pajamas, and an old apple tree at the end. Midnight blue, silver, lilac and a warm buttery moon. The Moonmoths are small round fluffy moths with feathery antennae and glowing silver-lilac wings; Smidge is the tiniest, with one wonky antenna and wings that are always a blur; Grandmoth Oswald is big, grey and fluffy and sleeps upside down from a peg. Luna is a small grey wolf pup with a glowing gold star on her head and a gentle golden glow that dims page by page. Each spread gets darker, softer and quieter, with fewer lines.',
  scenes: [
    'Moonmoths floating down to the washing line under a big moon; Luna glowing.',
    'All the moths wiggling fast; {name} wiggling fingers like wings.',
    'Smidge doing extra wiggles; Grandmoth Oswald asleep upside down.',
    'Everyone moving slowly; Smidge a happy blur.',
    'Smidge tipping off the line onto a stripy sock.',
    'Smidge tapping {name}’s nose.',
    'The moths, {name} and the apple tree swaying side to side.',
    'Smidge mid-yawn, wings lifting by themselves; {name} noticing.',
    '{name} breathing in with arms rising like wings.',
    'A row of moths with wings slowly rising and falling.',
    'Smidge curled on the sock; Grandmoth Oswald snoring.',
    'A still, dim garden; Luna’s glow soft; the washing line asleep.',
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
      ask: 'What else should {name} wiggle with the Moonmoths: toes, or ears?',
      options: [
        {
          icon: '🦶',
          label: 'Wiggle toes',
          line: '{name} wiggles ten little toes, fast, fast, fast.',
        },
        {
          icon: '👂',
          label: 'Wiggle ears',
          line: '{name} tries to wiggle both ears. Almost!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What kind of sleepy tree should {name} be: a tall pine, or a round apple tree?',
      options: [
        {
          icon: '🌲',
          label: 'A tall pine',
          line: '{name} stands tall as a pine tree, arms up, ready to sway.',
        },
        {
          icon: '🍎',
          label: 'An apple tree',
          line: '{name} is a round apple tree, arms wide, ready to sway.',
        },
      ],
    },
  ],
} satisfies StarterStory;
