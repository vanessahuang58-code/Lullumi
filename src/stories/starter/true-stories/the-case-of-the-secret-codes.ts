import type { PageTexts, StarterStory } from '../types';

// A true story told as a case file by Poe the penguin, the proper, slightly
// nervous new kid who loves puzzles: how the writer Edgar Allan Poe cracked
// readers' secret codes and wrote the first modern detective story. Poe the
// penguin never gets a pronoun. The first and last pages are the namesake star
// notes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A star! Poe is named after a writer!',
  'Hello, {name}. I’m Poe. A case!',
  'Clue one: a boy named Edgar.',
  'He wrote and wrote.',
  'Clue two: secret codes!',
  'Send me a code, he said!',
  'Crack! Crack! Solved!',
  'Clue three: a detective!',
  'Look close. Think hard.',
  'A code finds treasure!',
  'Detective stories, everywhere!',
  'Case closed! A magnifying glass!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Fun star! Poe the penguin is named after a real writer. Let’s find out who!',
  'Hello, {name}. I’m Poe. I’m new here. Puzzles help me feel brave.',
  'Clue one: long ago, a boy named Edgar loved words.',
  'Edgar grew up and wrote for magazines. People say his cat watched.',
  'Clue two: Edgar loved secret codes most of all.',
  'He asked newspaper readers to send him their secret codes.',
  'Codes came from all over. Edgar cracked them, one by one!',
  'Clue three: Edgar wrote a new kind of story, with a detective.',
  'The detective, Dupin, looked closely and thought hard.',
  'Edgar also wrote about a code that leads to treasure!',
  'Now there are detective stories everywhere. Edgar’s came first.',
  'Case closed! Poe the penguin earns a detective magnifying glass!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fun star! Did you know? Poe the penguin was named after a real writer named Edgar Allan Poe. Let’s find out why!',
  'Hello, {name}. How do you do? I’m Poe. I’m new here, and a bit nervous. Puzzles help. Today’s case: who am I named after?',
  'Clue one. More than two hundred years ago, in the city of Boston, a boy named Edgar was born. Edgar loved words and wrote poems.',
  'Edgar grew up and wrote for magazines all day long. People say his cat, Catterina, sat on his shoulder while he wrote.',
  'Clue two. Edgar loved puzzles, and he loved secret codes most of all. In a code, every letter is swapped for a little mark.',
  'Edgar was so sure of himself that he asked newspaper readers to send him secret codes. He would crack them all!',
  'Codes came from all over the country. Edgar cracked them, one by one. He looked for the mark that showed up the most.',
  'Clue three. In 1841, Edgar wrote a brand-new kind of story. It had a puzzle to solve, and a detective named Dupin.',
  'Dupin solved the puzzle by looking closely and thinking hard. It was the first modern detective story!',
  'Later, Edgar wrote a story where a secret code leads to buried treasure. It won a prize of one hundred dollars!',
  'Today there are detective stories everywhere, in books and on screens. They all follow Edgar’s idea.',
  'Case closed! I’m named after Edgar Allan Poe, the puzzle solver. You earned me a detective magnifying glass, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fun star! Did you know? Poe the penguin was named after a real writer named Edgar Allan Poe, who loved puzzles and secret codes. Turn the page to solve the case!',
  'Hello, {name}. How do you do? I’m Poe. I’m new here, and a bit nervous. Puzzles help me feel brave. Today’s case: who am I named after? My first guess: the sound a bubble makes. Poe! No. Wrong guess.',
  'Clue one. More than two hundred years ago, in 1809, in the city of Boston, a boy named Edgar was born. Edgar loved words. He wrote poems as a boy, and by eighteen he had made a little book of them.',
  'Edgar grew up and worked for magazines, writing and reading all day long. People say his cat, Catterina, liked to sit on his shoulder and watch his pen go by.',
  'Clue two. Edgar loved puzzles, and he loved secret codes most of all. In a code, every letter is swapped for a number or a little mark. Only someone who knows the secret can read it. Or someone very clever.',
  'Edgar was so sure of himself that he made a dare in a newspaper. He asked readers to send him their secret codes. He promised to crack every one. What a bold thing to do!',
  'Codes came from all over the country. Edgar cracked them, one by one. His trick: find the mark that shows up most. In English, the letter used most is E. So that mark is probably E!',
  'Clue three. In 1841, Edgar wrote a brand-new kind of story. It was not just an adventure. It was a puzzle for the reader! In it, a detective in Paris named Dupin works out what happened.',
  'Dupin does not run about. He looks closely, notices tiny things and thinks very hard. His friend tells the story. Nobody had written a story quite like it. It was the first modern detective story!',
  'Two years later, Edgar wrote a story where a secret code leads to buried treasure. The reader cracks the code step by step. It won a newspaper prize of one hundred dollars!',
  'Today there are detective stories everywhere, in books and on screens. They follow Edgar’s idea: a puzzle, some clues and a clever thinker. He also wrote spooky stories for grown-ups.',
  'Case closed! I’m named after Edgar Allan Poe, the puzzle solver. I was nervous at the start, {name}. Solving this with you made me brave. You earned me a detective magnifying glass!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fun star! Did you know? Poe the penguin was named after a real writer named Edgar Allan Poe. Edgar loved puzzles and secret codes, and he invented a whole new kind of story. Turn the page, open the case file and help solve the case!',
  'Hello, {name}. How do you do? I’m Poe. I’m new here, and a bit nervous, so I stand very straight. Puzzles help me feel brave. Today’s case: who am I named after? My first guess: the sound a bubble makes when it pops. Poe! No. Wrong guess. A good detective needs clues.',
  'Clue one. More than two hundred years ago, in 1809, in the city of Boston, a boy named Edgar was born. Edgar loved words. He wrote poems as a boy, and by eighteen he had made a little book of them. The cover did not even say his name. It said only “By a Bostonian.”',
  'Edgar grew up and worked for magazines in busy cities, writing, reading and choosing stories all day long. People say his tortoiseshell cat, Catterina, liked to sit on his shoulder and watch his pen go by. A very proper helper, in my opinion.',
  'Clue two. Edgar loved puzzles, and he loved secret codes most of all. In a code, every letter is swapped for a number or a little mark. A star might mean A. A moon might mean B. Only someone who knows the secret can read it. Or someone very clever.',
  'Edgar was so sure of himself that he made a dare in a newspaper in the city of Philadelphia. He asked readers to send him their secret codes, as tricky as they liked. He promised to crack every one. What a bold thing to do!',
  'Codes came from all over the country, about a hundred of them, he said. Edgar cracked them, one by one. His trick: count the marks and find the one that shows up most. In English, the letter used most is E. So that mark is probably E! Then the rest begins to tumble out.',
  'Clue three. In 1841, Edgar wrote a brand-new kind of story for a magazine. It was not just an adventure. It was a puzzle for the reader to think about! In it, a clever man in Paris named C. Auguste Dupin works out what happened, when nobody else can.',
  'Dupin does not run about. He looks closely, notices tiny things that other people miss, and thinks very hard. His friend tells the story and is amazed every time. Nobody had written a story quite like it. People call it the first modern detective story!',
  'Two years later, Edgar wrote a story where a secret code on an old scrap leads to buried treasure. The reader gets to crack the code step by step, starting with the letter E. Readers loved it, and it won a newspaper prize of one hundred dollars!',
  'Today there are detective stories everywhere, in books and on screens. They follow Edgar’s idea: a puzzle, some clues and a clever thinker. A prize for the best mystery writers is even called the Edgar. He also wrote spooky stories for grown-ups, but that is another case.',
  'Case closed! I’m named after Edgar Allan Poe, the puzzle solver. I was nervous at the start, {name}. But we followed three clues, made one wrong guess and found the answer together. That made me brave. And look: you earned me a detective magnifying glass!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fun star! Did you know? Poe the penguin was named after a real writer named Edgar Allan Poe. Edgar loved puzzles and secret codes, he dared a whole newspaper full of readers to stump him, and he invented a kind of story that people have loved ever since. Turn the page, open the case file and help solve the case of the secret codes!',
  'Hello, {name}. How do you do? I’m Poe. I’m new here, and a bit nervous, so I stand very straight and keep my bow tie tidy. Puzzles help me feel brave, because a puzzle does not mind if you are shy. Today’s case: who am I named after? My first guess: the sound a bubble makes when it pops. Poe! No. Wrong guess. A good detective does not guess. A good detective needs clues.',
  'Clue one. More than two hundred years ago, in 1809, in the city of Boston, a boy named Edgar was born. Edgar loved words, the sound of them and the shape of them. He wrote poems as a boy, and by eighteen he had made a little book of them. The cover did not even say his name. It said only “By a Bostonian.” A small mystery already! I am writing that down.',
  'Edgar grew up and worked for magazines in busy cities, writing, reading and choosing stories all day long. He noticed every little detail, which is useful for a writer and even more useful for a detective. People say his tortoiseshell cat, Catterina, liked to sit on his shoulder and watch his pen go by. A very proper helper, in my opinion. Every detective should have one.',
  'Clue two. Edgar loved puzzles, and he loved secret codes most of all. In a code, every letter is swapped for a number or a little mark. A star might mean A. A moon might mean B. To anyone else, the message looks like nonsense. Only someone who knows the secret can read it. Or someone very clever and very patient, like Edgar.',
  'Edgar was so sure of himself that he made a dare in a newspaper in the city of Philadelphia. He asked readers to send him their secret codes, as tricky as they liked, with any marks they wanted. He promised to crack every one. What a bold thing to do! I would have been far too nervous. What if a code beat me, in front of everybody?',
  'Codes came from all over the country, about a hundred of them, he said. Edgar cracked them, one by one. He said he solved every one, except one that turned out to be jumbled nonsense, which is cheating. His trick: count the marks and find the one that shows up most. In English, the letter used most is E. So that mark is probably E! Then the rest begins to tumble out.',
  'Clue three. In 1841, Edgar wrote a brand-new kind of story for a magazine. It was not just an adventure. It was a puzzle for the reader to think about! In it, a clever man in Paris named C. Auguste Dupin works out what happened, when nobody else can. Edgar had a grand word for this kind of careful thinking: ratiocination. Say it slowly. I practiced for a week.',
  'Dupin does not run about. He looks closely, notices tiny things that other people miss, and thinks very hard. His friend tells the story and is amazed every time. Nobody had written a story quite like it. People call it the first modern detective story! Edgar wrote three Dupin stories. In one, everybody hunts for a missing letter that is sitting in plain sight the whole time.',
  'Two years later, Edgar wrote a story where a secret code on an old scrap leads to buried treasure. The reader gets to crack the code step by step, starting with the letter E, just the way Edgar did with the newspaper codes. Readers loved it. It won a newspaper prize of one hundred dollars, which was a great deal of money then, and it made lots of people want to try codes themselves.',
  'Today there are detective stories everywhere, in books and on screens. They follow Edgar’s idea: a puzzle, some clues, a clever thinker and a friend who tells the tale. The writer who made up Sherlock Holmes said that Edgar showed the way. A prize for the best mystery writers is even called the Edgar. He also wrote spooky stories for grown-ups, but that is another case.',
  'Case closed! I’m named after Edgar Allan Poe, the puzzle solver. I was nervous at the start, {name}. But we followed three clues, made one wrong guess and found the answer together, and I forgot to be nervous at all. Looking closely and thinking calmly works for codes, for cases and for being the new kid. And look: you earned me a detective magnifying glass!',
];

export default {
  id: 'the-case-of-the-secret-codes',
  title: 'The Case of the Secret Codes: The True Story of Edgar Allan Poe, Puzzle Solver',
  mood: 'daytime',
  genre: 'trueWriters',
  namesake: {
    friend: 'Poe the penguin',
    person:
      'Edgar Allan Poe (1809-1849), the American writer who loved codes and wrote the first modern detective story',
    unlocks: 'detective-magnifying-glass',
  },
  blurb:
    'Poe the penguin opens a case file to find out where the name Poe comes from: Edgar Allan Poe, the writer who dared newspaper readers to send him secret codes and invented the story detective. {name} helps follow three clues.',
  lesson:
    'True facts: Edgar Allan Poe challenged newspaper readers to send him secret codes and solved them, and in 1841 he wrote the first modern detective story, starring C. Auguste Dupin; looking closely and thinking calmly solves puzzles, and a puzzle is a nice way to feel brave somewhere new.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), bright and friendly, never spooky. Poe is a small, very neat penguin with a tidy little bow tie, standing very straight, wings folded politely, a bit shy at the edge of the page and braver on each page as the case goes on; Poe the penguin keeps a cream-colored case file with paper clips and numbered clue cards, and each clue page shows a card stamped “Clue 1”, “Clue 2” or “Clue 3”. The history pages show America in the 1830s and 1840s in soft sepia and cream: brick streets of Boston and Philadelphia, a newspaper office with a printing press and stacks of papers, a writing desk with a quill, ink pot and candle, and a tortoiseshell cat. Edgar is a slim man with dark wavy hair, a small moustache, a dark coat and a kind, curious look. Paris for the detective pages: rooftops, bookshelves, a detective in a long coat studying small clues. Secret codes are drawn as rows of friendly symbols, numbers and little pictures. Everything sunny and cozy; no shadows, ravens or anything scary. The first and last pages are glowing star cards: a big golden star frame with Poe the penguin’s picture inside and sparkles.',
  scenes: [
    'Star note: a big glowing golden star card with Poe the penguin standing very straight inside it in a tidy bow tie, sparkles all around, and a small sepia sketch of a dark-haired writer with a quill beside the penguin.',
    'Poe the penguin at the edge of the page, shy and proper, holding a cream case file marked with a big question mark and giving the child a small polite wave.',
    'Clue 1 card: a brick street in old Boston, and a dark-haired boy on a doorstep scribbling a poem in a little notebook.',
    'Grown-up Edgar at a writing desk in a busy magazine office, quill in hand, a tortoiseshell cat perched on his shoulder watching the page.',
    'Clue 2 card: a sheet of paper covered in rows of friendly symbols and numbers, Edgar leaning over it with a delighted smile.',
    'A newspaper page with a notice inviting readers to send in secret codes; readers at kitchen tables all over the country writing coded letters.',
    'A tall, wobbly pile of envelopes on Edgar’s desk; Edgar holding one up with a big letter E circled on the code, the cat batting an envelope.',
    'Clue 3 card: a magazine from 1841 open on a table, and rising out of its pages a little sunny picture of Paris rooftops and a detective in a long coat.',
    'The detective Dupin in a cozy room lined with books, studying a tiny clue while his friend writes notes beside him; Poe the penguin copying the pose.',
    'A treasure map with a row of code symbols across the top, a big leafy tree, and a chest of gold coins peeking out of the ground beneath it.',
    'A modern library shelf full of detective books, children reading them, and a small trophy on the shelf with a nameplate that says “Edgar”.',
    'Star note: the golden star card again with Poe the penguin holding up a new detective magnifying glass, standing tall and smiling, the case file stamped “Case closed”, the child cheering beside the penguin.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Edgar asked readers to send him secret codes. What would {name} make a code from: numbers, or little pictures?',
      options: [
        {
          icon: '🔢',
          label: 'Numbers',
          line: '“Numbers!” says {name}. A fine code. Off it goes to Edgar!',
        },
        {
          icon: '🌙',
          label: 'Little pictures',
          line: '“Little pictures!” says {name}. A fine code. Off it goes to Edgar!',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'In Edgar’s story, a code leads to hidden treasure. Where would {name} hide a treasure: under a tree, or under the bed?',
      options: [
        {
          icon: '🌳',
          label: 'Under a tree',
          line: '“Under a tree!” says {name}. That is just where the treasure was in Edgar’s story!',
        },
        {
          icon: '🛏️',
          label: 'Under the bed',
          line: '“Under the bed!” says {name}. Very sneaky! In Edgar’s story, it was under a tree.',
        },
      ],
    },
  ],
  voice: 'case-file',
  touches: ['ask-why', 'talks-to-reader', 'counting-along'],
} satisfies StarterStory;
