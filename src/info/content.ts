import type { Mood } from '@/stories/catalog';

/** The words on the pages about Lullumi. First drafts: change them here. */

/** The first things a new parent asks: these are on the front page too. */
export const firstQuestions = [
  {
    question: 'Who is Lullumi for?',
    answer:
      'Children ages 3 to 8 and the grown-ups who read with them. Bedtime stories are slow and cozy. Daytime stories are playful adventures.',
  },
  {
    question: 'What does it cost?',
    answer: 'Lullumi is free to use right now.',
  },
  {
    question: 'What do we need?',
    answer: 'Any phone, tablet or computer with a web browser.',
  },
] as const;

/** Where parents write to us. */
export const supportEmail = 'support@lullumi.app';

/** Every question on the Contact page. */
export const questions = [
  ...firstQuestions,
  {
    question: 'How does my child become the hero?',
    answer:
      'Type your child’s name when you open a book, and the story is told about them. You can change it any time.',
  },
  {
    question: 'Can we make our own story?',
    answer:
      'Yes. Type an idea in the box on the home page and tap Make my story. Lullumi mixes a brand-new book from it.',
  },
  {
    question: 'Will the words be right for my child?',
    answer:
      'Pick your child’s school grade while reading, and Lullumi swaps in words that fit. You can make them a little easier or harder.',
  },
  {
    question: 'How do you keep my child safe?',
    answer:
      'Words that aren’t for stories are kept out of new ones. If a child types something worrying, Lullumi gently asks them to talk to a grown-up and leaves you a note under For grown-ups.',
  },
  {
    question: 'Where is our information kept?',
    answer: 'Names, settings and the stories you make stay on your own device.',
  },
] as const;

/** The first words on the front page. */
export const welcome = {
  headline: 'Stories where your child is the hero',
  line: 'Calm, read-along adventures for ages 3 to 8, for bedtime and for big afternoons.',
} as const;

/** The front page's three steps of how a story works. */
export const howItWorks = {
  hero: {
    title: 'Make your hero',
    text: 'Try it now: type your child’s name, pick a simple look, and read a book about them. The full character maker comes with a free account.',
  },
  book: {
    title: 'Open a book',
    /** `count` is how many stories the shelves have; the promise rounds it down. */
    text: (count: number) =>
      `Pick from more than ${Math.floor((count - 1) / 10) * 10} stories, with words that fit their grade.`,
  },
  choice: { title: 'Choose what happens', text: 'Your child decides where the story goes next.' },
} as const;

/** Why a parent can relax. Say only what is true of the app today. */
export const promises = [
  { title: 'No ads', text: 'Nothing for sale pops up while your child reads.' },
  {
    title: 'A real ending',
    text: 'Every story finishes, so it is easy to say goodnight.',
  },
  { title: 'Kept at home', text: 'Names and made stories stay on your own device.' },
  {
    title: 'You hold the key',
    text: 'You choose how many new stories they can make each day.',
  },
] as const;

export const mission = {
  promise: 'We help every child fall in love with reading, by making them the hero of the story.',
  beliefs: [
    {
      icon: '🦊',
      title: 'Every child is the hero',
      text: 'Children lean in when the story is about them. Their name and their ideas belong on the page.',
    },
    {
      icon: '🌙',
      title: 'Calm comes first',
      text: 'Relaxing first, fun second, with learning woven in. Our stories have clear endings, and nothing pushes a child to keep going.',
    },
    {
      icon: '📚',
      title: 'Reading grows with them',
      text: 'Words fit the grade your child is in, and stretch as they do.',
    },
    {
      icon: '💛',
      title: 'Families read together',
      text: 'The best part of a story is sharing it. Lullumi is made for grown-ups and children side by side.',
    },
  ],
} as const;

/** The page about Lullumi's world, by night and by day. */
export const world = {
  intro:
    'High above the clouds is the place where our stories live. It changes slowly from night to day, with books for both. Tap one to step inside.',
  bedtime: {
    title: 'The galaxy at night',
    text: 'Quiet stars, soft light and gentle stories that end with goodnight.',
    picture: 'A soft violet galaxy full of glowing stars.',
  },
  daytime: {
    title: 'The castle in the clouds',
    text: 'Morning comes, the castle wakes up, and big adventures begin.',
    picture: 'A castle above pink and gold clouds in the morning.',
  },
} as const;

/** The front page's few covers, by their ids in the library. */
export const exampleBooks: readonly string[] = [
  'forest-that-forgot-to-glow',
  'haunted-house-pumpkin-street',
  'dinosaur-who-ate-the-homework',
  'night-the-stars-fell-down',
  'collected-clouds',
];

/**
 * Each half of our world's shelf, in order: painted books, short ones among long
 * ones, that look different from their neighbors.
 */
export const worldBooks: Readonly<Record<Mood, readonly string[]>> = {
  bedtime: [
    'forest-that-forgot-to-glow',
    'beauty-and-the-moon-beast',
    'night-the-stars-fell-down',
    'hazel-hears-a-tiny-something',
    'mermaid-who-lost-her-voice',
    'rapunzel-and-the-comet-tower',
    'moon-who-lost-her-slippers',
    'tiny-planet-couldnt-sleep',
    'ten-moons-sleeping',
    'star-queen-and-the-frozen-garden',
    'cloud-that-followed-lumi',
    'dream-boat-on-the-milky-way',
  ],
  daytime: [
    'haunted-house-pumpkin-street',
    'secret-tunnel-under-the-garden',
    'dinosaur-who-ate-the-homework',
    'rocket-that-forgot-how-to-land',
    'collected-clouds',
    'jack-and-the-starstalk',
    'who-else-fits-in-the-teacup-boat',
    'camel-and-the-moving-oasis',
    'quiet-fox-knows-where-the-acorn-is',
    'kite-that-pulled-us-across-the-sea',
    'great-galaxy-bubble',
    'secret-garden-kingdom',
  ],
};
