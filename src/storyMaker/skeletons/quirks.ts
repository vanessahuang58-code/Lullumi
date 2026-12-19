import { line as l } from '../template';

import type { Quirk } from './types';

/**
 * A small flaw of the new friend that ripples through the plot (Vanessa's
 * "crunch" rule): it causes a slip on page 4 and pays off on page 9.
 */
export const quirks: readonly Quirk[] = [
  {
    id: 'messy',
    who: 'a friend who is very messy',
    calm: true,
    outline: [
      "The messy friend's pockets spill at the worst moment, and things roll everywhere.",
      'The messy pockets have exactly the odd little thing they need. Messy, but useful!',
    ],
    lines: [
      l(
        'Plip, plop, clatter!',
        '{friend} was very messy. Plip, plop, clatter! Things kept falling out of every pocket.',
      ),
      l(
        'Pockets empty!',
        'At last {friend} emptied those messy pockets. Out came a button, a crumb and one very surprised snail!',
      ),
    ],
  },
  {
    id: 'grumpy',
    who: 'a friend who is grumpy before snacks',
    calm: true,
    outline: [
      'The grumpy friend gets grumpier, and grumbles so loudly they miss something important.',
      'After a snack, the friend cracked a smile. It was the funniest thing all day.',
    ],
    lines: [
      l(
        'Grumble, grumble.',
        '{friend} got grumpy before snack time, and grumbled so loudly that nobody heard the important part.',
      ),
      l(
        'A grumpy smile.',
        'After a snack, {friend} cracked a smile. It was the funniest thing all day.',
      ),
    ],
  },
  {
    id: 'distracted',
    who: "a friend who can't stay focused",
    calm: true,
    outline: [
      'The easily distracted friend wanders off after a butterfly, and the plan wobbles.',
      'Later, the friend wandered off one more time, and came back with a flower for everyone.',
    ],
    lines: [
      l(
        'Ooh, a butterfly!',
        '{friend} could not stay focused. “Ooh, a butterfly!” And off {friend} wandered.',
      ),
      l(
        'A flower for you.',
        'Later, {friend} wandered off one more time, and came back with a flower for everyone.',
      ),
    ],
  },
  {
    id: 'nervous-joker',
    who: 'a friend who tells jokes when nervous',
    calm: true,
    outline: [
      'The nervous friend tells jokes at the worst time, and everyone loses their place.',
      'Later, the joker saves the very best joke for last. Everyone groans, then giggles.',
    ],
    lines: [
      l('A joke! Now?', '{friend} told jokes when nervous. Lots of jokes. At the worst times!'),
      l(
        'The best joke!',
        'Later, {friend} saved the very best joke for last. Everyone groaned, and then everyone giggled.',
      ),
    ],
  },
  {
    id: 'too-fast',
    who: 'a friend who always rushes',
    calm: false,
    outline: [
      'The rushing friend zooms ahead and takes the wrong turn.',
      'This time the friend waited for everyone, and they all walked the last bit together, slow and happy.',
    ],
    lines: [
      l('Zoom! Wrong way!', '{friend} always rushed. Zoom! Right past the turn and the wrong way.'),
      l(
        'Slow and happy.',
        'This time {friend} waited for everyone, and they all walked the last bit together, slow and happy.',
      ),
    ],
  },
  {
    id: 'worrier',
    who: 'a friend who worries about everything',
    calm: true,
    outline: [
      'The worrier warns about everything, and nobody listens.',
      '“See?” said the friend. “Nothing to worry about after all.” Then the friend started worrying about what was for dinner.',
    ],
    lines: [
      l(
        'What if, what if?',
        '{friend} worried about everything. “What if it rains? What if it’s sticky?” Nobody listened.',
      ),
      l(
        'Nothing to worry about!',
        '“See?” said {friend}. “Nothing to worry about after all.” Then {friend} started worrying about what was for dinner.',
      ),
    ],
  },
  {
    id: 'show-off',
    who: 'a friend who loves to show off',
    calm: false,
    outline: [
      'The show-off does a fancy move and knocks something over.',
      'This time the friend did the fancy twirl just to make everyone smile, and it worked.',
    ],
    lines: [
      l(
        'Ta-da! Crash!',
        '{friend} loved to show off. A fancy twirl, and crash! Over went the basket.',
      ),
      l(
        'A twirl for you.',
        'This time {friend} did the fancy twirl just to make everyone smile, and it worked.',
      ),
    ],
  },
  {
    id: 'forgetful',
    who: 'a friend who forgets things',
    calm: true,
    outline: [
      'The forgetful friend forgets the most important part of the plan.',
      'The forgetful friend soon forgets all about the trouble, and remembers only the fun parts.',
    ],
    lines: [
      l(
        'Forgot again!',
        '{friend} forgot things. Today {friend} forgot the most important part of the plan!',
      ),
      l(
        'Forgot the trouble!',
        'And {friend}? {friend} soon forgot all about the trouble, and remembered only the fun parts.',
      ),
    ],
  },
  {
    id: 'loud',
    who: 'a friend with a very loud voice',
    calm: false,
    outline: [
      'The loud friend whispers... loudly. Everybody hears.',
      '“HOORAY!” shouted the friend, so loudly that everyone cheered too.',
    ],
    lines: [
      l('A loud whisper!', '{friend} had a very loud voice. Even a whisper came out as a SHOUT!'),
      l('HOORAY!', '“HOORAY!” shouted {friend}, so loudly that everyone cheered too.'),
    ],
  },
  {
    id: 'stubborn',
    who: 'a friend who never gives up (ever)',
    calm: true,
    outline: [
      "The stubborn friend won't try any plan but their own.",
      'Stubbornness turns into not giving up, and that keeps them going when it matters.',
    ],
    lines: [
      l(
        'My plan only!',
        '{friend} would only try one plan: the one {friend} thought of first. Hmm.',
      ),
      l('Two plans!', '“Next time,” said {friend}, “maybe two plans are better than one.”'),
    ],
  },
  {
    id: 'clumsy',
    who: 'a friend who trips over everything',
    calm: true,
    outline: [
      'The clumsy friend trips, and a whole stack of things goes tumbling.',
      'One last trip, and the friend landed in a soft pile of leaves. Everyone laughed, even the friend.',
    ],
    lines: [
      l(
        'Trip! Tumble!',
        '{friend} tripped over everything. Trip, tumble, and down went a whole stack of things.',
      ),
      l(
        'Soft landing!',
        'One last trip, and {friend} landed in a soft pile of leaves. Everyone laughed, even {friend}.',
      ),
    ],
  },
  {
    id: 'collector',
    who: 'a friend who collects odd little things',
    calm: true,
    outline: [
      'The collector stops to pick up every shiny button, and they fall behind.',
      'The friend picked up one more odd little thing, to remember the day by.',
    ],
    lines: [
      l(
        'Ooh, a button!',
        '{friend} collected odd little things, and stopped to pick up every shiny button.',
      ),
      l(
        'One more treasure.',
        '{friend} picked up one more odd little thing, to remember the day by.',
      ),
    ],
  },
  {
    id: 'sleepy',
    who: 'a friend who falls asleep anywhere',
    calm: false,
    outline: [
      'The sleepy friend nods off in the middle of the adventure, and has to be carried.',
      'Then the friend curled up and fell fast asleep, with a great big smile. Zzz.',
    ],
    lines: [
      l('Zzz.', '{friend} could fall asleep anywhere. Right in the middle of the adventure! Zzz.'),
      l(
        'Sweet dreams!',
        'Then {friend} curled up and fell fast asleep, with a great big smile. Zzz.',
      ),
    ],
  },
  {
    id: 'question-asker',
    who: 'a friend who asks a hundred questions',
    calm: true,
    outline: [
      'The curious friend asks so many questions the plan never starts.',
      'And the friend had one more question: “Can we do it all again tomorrow?”',
    ],
    lines: [
      l(
        'Why? How? What?',
        '{friend} asked a hundred questions. Why? How? What if? The plan never started!',
      ),
      l(
        'One more question!',
        'And {friend} had one more question: “Can we do it all again tomorrow?”',
      ),
    ],
  },
];
