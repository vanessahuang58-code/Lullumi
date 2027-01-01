import type { PageTexts, StarterStory } from '../types';

// A true story told by Braille the axolotl, who finds reading hard: how a boy
// named Louis Braille invented a way to read with six little dots. The first
// and last pages are the namesake star notes.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A star! Braille is named after a real boy!',
  'Hi, {name}! I’m Braille.',
  'Long ago, a boy named Louis.',
  'Louis could not see.',
  'He listened. He touched.',
  'Big, big bumpy letters!',
  'Too slow! Too big!',
  'Bumpy dots! Twelve dots!',
  'Six little dots!',
  'Bump! That’s A!',
  'Dots on books! Dots on buttons!',
  'A star for you! A dotted bookmark!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Fun star! Braille the axolotl is named after a real boy. Let’s find out who!',
  'Hi, {name}! I’m Braille. Reading is tricky for me.',
  'Long ago in France, a boy named Louis was born.',
  'When Louis was little, his eyes stopped seeing.',
  'Louis listened hard and felt things with his fingers.',
  'At his new school, the letters were big and bumpy.',
  'Feeling one big letter took a long, long time.',
  'A captain came with a code made of bumpy dots.',
  'Louis tried and tried. Then: just six little dots!',
  'Touch here, {name}. One bump is the letter A!',
  'Now people read Louis’s dots in books and on elevator buttons.',
  'Now you know! Braille earns a dotted star bookmark!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fun star! Did you know? Braille the axolotl was named after a real boy named Louis Braille. Let’s find out why!',
  'Hi, {name}! I’m Braille. My frilly gills glow pink when I think hard. Reading makes them VERY pink.',
  'More than two hundred years ago, in a little village in France, a baby named Louis was born.',
  'When Louis was very little, his eyes stopped being able to see. But Louis was clever and curious.',
  'Louis found his way by listening hard and feeling with his fingers and his walking stick.',
  'When Louis was ten, he went to a special school in Paris. The books had giant bumpy letters you felt with your fingers.',
  'The letters were so big that one book was huge and heavy! And reading one word took ages. I know that feeling!',
  'One day, a captain visited with “night writing,” a code of bumpy dots. Soldiers could read it in the dark!',
  'The captain’s code used up to twelve dots. Too many! Louis tried and tried again. Then he found it: just six little dots.',
  'Put your finger here, {name}. One bump at the top is the letter A. Two bumps in a line make B!',
  'Today, people all over the world read braille books. Look for the dots on elevator buttons too!',
  'Now you know why I’m called Braille! Louis found a new way to read. You earned me a dotted star bookmark, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fun star! Did you know? Braille the axolotl was named after a real boy named Louis Braille. Turn the page to find out why Louis was so amazing!',
  'Hi, {name}! I’m Braille. I’m always smiling, and my frilly gills glow pink when I think hard. Reading makes them very, VERY pink. That’s why I love this true story.',
  'More than two hundred years ago, in a little village in France, a baby named Louis Braille was born. His papa made saddles for horses.',
  'When Louis was very little, his eyes stopped being able to see. But Louis was clever, curious and very, very determined.',
  'Louis learned his village by listening hard. He felt his way with his fingers and a walking stick.',
  'When Louis was ten, he went to a special school in Paris for children who could not see. The books there had giant raised letters you felt with your fingers.',
  'The letters were so big that one book was huge and heavy! The school had only a few books. Feeling one word took so long that Louis forgot the beginning. “Wiggly letters!” I say.',
  'One day, a captain named Charles Barbier visited. He had invented “night writing,” a code of bumpy dots that soldiers could read in the dark, with no light at all.',
  'But the captain’s code used up to twelve dots. That was too big for one fingertip! So Louis worked on it for years. He tried and tried again. When he was about fifteen, he found it: six little dots.',
  'Six dots sit in two little rows, just right for one fingertip. Put your finger here, {name}. One bump at the top is the letter A. Two bumps, one under the other, make B!',
  'Louis grew up to be a teacher. He played music too, and he even made dots for music! Today, people read braille all over the world, on books, elevator buttons and medicine boxes.',
  'Now you know why I’m called Braille! Louis showed there’s more than one way to read. My way is a bit wiggly, {name}, and that’s okay. You earned me a dotted star bookmark!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fun star! Did you know? Braille the axolotl was named after a real boy named Louis Braille. When Louis was just a kid, he invented a whole new way to read. Turn the page to find out how!',
  'Hi, {name}! I’m Braille. I’m always smiling, and my frilly gills glow pink when I think hard. Reading makes them very, VERY pink, because letters seem to wiggle away from me. That’s why this is my favorite true story.',
  'More than two hundred years ago, in 1809, in a little village in France called Coupvray, a baby named Louis Braille was born. His papa made saddles and harnesses for horses.',
  'When Louis was very little, his eyes stopped being able to see. But Louis was clever, curious and very, very determined. He wanted to learn everything.',
  'Louis learned his village by listening hard. He felt his way with his fingers and a walking stick. He knew the sound of every street!',
  'When Louis was ten, he went to a special school in Paris for children who could not see. He was excited to read at last! But the books had giant raised letters you felt with your fingers.',
  'The letters were so big that one book was huge and heavy, and the whole school had only a few books. Feeling one word took so long that Louis forgot how the sentence began. “Wiggly letters!” I say. “I know that feeling!”',
  'One day, an army captain named Charles Barbier visited the school. He had invented “night writing,” a code of bumpy dots pressed into paper. Soldiers could read it in the dark, with no light at all!',
  'But the captain’s code used up to twelve dots for one sound. That was too big for one fingertip, and it couldn’t spell words. So Louis worked on it for years, at school and on holidays at home. He tried, and tried again. When he was about fifteen, he found it: just six little dots.',
  'The six dots sit in two little rows of three, just the right size for one fingertip. Each letter has its own pattern. Put your finger here, {name}. One bump at the top is the letter A. Two bumps, one under the other, make B!',
  'Louis grew up to be a teacher at his school. He loved playing the organ, and he even made dots for music! Today, people read braille all over the world, on books, elevator buttons and medicine boxes. His birthday, January 4, is World Braille Day.',
  'Now you know why I’m called Braille! Louis showed everyone there’s more than one way to read. My way is a little wiggly, {name}, and that’s okay. Trying again is how Louis did it. And look: you earned me a dotted star bookmark!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fun star! Did you know? Braille the axolotl was named after a real boy named Louis Braille. When Louis was just a kid, not much older than you, he invented a whole new way to read. Turn the page to find out how he did it!',
  'Hi, {name}! I’m Braille. I’m always smiling, and my frilly gills glow pink when I think hard. Reading makes them very, VERY pink, because letters seem to wiggle away from me just when I catch them. That’s why this is my favorite true story in the whole lake.',
  'More than two hundred years ago, in 1809, in a little village in France called Coupvray, a baby named Louis Braille was born. His papa made saddles and harnesses for horses, and his workshop smelled of leather.',
  'When Louis was very little, his eyes stopped being able to see. But Louis was clever, curious and very, very determined. He wanted to learn everything, and nobody could stop him asking questions.',
  'Louis learned his village by listening hard. He felt his way with his fingers and a walking stick. He knew the sound of every street and the smell of the bakery!',
  'When Louis was ten, he went to a special school in Paris for children who could not see. He was so excited to read at last! But the books there had giant raised letters that you traced with your fingers, one slow letter at a time.',
  'The letters were so big that one book was huge and heavy, and the whole school had only a few books. Feeling one word took so long that Louis forgot how the sentence began before he reached the end. “Wiggly letters!” I say. “I know exactly how that feels!”',
  'One day, an army captain named Charles Barbier visited the school. He had invented “night writing,” a code of bumpy dots pressed into thick paper. Soldiers could read messages with their fingers in the dark, without lighting a single candle!',
  'But the captain’s code used up to twelve dots for one sound. That was too big to feel with one fingertip, and it couldn’t spell words properly. So Louis worked on it for years, at school and on holidays at home, poking dots into paper with a pointy tool. He tried, and tried again. When he was about fifteen, he found it: just six little dots.',
  'The six dots sit in two little rows of three, just the right size for one fingertip. Each letter, number and comma has its own pattern. Put your finger here, {name}. One bump at the top is the letter A. Two bumps, one under the other, make B. Your finger can read!',
  'Louis grew up to be a teacher at his school, and he loved playing the organ, so he made dots for music too! Not everyone liked the new dots at first, but the students loved them and kept using them. Today, people read braille all over the world, on books, elevator buttons and medicine boxes. His birthday, January 4, is World Braille Day.',
  'Now you know why I’m called Braille! Louis showed everyone there’s more than one way to read, and that a kid can change the world. My way of reading is a little wiggly, {name}, and that’s okay. Trying again is exactly how Louis did it. And look: you earned me a dotted star bookmark!',
];

export default {
  id: 'six-little-dots',
  title: 'Six Little Dots: The True Story of Louis Braille',
  mood: 'daytime',
  genre: 'trueWriters',
  namesake: {
    friend: 'Braille the axolotl',
    person: 'Louis Braille (1809-1852), who invented braille as a boy in France',
    unlocks: 'dotted-star-bookmark',
  },
  blurb:
    'Braille the axolotl tells the true story of the boy she was named after: Louis Braille, who could not see and, at about fifteen, invented a way to read with six little dots. {name} gets to feel the letter A.',
  lesson:
    'True facts: Louis Braille invented braille at about fifteen, improving a 12-dot army code to 6 dots that fit one fingertip; there is more than one way to read, and trying again works.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Braille is a small pink axolotl with six frilly gills like a crown that glow brighter pink when she concentrates, and a permanent sweet smile; she narrates from a little lake corner on each page, sometimes holding a page of raised dots. The history pages are soft sepia-and-cream scenes of 1800s France: a stone village with a church, a leather-smelling saddle workshop, a boy with a walking stick, a big old school in Paris with enormous heavy books of raised letters, an army captain in a blue coat showing dotted paper, a boy poking dots into paper by candlelight-free daylight. Braille dots are always drawn as clear raised bumps in two rows of three. The first and last pages are glowing star cards: a big golden star frame with Braille’s picture inside and sparkles.',
  scenes: [
    'Star note: a big glowing golden star card with Braille the axolotl smiling inside it, sparkles all around, and a small sepia portrait-style sketch of a boy, Louis, beside her.',
    'Braille the axolotl waving at the child from her lake corner, gills glowing pink, a page of raised dots in her hands.',
    'A little stone village in France long ago, a church tower, and a saddle workshop with leather harnesses hanging up.',
    'Young Louis sitting in the sunny workshop doorway, eyes closed, smiling and listening to the birds.',
    'Louis walking down the village street with a walking stick, counting steps, his hand on a stone wall.',
    'A big old school building in Paris; ten-year-old Louis arriving with a small suitcase.',
    'An enormous heavy book of giant raised letters on a table, a child straining to lift it; Braille the axolotl peeking in, gills pink.',
    'A friendly army captain in a blue coat showing dotted “night writing” paper to the students.',
    'Teenage Louis at a table poking little dots into paper with a pointy tool, crumpled tries piled up, then one page with neat six-dot patterns.',
    'A big close-up braille cell: two rows of three dots, one raised bump at the top glowing for the letter A; the child’s finger touching it.',
    'Grown-up Louis playing a church organ; around him, small pictures of braille on an elevator button, a book and a medicine box.',
    'Star note: the golden star card again with Braille the axolotl wearing a new dotted star bookmark tucked in her gills, the child cheering beside her.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'The captain’s code had twelve dots. How would {name} make it easier: fewer dots, or bigger dots?',
      options: [
        {
          icon: '✂️',
          label: 'Fewer dots',
          line: '“Fewer dots!” says {name}. That’s just what Louis thought too!',
        },
        {
          icon: '🔵',
          label: 'Bigger dots',
          line: '“Bigger dots!” says {name}. Hmm. Would big dots still fit under one finger?',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Where should {name} look for braille dots first: on an elevator, or in a book?',
      options: [
        {
          icon: '🛗',
          label: 'An elevator',
          line: '“On the elevator buttons!” says {name}. “I’ll feel for the bumps!”',
        },
        {
          icon: '📖',
          label: 'In a book',
          line: '“In a braille book!” says {name}. “I’ll find the letter A!”',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
