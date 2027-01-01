import type { PageTexts, StarterStory } from '../types';

// A true story told as a growing list: Mochi the panda and the child watch
// Cai Lun add bark, rags, fishing nets and hemp to his pot until he has made
// paper for the emperor of China.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Mochi draws with {name}.',
  'Heavy bamboo. Costly silk.',
  'Here is Cai Lun.',
  'He took bark.',
  'Bark and rags.',
  'Bark, rags, nets, rope!',
  'Soak. Pound. Scoop. Dry.',
  'Paper for the emperor!',
  'Paper books! Paper kites!',
  'Thank you, Cai Lun.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mochi the panda draws quietly with {name}. Where does paper come from?',
  'Long ago in China, people wrote on heavy bamboo or costly silk.',
  'Cai Lun worked in the palace. He liked better ways.',
  'First, Cai Lun took some tree bark.',
  'Then he took bark and old rags.',
  'Then bark and rags and fishing nets and old rope!',
  'He soaked it, pounded it, scooped it and dried it.',
  'Cai Lun showed his paper to the emperor.',
  'Soon there were paper books and paper kites.',
  'Mochi and {name} whisper, “Thank you, Cai Lun.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mochi the panda likes quiet things. Today she is drawing with {name}. “Where does paper come from?” Mochi asks softly.',
  'Long, long ago in China, there was no paper. People wrote on strips of bamboo, which were heavy, or on silk, which cost a lot.',
  'A man named Cai Lun worked in the emperor’s palace. He looked after the workshops, and he loved finding better ways to make things.',
  'Cai Lun wanted something light and cheap to write on. So first, he took some tree bark.',
  'Bark was a good start. Then he took bark and old rags that nobody wanted.',
  'Then he took bark and rags and old fishing nets. Then bark and rags and nets and bits of old hemp rope!',
  'He soaked it all in water. He pounded it into mush. He scooped the mush onto a flat screen and let it dry in the sun.',
  'When it was dry, he peeled off a thin, smooth sheet. Paper! Cai Lun carried it to the emperor, and the emperor was very pleased.',
  'Soon people all over China used paper for books, letters, kites and lanterns. Much later, paper traveled around the whole world.',
  'Mochi smooths her page with one soft paw. She and {name} draw a pot of bark and rags and nets and rope. “Thank you, Cai Lun.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mochi the panda likes quiet things: soft rain, slow snacks and a clean sheet of paper. Today she is drawing with {name}. “Where does paper come from?” Mochi asks softly.',
  'Almost two thousand years ago in China, there was no good paper. People wrote on strips of bamboo tied with string, which were very heavy. Or they wrote on silk, which was lovely but cost a lot.',
  'A man named Cai Lun worked in the emperor’s palace. Nobody knows much about him as a boy. We do know he looked after the palace workshops, and he loved finding better ways to make things.',
  'Cai Lun wanted something light and cheap that everyone could write on. He looked at things nobody wanted. So first, he took some tree bark.',
  'Bark was a good start, but it was not enough. So then he took bark and old rags, the worn-out cloth that people threw away.',
  'Then he took bark and rags and old fishing nets. Then he took bark and rags and nets and scraps of hemp, a plant used for making rope. What a funny pile!',
  'He soaked the bark and rags and nets and hemp in water. He pounded it all into mush. He scooped the mush onto a flat screen, let the water drip away, and dried it in the sun.',
  'When it was dry, he peeled off a thin, smooth sheet. Paper! In about the year 105, Cai Lun presented his paper to the emperor. The emperor praised him for his clever work.',
  'Soon people all over China used paper for books, letters, kites and lanterns. Over many hundreds of years, the secret of paper traveled slowly around the whole world.',
  'Mochi smooths her page with one soft paw. She and {name} draw a big pot of bark and rags and nets and hemp. “All that,” Mochi whispers, “so we can draw. Thank you, Cai Lun.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mochi the panda likes quiet things: soft rain, slow snacks and a clean sheet of paper. Today she is drawing bamboo leaves with {name}. Mochi stops and looks at her page. “Where does paper come from?” Mochi asks softly. It is a very good question.',
  'Almost two thousand years ago in China, there was no good paper. People wrote on strips of bamboo tied together with string. A long book was so heavy it had to be carried in a cart! Or they wrote on silk, which was light and lovely but cost far too much.',
  'A man named Cai Lun worked in the emperor’s palace. Nobody knows much about him as a boy, only that he came from the south of China. We do know he was put in charge of the palace workshops, and he loved finding better ways to make things.',
  'Cai Lun wanted something light and cheap that everyone could write on. He looked hard at things nobody wanted. People say he watched wasps building papery nests, but nobody knows for sure. So first, he took some tree bark.',
  'Bark was a good start, but it was not enough. So then he took bark and old rags, the worn-out cloth that people threw away. Inside bark and rags are tiny, stringy threads called fibres.',
  'Then he took bark and rags and old fishing nets. Then he took bark and rags and nets and scraps of hemp, a plant used for making rope. What a funny, scruffy pile! But all of it was full of fibres.',
  'He soaked the bark and rags and nets and hemp in water until it was soft. He pounded it all into mush. He scooped the mush onto a flat screen, let the water drip away, and dried it in the sun. Nobody wrote down how many tries it took. Probably lots!',
  'When it was dry, he peeled off a thin, smooth sheet. Paper! In about the year 105, Cai Lun presented his paper to the emperor of China. The emperor praised him for his clever work, and soon everybody was using it.',
  'People all over China used paper for books, letters, kites and lanterns. Over many hundreds of years, the secret of paper traveled slowly from land to land, all around the world. Paper is still made from mashed plant fibres and water today.',
  'Mochi smooths her page with one soft paw. She and {name} draw a big pot of bark and rags and nets and hemp, with a man stirring it. “All that,” Mochi whispers, “so we can draw. Thank you, Cai Lun.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mochi the panda likes quiet things: soft rain, slow snacks and a clean white sheet of paper. Today she is drawing bamboo leaves with {name}, one careful line at a time. Mochi stops and looks at her page, and then at the pad, and then at the books on the shelf. “Where does paper come from?” Mochi asks softly. It is a very good question.',
  'Almost two thousand years ago in China, there was no good paper. People wrote on strips of bamboo tied together with string. A long book was so heavy that it had to be carried in a cart! Or they wrote on silk, which was light and lovely but cost far too much for most people. Writing a letter was a lot of bother.',
  'A man named Cai Lun worked in the emperor’s palace. Nobody knows much about him as a boy, only that he came from the warm south of China. We do know that he was put in charge of the palace workshops, where tools and other fine things were made, and that he loved finding better ways to make them.',
  'Cai Lun wanted something light and cheap that everyone could write on. He looked hard at the things nobody wanted. People say he watched wasps chewing wood to build their papery nests, but that is a legend, and nobody knows for sure. What the old history books do say is this: first, he took some tree bark.',
  'Bark was a good start, but it was not enough. So then he took bark and old rags, the worn-out cloth that people threw away. Why those? Inside bark and rags are tiny, stringy threads called fibres. When fibres get wet and tangled together, they cling to each other like a very, very thin blanket.',
  'Then he took bark and rags and old fishing nets, too holey to catch a single fish. Then he took bark and rags and nets and scraps of hemp, a plant used for making rope. What a funny, scruffy pile it was! But every bit of it was full of fibres, and every bit of it was free.',
  'He soaked the bark and rags and nets and hemp in water until it was soft. He pounded it all into mush. He scooped the mush onto a flat screen, let the water drip away, and dried it in the sun. People in China had made rough kinds of paper before, but Cai Lun’s recipe was better. Nobody wrote down how many tries it took. Probably lots!',
  'When it was dry, he peeled off a thin, smooth sheet. Paper! In about the year 105, Cai Lun presented his paper to the emperor of China. The emperor praised him for his clever work. Soon people were using it everywhere, and they even named it after him. Later he was given a grand title, like a lord.',
  'People all over China used paper for books, letters, kites and lanterns. Over many hundreds of years, the secret of paper traveled slowly from land to land, until it had gone all around the world. Today paper is made in huge machines, mostly from wood, but the idea is the same: mashed plant fibres, water, a screen, and time to dry.',
  'Mochi smooths her page with one soft paw. She and {name} draw a big pot of bark and rags and nets and hemp, with a patient man stirring it. “All that,” Mochi whispers, “from things nobody wanted. And now we can draw, and write, and read stories.” Mochi gives the paper a tiny, grateful pat. “Thank you, Cai Lun.”',
];

export default {
  id: 'bark-rags-and-fishing-nets',
  title: 'Bark, Rags and Fishing Nets: The True Story of Cai Lun',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Mochi the panda wonders where paper comes from, so {name} and Mochi watch Cai Lun in ancient China fill his pot with bark and rags and fishing nets and hemp, and carry the first fine paper to the emperor.',
  lesson:
    'True facts: in China in about 105 CE, Cai Lun made paper from tree bark, rags, old fishing nets and hemp and presented it to the emperor; before that people wrote on heavy bamboo or costly silk. Things nobody wants can become something wonderful.',
  artStyle:
    'Calm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Mochi is a round, quiet black-and-white panda who sits with the child at a low drawing table in a corner of each page, brush in paw. The history pages show Han dynasty China almost two thousand years ago: a palace with curved tiled roofs and red pillars, a courtyard workshop with wooden tubs, stone mortars and bamboo screens drying in the sun, bundles of bamboo-strip books tied with string, rolls of silk, and Cai Lun in a long dark robe and a small black court hat. Soft greens, warm reds and creamy paper whites, with a few tiny stars.',
  scenes: [
    'Mochi the panda and the child drawing quietly side by side at a low table, a fresh white sheet of paper between them.',
    'A scholar struggling with a heavy bundle of bamboo-strip books tied with string, next to a shining, costly roll of silk.',
    'Cai Lun in a long robe and small black hat walking through a busy palace workshop, looking closely at how things are made.',
    'Cai Lun holding a strip of tree bark up to the light beside a tree; a wasp’s papery nest hangs on a branch.',
    'A basket with bark and a heap of old worn-out rags being added to it.',
    'The basket overflowing with bark, rags, holey fishing nets and scraps of hemp rope: a funny, scruffy pile.',
    'The workshop courtyard: a soaking tub, a helper pounding mush in a stone mortar, Cai Lun lifting a flat screen dripping with water, sheets drying in the sun.',
    'Cai Lun kneeling and holding up a smooth sheet of paper to the emperor on his throne, who smiles and nods.',
    'People across China with paper books, letters, kites and glowing lanterns; a winding road leading off toward faraway lands.',
    'Mochi and the child finishing a drawing of a big pot with a man stirring it; Mochi patting the paper gently.',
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
      ask: 'Before paper, which would {name} rather write on: heavy bamboo or costly silk?',
      options: [
        {
          icon: '🎋',
          label: 'Heavy bamboo',
          line: '“Bamboo!” says {name}. Oof, so heavy! Someone needed a better idea.',
        },
        {
          icon: '🧣',
          label: 'Costly silk',
          line: '“Silk!” says {name}. Ooh, so costly! Someone needed a better idea.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What would {name} make with a fresh sheet of paper: a kite or a little book?',
      options: [
        {
          icon: '🪁',
          label: 'A kite',
          line: '“A kite!” says {name}. “Let’s draw it first,” says Mochi.',
        },
        {
          icon: '📖',
          label: 'A little book',
          line: '“A little book!” says {name}. “Let’s draw the first page,” says Mochi.',
        },
      ],
    },
  ],
  voice: 'cumulative',
  touches: ['pile-up', 'slow-down', 'ask-why'],
} satisfies StarterStory;
