import type { PageTexts, StarterStory } from '../types';

// A true story told as a detective case: Hazel the owl and the child follow
// six clues to find out where Charles Dickens got his stories (books, hard
// work, long walks, a pet raven named Grip, and funny faces in a mirror).

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A case, {name}! Find clues!',
  'Clue one: books!',
  'Clue two: sticky labels.',
  'Clue three: speedy squiggles!',
  'Clue four: walk, walk. Look, look!',
  'Clue five: a black feather!',
  'Clue six: a mirror! Funny faces!',
  'A grumpy man turns kind!',
  'Charles reads. Everyone claps!',
  'Case closed, {name}! Notice things!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hazel the owl has a case. “{name}, where do stories come from?”',
  'Clue one: books. Little Charles read every book in the house.',
  'Clue two: labels. At twelve, Charles worked sticking labels on pots.',
  'Clue three: squiggles. Charles learned to write as fast as talking.',
  'Clue four: worn-out shoes. Charles walked all over London, looking and listening.',
  'Clue five: a black feather. Charles had a pet raven named Grip!',
  'Clue six: a mirror. Charles made faces in it, then ran to write.',
  'He wrote A Christmas Carol, about grumpy Scrooge who learns to be kind.',
  'Charles read his stories out loud. He did every single voice!',
  '“Case closed, {name}!” says Hazel. “Stories come from noticing things.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hazel the owl opens her notebook. “A new case, {name}! Charles Dickens wrote stories the whole world loves. Where did he find them?”',
  'Clue one: a pile of old books. When Charles was a boy in England, he read them over and over and acted out the best parts.',
  'Clue two: a sticky label. At twelve, Charles went to work, sticking labels on pots of boot polish. Life was hard for a while.',
  'Clue three: a page of squiggles. Grown-up Charles learned a speedy way of writing, so he could catch every word people said.',
  'Clue four: worn-out shoes. Charles walked for miles through the streets of London. He looked at every face and listened to every voice.',
  'Clue five: a black feather. It belongs to Grip, his pet raven, who could talk! Charles put Grip in a story.',
  'Clue six: a mirror. Charles jumped up from his desk, made funny faces in the mirror, then ran back to write them down.',
  'Then came his most famous story, A Christmas Carol. Grumpy old Scrooge learns that being kind feels wonderful.',
  'Charles loved to read his stories on a stage. He did the grumpy voices, the squeaky voices and the jolly ones too.',
  '“Case closed!” hoots Hazel, very softly. “He noticed everything, {name}. Stories are hiding all around us. What do you notice?”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hazel the owl opens her detective notebook. “A new case, {name}! Charles Dickens wrote stories the whole world loves. But where did he find them all? I notice tiny things. Let’s follow the clues.”',
  'Clue one: a pile of old books. When Charles was a boy in England, about two hundred years ago, he found his papa’s books in a little upstairs room. He read them over and over and acted out the best parts.',
  'Clue two: a sticky label. When Charles was twelve, his family needed money, so he went to work sticking labels on pots of boot polish. Life was hard for a while. But Charles watched everyone and remembered.',
  'Clue three: a page of squiggles. Grown-up Charles learned a speedy way of writing called shorthand, so he could catch every word people said. He became a newspaper reporter, and then he began to write stories.',
  'Clue four: worn-out shoes. Charles walked for miles and miles through the streets of London, sometimes at night. “Was he lost?” wonders Hazel. No! He was collecting faces, names and voices for his stories.',
  'Clue five: a black feather. It belongs to Grip, his pet raven, who could talk! “Halloa, old girl!” Grip would squawk. Hazel covers her ears. Charles liked Grip so much that he put Grip in a story.',
  'Clue six: a mirror. His daughter Mamie once watched him jump up from his desk, make funny faces in the mirror, whisper in strange voices, and rush back to write it all down.',
  'Then came his most famous story, A Christmas Carol. He wrote it in just six weeks. Grumpy old Scrooge cares only about money, until one magical night teaches him that being kind feels wonderful.',
  'Charles loved to read his stories on a stage. He did the grumpy voices, the squeaky voices and the jolly ones too. People laughed and cried and clapped. It was like a whole play with only one actor!',
  '“Case closed!” hoots Hazel, very softly. “He read, he worked, he walked, he played, and he noticed everything. Stories are hiding all around us, {name}. What do you notice today?”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hazel the owl opens her detective notebook and sharpens her pencil. “A new case, {name}! Charles Dickens wrote stories the whole world loves, full of hundreds of funny, grumpy and kind people. But where did he find them all? I notice tiny things. Let’s follow the clues.”',
  'Clue one: a pile of old books. Charles was born in England in 1812. When he was a boy, he found his papa’s books in a little upstairs room. He read them over and over, and then he pretended to be the heroes, all around the house.',
  'Clue two: a sticky label. When Charles was twelve, his family needed money, so he went to work in a factory, sticking labels on pots of boot polish. Life was hard for a while. But Charles watched everyone around him, and he never forgot what he saw.',
  'Clue three: a page of squiggles. Grown-up Charles taught himself a speedy way of writing called shorthand, so he could catch every word people said. He became a newspaper reporter. Then he began to write funny stories, and he signed them with a nickname: Boz.',
  'Clue four: worn-out shoes. Charles walked for miles and miles through the streets of London, sometimes all through the night. “Was he lost?” wonders Hazel. That’s a wrong guess! He was collecting faces, names, voices and shop signs for his stories.',
  'Clue five: a black feather. It belongs to Grip, his pet raven, who could talk! “Halloa, old girl!” Grip would squawk. Hazel covers her ears. Grip also liked to bury things in the garden. Charles liked Grip so much that he put a raven named Grip in a story.',
  'Clue six: a mirror. His daughter Mamie once sat quietly in his study and watched. Charles jumped up from his desk, made the oddest faces in the mirror, whispered in strange voices, and rushed back to write it all down. He was BEING his characters!',
  'Then, in 1843, came his most famous story, A Christmas Carol. He wrote it in just six weeks, laughing and crying as he went. Grumpy old Scrooge cares only about money, until one magical night teaches him that being kind feels wonderful.',
  'Charles loved to read his stories on a stage. He did the grumpy voices, the squeaky voices and the jolly ones too. People laughed and cried and clapped. It was like a whole play with only one actor! At children’s parties, he did magic tricks as well.',
  '“Case closed!” hoots Hazel, very softly. “He read, he worked, he walked, he played, and he noticed everything. That is where his stories came from. People still read them today. Stories are hiding all around us, {name}. What do you notice?”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hazel the owl opens her detective notebook and sharpens her pencil, very quietly, because loud sounds bother her. “A new case, {name}! Charles Dickens wrote stories the whole world loves, full of hundreds of funny, grumpy and kind people. But where did he find them all? I notice tiny things, and so do you. Let’s follow the clues, one by one.”',
  'Clue one: a pile of old books. Charles was born by the sea in England in 1812. When he was a boy, he found his papa’s books in a little upstairs room that nobody else used. He read them over and over, and then he pretended to be the heroes for days at a time, all around the house.',
  'Clue two: a sticky label. When Charles was twelve, his family needed money, so he went to work in a factory, tying up pots of boot polish and sticking on the labels. Life was hard for a while. But Charles watched everyone around him, the kind ones and the cross ones, and he never forgot what he saw.',
  'Clue three: a page of squiggles. Grown-up Charles taught himself a speedy way of writing called shorthand, with dots and curls instead of letters, so he could catch every word people said. He became one of the fastest newspaper reporters in London. Then he began to write funny stories, and he signed them with a family nickname: Boz.',
  'Clue four: worn-out shoes. Charles walked for miles and miles through the streets of London, sometimes all through the night, as fast as a postman. “Was he lost?” wonders Hazel. That’s a wrong guess! He was collecting. He collected faces, names, voices, shop signs and foggy corners, and tucked them all into his stories.',
  'Clue five: a black feather. It belongs to Grip, his pet raven, who could talk! “Halloa, old girl!” Grip would squawk. Hazel covers her ears with her wings. Grip also liked to bury coins and bits of cheese in the garden. Charles liked Grip so much that he put a talking raven named Grip in one of his books.',
  'Clue six: a mirror. His daughter Mamie once sat quietly on the sofa in his study and watched him work. Charles jumped up from his desk, hurried to the mirror, made the oddest faces, whispered in strange voices, and rushed back to write it all down. He did it again and again. He was BEING his characters!',
  'Then, in 1843, came his most famous story, A Christmas Carol. He wrote it in just six weeks, laughing and crying as he went, and thinking it out on long night walks. Grumpy old Scrooge cares only about money, until one magical night teaches him that being kind feels wonderful. The first copies sold out in days.',
  'Charles loved to read his stories on a stage, with just a little desk and a book. He did the grumpy voices, the squeaky voices and the jolly ones too. Crowds laughed and cried and clapped. It was like a whole play with only one actor! At children’s parties, he dressed up and did magic tricks as well.',
  '“Case closed!” hoots Hazel, very softly. “He read, he worked, he walked, he played, and he noticed everything. That is where his stories came from. People still read them and act them out today, almost two hundred years later. Stories are hiding all around us, {name}. Open your notebook. What do you notice?”',
];

export default {
  id: 'the-case-of-the-story-maker',
  title: 'The Case of the Story Maker: The True Story of Charles Dickens',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Detective Hazel the owl and {name} follow six clues (old books, a sticky label, worn-out shoes, a raven’s feather, a mirror) to discover where Charles Dickens found his stories.',
  lesson:
    'True facts: Charles Dickens loved books as a boy, worked from the age of twelve, walked London for ideas, kept a talking raven named Grip, acted his characters in a mirror and wrote A Christmas Carol in six weeks; noticing the world is where stories begin.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Hazel is a small, soft brown owl with big round eyes, a tiny detective notebook and a pencil; she appears on every page beside each clue, which is drawn large with a numbered paper tag. The history pages show London in the 1820s to 1850s in friendly, glowing colors: cozy brick houses, cobbled streets with gas lamps and gentle golden fog, shop signs, a writing desk with a quill and blue ink, a glossy black raven with a cheeky eye, a tall mirror, a stage with a small reading desk. Charles has curly brown hair and bright waistcoats. Cheerful and cozy, never grim.',
  scenes: [
    'Hazel the owl with a detective notebook and pencil, standing on a big closed storybook beside the child; six blank clue tags wait in a row.',
    'Clue one: a small upstairs room with a shelf of old books; a boy, young Charles, reading on the floor with a wooden spoon held up like a sword.',
    'Clue two: a pot with a neat paper label and a paste brush; twelve-year-old Charles at a workbench by a window, watching the people around him with bright eyes.',
    'Clue three: a notebook page of curly shorthand squiggles; grown-up Charles scribbling fast with a quill while people talk.',
    'Clue four: a pair of worn-out shoes; Charles striding down a cobbled London street by lamplight, looking at shop signs and faces; Hazel flying behind.',
    'Clue five: a glossy black feather; Grip the raven on the back of a chair with beak wide open mid-squawk, Hazel covering her ears with her wings.',
    'Clue six: a tall mirror; Charles pulling a wonderfully silly face into it, his desk and quill behind him, his young daughter watching from a sofa.',
    'A snowy street with glowing windows and a holly wreath; a grumpy old man in a nightcap beginning to smile; a book titled A Christmas Carol in the corner.',
    'Charles on a stage at a small reading desk, one arm flung out, doing a voice; rows of people laughing and clapping.',
    'Hazel stamping “Case closed” in her notebook, all six clues laid out in a row; the child holding a new little notebook.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Charles looked at everything on his walks. What would {name} notice first: a funny hat or a squeaky cart?',
      options: [
        {
          icon: '🎩',
          label: 'A funny hat',
          line: '“A funny hat!” says {name}. Good noticing! Now look down. What is this on the floor?',
        },
        {
          icon: '🛒',
          label: 'A squeaky cart',
          line: '“A squeaky cart!” says {name}. Good noticing! Now look down. What is this on the floor?',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Charles made faces in the mirror. Which face will {name} make: a grumpy face or a jolly face?',
      options: [
        {
          icon: '😠',
          label: 'A grumpy face',
          line: '{name} makes a grumpy face. Grrr! Charles needed a face just like that for his next story.',
        },
        {
          icon: '😄',
          label: 'A jolly face',
          line: '{name} makes a jolly face. Ha ha! Charles needed a face just like that for the end of his next story.',
        },
      ],
    },
  ],
  voice: 'case-file',
  touches: ['ask-why', 'talks-to-reader', 'slow-down'],
} satisfies StarterStory;
