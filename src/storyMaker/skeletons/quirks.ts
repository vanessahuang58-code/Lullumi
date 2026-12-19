import type { Line } from '../template';

import type { Quirk } from './types';

const l = (tiny: string, core: string): Line => ({ tiny, core });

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
        'Messy helps!',
        'And out of those messy pockets came exactly the odd little thing they needed. Messy, but useful!',
      ),
    ],
  },
  {
    id: 'grumpy',
    who: 'a friend who is grumpy before snacks',
    calm: true,
    outline: [
      'The grumpy friend gets grumpier, and grumbles so loudly they miss something important.',
      'After a snack, the grumpy friend cracks a smile, and that smile is the funniest thing of the day.',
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
      'The distracted friend noticed something along the way that nobody else saw, and it matters.',
    ],
    lines: [
      l(
        'Ooh, a butterfly!',
        '{friend} could not stay focused. “Ooh, a butterfly!” And off {friend} wandered.',
      ),
      l(
        'What did you see?',
        'But on all that wandering, {friend} had noticed something nobody else saw, and it mattered.',
      ),
    ],
  },
  {
    id: 'nervous-joker',
    who: 'a friend who tells jokes when nervous',
    calm: true,
    outline: [
      'The nervous friend tells jokes at the worst time, and everyone loses their place.',
      'A joke at just the right time makes everyone brave again; the joker learns when to be serious, too.',
    ],
    lines: [
      l('A joke! Now?', '{friend} told jokes when nervous. Lots of jokes. At the worst times!'),
      l(
        'The right joke.',
        'Then {friend} told one joke at just the right time, and everyone felt brave again.',
      ),
    ],
  },
  {
    id: 'too-fast',
    who: 'a friend who always rushes',
    calm: false,
    outline: [
      'The rushing friend zooms ahead and takes the wrong turn.',
      'The rushing friend learns to wait for the others, and their speed helps at the very end.',
    ],
    lines: [
      l('Zoom! Wrong way!', '{friend} always rushed. Zoom! Right past the turn and the wrong way.'),
      l(
        'Fast helps!',
        'This time {friend} waited for everyone, and then that speed helped at the very end.',
      ),
    ],
  },
  {
    id: 'worrier',
    who: 'a friend who worries about everything',
    calm: true,
    outline: [
      'The worrier warns about everything, and nobody listens.',
      'The worrier was right about one thing, and their careful plan keeps everyone safe.',
    ],
    lines: [
      l(
        'What if, what if?',
        '{friend} worried about everything. “What if it rains? What if it’s sticky?” Nobody listened.',
      ),
      l(
        'The worrier was right!',
        '{friend} had been right about one thing, and that careful plan kept everyone safe.',
      ),
    ],
  },
  {
    id: 'show-off',
    who: 'a friend who loves to show off',
    calm: false,
    outline: [
      'The show-off does a fancy move and knocks something over.',
      "The show-off uses their fancy move for someone else this time, and it's even better.",
    ],
    lines: [
      l(
        'Ta-da! Crash!',
        '{friend} loved to show off. A fancy twirl, and crash! Over went the basket.',
      ),
      l(
        'A twirl for you.',
        'This time {friend} did the fancy twirl for someone else, and it was even better.',
      ),
    ],
  },
  {
    id: 'forgetful',
    who: 'a friend who forgets things',
    calm: true,
    outline: [
      'The forgetful friend forgets the most important part of the plan.',
      'The forgetful friend forgot the worry too, and goes ahead bravely when everyone else is stuck.',
    ],
    lines: [
      l(
        'Forgot again!',
        '{friend} forgot things. Today {friend} forgot the most important part of the plan!',
      ),
      l(
        'Forgot to worry!',
        '{friend} had forgotten to be worried too, so {friend} went ahead bravely when everyone else was stuck.',
      ),
    ],
  },
  {
    id: 'loud',
    who: 'a friend with a very loud voice',
    calm: false,
    outline: [
      'The loud friend whispers... loudly. Everybody hears.',
      "Their big voice is exactly what's needed to call everyone home.",
    ],
    lines: [
      l('A loud whisper!', '{friend} had a very loud voice. Even a whisper came out as a SHOUT!'),
      l('Call them home!', 'That big voice was just what was needed to call everyone home.'),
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
      l(
        'Never give up!',
        'Being stubborn turned into never giving up, and that kept everyone going.',
      ),
    ],
  },
  {
    id: 'clumsy',
    who: 'a friend who trips over everything',
    calm: true,
    outline: [
      'The clumsy friend trips, and a whole stack of things goes tumbling.',
      'One last trip knocks the final piece right into place. Ta-da!',
    ],
    lines: [
      l(
        'Trip! Tumble!',
        '{friend} tripped over everything. Trip, tumble, and down went a whole stack of things.',
      ),
      l('A lucky trip!', 'One last trip knocked the final piece right into place. Ta-da!'),
    ],
  },
  {
    id: 'collector',
    who: 'a friend who collects odd little things',
    calm: true,
    outline: [
      'The collector stops to pick up every shiny button, and they fall behind.',
      'One of those collected odd little things turns out to be the key.',
    ],
    lines: [
      l(
        'Ooh, a button!',
        '{friend} collected odd little things, and stopped to pick up every shiny button.',
      ),
      l('Just the thing!', 'One of those odd little things turned out to be the key.'),
    ],
  },
  {
    id: 'sleepy',
    who: 'a friend who falls asleep anywhere',
    calm: false,
    outline: [
      'The sleepy friend nods off in the middle of the adventure, and has to be carried.',
      'The sleepy friend dreamed the answer, and wakes up just in time to say it.',
    ],
    lines: [
      l('Zzz.', '{friend} could fall asleep anywhere. Right in the middle of the adventure! Zzz.'),
      l('A dream answer!', '{friend} woke up just in time, with the answer from a dream.'),
    ],
  },
  {
    id: 'question-asker',
    who: 'a friend who asks a hundred questions',
    calm: true,
    outline: [
      'The curious friend asks so many questions the plan never starts.',
      'The hundred-and-first question is the one that cracks it.',
    ],
    lines: [
      l(
        'Why? How? What?',
        '{friend} asked a hundred questions. Why? How? What if? The plan never started!',
      ),
      l('The best question.', 'And the hundred-and-first question was the one that cracked it.'),
    ],
  },
];
