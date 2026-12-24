import { line, type Line } from '../template';

import type { ChoiceTemplate, SolutionStyle, Toned } from './types';

/**
 * Story parts every kind shares. Slots: `{name}` is the child; `{buddy}` the
 * mascot who comes along; `{pal}` a second mascot; `{friend}` the new friend
 * from the idea; `{thing}`, `{toy}`, `{food}`, `{place}` and more come from the
 * ingredient lists. A slot names someone fully the first time it is read
 * ("a narwhal named Pip") and briefly after ("Pip").
 */

/** Page 1 for a daytime story. */
export const dayOpenings: readonly Toned[] = [
  {
    line: line(
      '{name} and {buddy} were {place}.',
      '{weather} {name} and {buddy} were {place}, ready for something wonderful to happen.',
    ),
  },
  {
    line: line(
      'Hello, {name}! Hello, {buddy}!',
      'It was an ordinary day {place}. {weather} {name} and {buddy} had no idea it was about to become the most unusual day ever.',
    ),
    tones: ['nonchalant', 'happy', 'exciting'],
  },
  {
    line: line(
      '{name} and {buddy} went out to play.',
      '“What shall we do today?” asked {buddy}. {name} looked around. They were {place}, and the day felt full of surprises.',
    ),
    tones: ['happy', 'curious', 'exciting'],
  },
  {
    line: line(
      'Look! {name} and {buddy}!',
      'Have you ever been {place}? {name} and {buddy} were there today. {weather}',
    ),
    tones: ['curious', 'happy', 'dreamy'],
  },
  {
    line: line(
      '{name} and {buddy} had a plan.',
      '{name} and {buddy} were {place} with a plan for the day, and it was a very good plan. {weather} But plans, as everyone knows, love to wiggle.',
    ),
    tones: ['nonchalant', 'happy'],
  },
  {
    line: line(
      '{name} and {buddy} sat and looked.',
      '{weather} {name} and {buddy} sat side by side {place}, watching the world go by and feeling a tiny bit like something was missing.',
    ),
    tones: ['bittersweet', 'dreamy'],
  },
  {
    line: line(
      'Something was going to happen!',
      '{buddy} sniffed the air and wiggled. “I can feel it, {name},” {buddy} whispered. “Something big is going to happen today.” They were {place}, and {weather}',
    ),
    tones: ['exciting', 'curious'],
  },
];

/** Page 1 for a bedtime story. */
export const nightOpenings: readonly Toned[] = [
  {
    line: line(
      'It was night. {name} was cozy.',
      'The sky had turned deep blue, and the first stars were blinking awake. {name} and {buddy} were {place}, all cozy and warm.',
    ),
  },
  {
    line: line(
      'Shh. The moon is up.',
      'Shh. The moon was up, round and silver. {weather} {name} and {buddy} were {place}, getting ready for a quiet night.',
    ),
    tones: ['cozy', 'dreamy'],
  },
  {
    line: line(
      '{name} gave a big yawn.',
      '{name} gave a long, slow yawn, and {buddy} gave one too. They were {place}, and the whole world was getting sleepy.',
    ),
    tones: ['cozy', 'nonchalant'],
  },
  {
    line: line(
      'Goodnight, sun. Hello, stars.',
      '“Goodnight, sun,” whispered {name}. “Hello, stars,” whispered {buddy}. They were {place}, and the night felt soft as a blanket.',
    ),
    tones: ['dreamy', 'cozy', 'bittersweet'],
  },
  {
    line: line(
      'The night was quiet.',
      'The night was so quiet that {name} could hear {buddy} breathing slowly, in and out. {weather} They were {place}.',
    ),
    tones: ['bittersweet', 'dreamy', 'curious'],
  },
];

/** Little weather or time-of-day sentences, for the opening. */
export const dayWeather: readonly string[] = [
  'The sun was shining.',
  'Fluffy white clouds drifted by.',
  'A warm breeze was blowing.',
  'Little raindrops pattered down.',
  'Snowflakes floated down like feathers.',
  'The morning was bright and new.',
  'Autumn leaves were crisp and golden.',
  'Spring flowers were popping up everywhere.',
  'A rainbow curved across the sky.',
  'The afternoon was warm and lazy.',
  'A silly wind kept blowing hats around.',
];

export const nightWeather: readonly string[] = [
  'The stars were twinkling.',
  'The moon was a thin, smiling slice.',
  'A soft, cool breeze was blowing.',
  'Gentle rain tapped on the window.',
  'Snow was falling quietly.',
  'Fireflies blinked in the dark.',
  'The clouds were tucked in for the night.',
];

/** Page 8: how the problem gets solved, by style. The clever style uses the plot's own clever fix. */
export const solutions: Readonly<Record<Exclude<SolutionStyle, 'clever'>, readonly Line[]>> = {
  kindness: [
    line(
      '{name} was kind. It worked!',
      '{name} knelt down and spoke softly. “It’s okay. We’re here to help.” That bit of kindness was all it took, and soon {fixed}.',
    ),
    line(
      '{name} gave a big hug.',
      '{name} remembered that everyone feels a bit wobbly sometimes. So {name} gave the biggest, gentlest hug. Little by little, {fixed}.',
    ),
    line(
      '{name} smiled. All was well.',
      'Instead of getting cross, {name} smiled and said, “Let’s try again, nice and slow, and nobody is in trouble.” And would you believe it? {fixed}.',
    ),
    line(
      '{name} said, “I’m here.”',
      '“I’m here,” said {name}, “and I’m not going anywhere.” Those kind words made everyone feel braver. In the end, {fixed}.',
    ),
  ],
  patience: [
    line(
      '{name} waited. Slowly, it worked.',
      '{name} took a big, slow breath. In, and out. Then {name} waited, very still and very patient. And slowly, slowly, {fixed}.',
    ),
    line(
      'Slow and steady. Yes!',
      '“Let’s not rush,” said {name}. They tried again, one tiny step at a time. On the very last try, {fixed}.',
    ),
    line(
      '{name} counted to ten.',
      '{name} counted to ten, very slowly. One, two, three... By the time {name} got to ten, everyone had calmed down, and soon {fixed}.',
    ),
  ],
  together: [
    line(
      'All together now. Yes!',
      '“Everybody, together!” called {name}. {buddy} pulled, {pal} pushed, and {friend} cheered. One, two, THREE! At last, {fixed}.',
    ),
    line(
      'They all helped. Hooray!',
      'Nobody could do it alone, but together they could. {name} held one end, {buddy} held the other, and {friend} sang a counting song. Before long, {fixed}.',
    ),
    line(
      'Friends help friends!',
      '“I can’t do it by myself,” said {name}. “Can you help?” Everyone came running. Many hands, paws and wings later, {fixed}.',
    ),
  ],
};

/** Words before the plot's own clever fix. */
export const cleverStarts: readonly Line[] = [
  line(
    '{name} had an idea!',
    '{name} stopped and noticed one small thing that everybody else had missed.',
  ),
  line('Wait! An idea!', '“Wait,” said {name}, eyes shining. “I have an idea.”'),
  line('{name} looked again.', '{name} looked again, very carefully, and spotted the answer.'),
];

/** What a story gently teaches, by how its problem was solved. */
export const lessons: Readonly<Record<SolutionStyle, readonly string[]>> = {
  kindness: [
    'A kind word can fix more than you think.',
    'Being gentle with others helps everyone feel safe.',
  ],
  clever: [
    'Looking closely at the little things can solve big problems.',
    'When you stop and think, you can find a clever way.',
  ],
  patience: [
    'Slow and steady works when rushing doesn’t.',
    'Waiting calmly can be the bravest thing to do.',
  ],
  together: [
    'Some things are only possible when we work together.',
    'Asking friends for help makes everyone stronger.',
  ],
};

/** Questions after page 2: what to do about what just started. */
export const firstChoices: readonly ChoiceTemplate[] = [
  {
    ask: 'What should {name} do?',
    options: [
      { icon: '🐾', label: 'Tiptoe closer', line: '{name} tiptoed closer, very quietly.' },
      { icon: '👋', label: 'Call out hello', line: '“Hello?” {name} called out.' },
    ],
  },
  {
    ask: 'Should {name} go and look?',
    options: [
      { icon: '🏃', label: 'Go right away', line: 'Off went {name}, as fast as can be!' },
      {
        icon: '🤔',
        label: 'Make a plan first',
        line: '{name} thought hard and made a plan first.',
      },
    ],
  },
  {
    ask: 'Who should lead the way?',
    options: [
      { icon: '⭐', label: '{name} leads', line: '{name} stepped out in front.' },
      { icon: '🐾', label: '{buddy} leads', line: '{buddy} went first, and {name} followed.' },
    ],
  },
  {
    ask: 'What should {name} bring along?',
    options: [
      { icon: '🔦', label: 'A flashlight', line: 'With a flashlight in hand, {name} set off.' },
      { icon: '🍪', label: 'A snack', line: 'With a snack in a pocket, {name} set off.' },
    ],
  },
  {
    ask: 'How should {name} feel about this?',
    options: [
      { icon: '😄', label: 'Excited!', line: '{name} grinned from ear to ear.' },
      { icon: '😮', label: 'Curious', line: '{name}’s eyes went wide with wonder.' },
    ],
  },
];

/** Questions after page 6: how to try again. */
export const secondChoices: readonly ChoiceTemplate[] = [
  {
    ask: 'What should {name} try now?',
    options: [
      { icon: '💡', label: 'Think it over', line: '{name} sat down to think it over.' },
      {
        icon: '💪',
        label: 'Try once more',
        line: '{name} rolled up both sleeves to try once more.',
      },
    ],
  },
  {
    ask: 'How can {name} feel brave?',
    options: [
      { icon: '🌬️', label: 'Take a big breath', line: '{name} took a big, brave breath.' },
      { icon: '🤝', label: 'Hold {buddy}’s paw', line: '{name} held {buddy}’s paw tight.' },
    ],
  },
  {
    ask: 'What should they do next, {name}?',
    options: [
      { icon: '🎵', label: 'Sing a brave song', line: 'They sang a brave little song together.' },
      { icon: '👀', label: 'Look around', line: 'They looked all around for an answer.' },
    ],
  },
  {
    ask: 'Should {name} keep going?',
    options: [
      { icon: '🚶', label: 'Keep going', line: '“We won’t give up,” said {name}.' },
      {
        icon: '🫖',
        label: 'Rest a moment',
        line: 'They rested for a moment, then {name} stood up, ready.',
      },
    ],
  },
];

/** Extra sentences for older readers, by what a page is about. */
export const extras = {
  place: [
    'All around, {name} could see {place.see}.',
    'Everywhere {name} looked, there was something to see: {place.see}.',
    'Somewhere nearby, {name} could hear {place.hear}.',
    '{name} listened very quietly and heard {place.hear}.',
  ],
  smell: ['The air smelled of {place.smell}.', 'Mmm. It smelled like {place.smell}.'],
  buddy: [
    '{buddy} gave a little hop of surprise.',
    '{buddy}’s ears stood straight up.',
    '“Well, that’s new,” said {buddy}.',
    '{buddy} looked at {name}, and {name} looked at {buddy}.',
  ],
  worry: [
    '{name} felt a bit {worry}, but only a bit.',
    'Feeling {worry} is okay. {name} felt it too, and kept going anyway.',
    '{name}’s tummy did a little flip.',
  ],
  happy: [
    '{name} felt {feeling} all the way down to the toes.',
    'Everyone felt {feeling}.',
    'It was the kind of moment you want to keep forever.',
  ],
  food: [
    'Later, everyone shared {place.food}. Yum!',
    'Someone had brought {place.food}, and it tasted like a happy ending.',
  ],
  sound: ['Something close by went {sound}!', 'Then came a sound: {sound}!'],
} as const;

export type ExtraPool = keyof typeof extras;

/** Names for new friends who come without one. */
export const friendNames: readonly string[] = [
  'Pip',
  'Bo',
  'Tilly',
  'Mo',
  'Juniper',
  'Ziggy',
  'Pickle',
  'Noodle',
  'Biscuit',
  'Clover',
  'Sprout',
  'Wren',
  'Dottie',
  'Fig',
  'Pepper',
  'Bean',
  'Marlo',
  'Kiki',
  'Oti',
  'Suki',
  'Taro',
  'Lulu',
  'Rafi',
  'Momo',
  'Nia',
  'Ollie',
  'Penny',
  'Remy',
  'Sami',
  'Tumble',
];

/** Surprise moments that can happen in any lively story, for page 5 now and then. */
export const wildcards: readonly Line[] = [
  line(
    'Then gravity took a nap!',
    'And then, out of nowhere, gravity took a nap! Everyone floated up, up, up, laughing, until it woke up again with a yawn.',
  ),
  line(
    'The snow was sugar!',
    'Then it began to snow. {name} caught a flake on the tongue. Sweet! The snow was sugar!',
  ),
  line(
    'The map was upside down!',
    '{buddy} looked at the map, then turned it around. “Oh! We had it upside down the whole time!”',
  ),
  line(
    'Everyone talked backwards!',
    'For one whole minute, everyone could only talk backwards. “Olleh!” said {buddy}. “Olleh!” giggled {name}.',
  ),
  line(
    'The trees started dancing!',
    'Then the trees started dancing, swishing their branches left and right, just for a moment, before standing still again as if nothing had happened.',
  ),
  line(
    'A cloud sneezed!',
    'Above them, a little cloud sneezed. ACHOO! Out came a shower of glitter.',
  ),
  line(
    'Their shadows ran ahead!',
    'Their shadows got so excited that they ran on ahead, waving for everyone to hurry up.',
  ),
];
