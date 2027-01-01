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
      'Words that aren’t for stories are kept out of new ones. If a child types something worrying, Lullumi gently asks them to talk to a grown-up and leaves you a note in Settings.',
  },
  {
    question: 'Where is our information kept?',
    answer:
      'Names, settings and the stories you make stay on your own device. To paint pictures for a story you make, we send our picture maker short descriptions, never your child’s name.',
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
  {
    title: 'Kept at home',
    text: 'Names and made stories stay on your own device. Only short picture descriptions are sent, without your child’s name.',
  },
  {
    title: 'You hold the key',
    text: 'You choose how many new stories they can make each day.',
  },
] as const;

/** Why the founder started Lullumi, a paragraph at a time, and the two lines it ends on. */
export const ourStory = {
  paragraphs: [
    'It started with my son.',
    'He loves seeing himself in stories.',
    'All around us, I saw kids spending more time watching TV and less time wondering, learning and thinking for themselves. I wanted to give my son, and every child, something better.',
    'So I started Lullumi, a world where children step inside the story. They become the hero, choose what happens next, and learn as they play, surrounded by beautiful art.',
    'I also want to bring back the magic of paper books, the kind you can hold in your hands.',
    'And my favorite part? Children can create stories of their own and live out their dreams on every page.',
  ],
  belief: 'Every child deserves to be the hero of their own story.',
  tagline: 'Lullumi. Screen time you can feel good about.',
} as const;

/** What Lullumi stands for. */
export const beliefs = [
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
] as const;

/** The page about Lullumi's world, by night and by day. */
export const world = {
  intro:
    'High above the clouds is the place where our stories live. It changes slowly from night to day, with books for both. Tap one to step inside.',
  bedtime: {
    title: 'The galaxy at night',
    text: 'Quiet stars, soft light and gentle stories that end with goodnight.',
    picture:
      'A girl and a wolf pup in glass helmets float through a violet galaxy, reaching for a star.',
  },
  daytime: {
    title: 'The castle in the clouds',
    text: 'Morning comes, the castle wakes up, and big adventures begin.',
    picture:
      'A boy climbs a beanstalk above the clouds and Lumi the fox leaps toward him, with a castle and a rainbow behind them.',
  },
} as const;

/** The book with its own page to make the hero on, `/try`. */
export const bookToTry = 'sock-monster-who-wanted-a-pair';

/**
 * Books whose pictures show the hero a visitor makes, in the front page's order.
 * The first five show before the arrow is tapped, so each has a different child,
 * with their own face and hair.
 */
export const starringBooks: readonly string[] = [
  'mermaid-who-lost-her-voice',
  'hush-goes-the-wheat',
  'day-the-colors-got-mixed-up',
  'butterflys-big-change',
  'bubblegum-bubble-ride',
  bookToTry,
  'journey-of-a-raindrop',
  'great-galaxy-bubble',
  'moonmoths-lost-lullaby',
  'collected-clouds',
  'great-jelly-wobble',
  'captain-whiskers',
  'hero-school-test-day',
  'haunted-house-pumpkin-street',
  'easter-egg-mystery',
  'why-do-we-sleep',
  'robot-who-couldnt-follow-instructions',
  'dragon-who-only-blew-bubbles',
  'dinosaur-who-ate-the-homework',
  'forest-that-forgot-to-glow',
];

/** The most books on each half of our world's shelf. */
export const worldShelfSize = 12;

/**
 * Each half of our world's shelf, in order: painted books, short ones among long
 * ones, that look different from their neighbors. The shelf shows the first
 * `worldShelfSize` that families can find now, so the last few fill in for a book held back.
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
    'mermaid-sleepover',
    'whale-with-the-hiccups',
    'mother-holle-and-the-snow-quilts',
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
    'puddle-kid-wont-copy',
    'treehouse-that-visited-the-dinosaurs',
    'royal-tea-party-and-the-dragon',
  ],
};
