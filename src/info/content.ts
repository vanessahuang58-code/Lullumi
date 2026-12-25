/** The words on the pages about Lullumi. First drafts: change them here. */

export const questions = [
  {
    question: 'Who is Lullumi for?',
    answer:
      'Children ages 2 to 8 and the grown-ups who read with them. Bedtime stories are slow and cozy. Daytime stories are playful adventures.',
  },
  {
    question: 'How does my child become the hero?',
    answer:
      'Type your child’s name when you open a book, and the story is told about them. You can change it any time.',
  },
  {
    question: 'Can we make our own story?',
    answer:
      'Yes. Tap New story on the home page, type an idea and pick a kind of story. Lullumi mixes a brand-new book from it.',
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

/** Books that show what Lullumi's stories are like, by their ids in the library. */
export const exampleBooks: readonly string[] = [
  'night-the-stars-fell-down',
  'collected-clouds',
  'forest-that-forgot-to-glow',
  'night-bakery',
  'cheddars-grand-plan-to-eat-the-moon',
  'dinosaur-who-ate-the-homework',
  'haunted-house-pumpkin-street',
  'how-the-lullumi-friends-found-each-other',
];
