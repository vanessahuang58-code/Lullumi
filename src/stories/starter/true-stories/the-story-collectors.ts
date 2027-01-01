import type { PageTexts, StarterStory } from '../types';

// A true story guided by Merlin the eagle and his Big Book of Plans: Jacob and
// Wilhelm Grimm, two brothers who collected old fairy tales from storytellers
// and then began a giant dictionary. The list of what they collect grows page
// by page.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A plan, {name}! Collect!',
  'Two brothers. Always together.',
  'They collect old words and books!',
  'Old stories! Catch them!',
  'A frog story! Write it down!',
  'A frog. A tall tower!',
  'A frog. A tower. Gingerbread!',
  'A book! Stories for everyone!',
  'Now collect words! A, B, C!',
  'Stories are safe, {name}! Tick!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Merlin the eagle opens his Big Book of Plans. “Today, {name}, we collect!”',
  'Long ago, two brothers named Jacob and Wilhelm did everything together.',
  'The boys shared a room and a desk. They collected old words and books.',
  'When they grew up, they had a new plan. Collect old stories!',
  'They visited storytellers and wrote it all down. First, a frog story.',
  'They collected a frog. And a girl in a tall tower.',
  'A frog, a tower, and two children at a gingerbread house.',
  'They put the stories in a book. A frog, a tower, gingerbread and lots more!',
  'Next, the brothers collected words for a giant book of words.',
  '“The stories are safe!” says Merlin. Tick! “What will you collect, {name}?”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Merlin the eagle taps his Big Book of Plans. “Today’s plan, {name}: collect something! I know two brothers who were the best collectors ever.”',
  'Long ago in Germany, Jacob and Wilhelm Grimm were born just one year apart. They played together, studied together and shared one room.',
  'At their shared desk, the brothers loved to learn. They collected old words and old books. They loved collecting.',
  'When they grew up, they worked in a library. They loved the old stories people told by the fire. What if those stories were forgotten? New plan: collect them!',
  'So the brothers listened. They visited friends and neighbors who knew old tales, and wrote down every word. First came a frog who fetched a golden ball.',
  'A lady came with her vegetable basket and told tale after tale. The collection grew: a frog, and now a girl with very long hair in a tall tower.',
  'More tales came. A frog, a tower, and Hansel and Gretel, two clever children who find a gingerbread house and then find their way home.',
  'The brothers put the tales in a book: a frog, a tower, a gingerbread house, and many, many more. Children loved it!',
  'Then the brothers collected something new: words! They began a giant dictionary of every word in German. A, B, C, D, E, F...',
  '“Plan complete!” says Merlin. Tick! “The stories are safe for ever. Now, {name}, ask someone you love to tell you an old story. Collect it!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Merlin the eagle taps his Big Book of Plans with one wing and straightens his wizard hat with the other. “Today’s plan, {name}: collect something! Pay attention. I know two brothers who were the best collectors ever.”',
  'More than two hundred years ago in Germany, Jacob and Wilhelm Grimm were born just one year apart. They played together, studied together and shared one room. Jacob was quiet and serious. Wilhelm was cheerful and chatty.',
  'At the desk they shared, the brothers loved to learn. As they grew, they collected old words and old books. They loved collecting. “Very organized,” says Merlin. “I approve.”',
  'When they grew up, they both worked in a library. They loved the old stories people told by the fire. But hardly any were written down. What if they were forgotten? New plan: collect them!',
  'So the brothers listened. They visited friends and neighbors who knew old tales, and wrote down every word. First in their collection came a frog who fetched a princess’s golden ball from a well.',
  'A lady named Dorothea came with her vegetable basket and told tale after tale, the same way every time. The collection grew: a frog, and now Rapunzel, a girl with very long hair in a tall tower.',
  'More tales came. Now they had a frog, a tower, and Hansel and Gretel, two clever children who find a gingerbread house in the forest and then find their way home.',
  'The brothers put the tales in a book: a frog, a tower, a gingerbread house, and many, many more. Their little brother Ludwig drew pictures for it. Children loved it, and the book grew and grew.',
  'Then the brothers collected something new: words! They began a giant dictionary of every word in German. A, B, C, D, E, F... It was so giant that other word-lovers had to finish it later.',
  '“Plan complete!” says Merlin. Tick! “Because two brothers listened, the stories are safe for ever. Now, {name}, here is YOUR plan. Ask someone you love to tell you an old story. Collect it!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Merlin the eagle taps his Big Book of Plans with one wing and straightens his wizard hat with the other. “Today’s plan, {name}: collect something! Pay attention, please. I know two brothers who were the best collectors ever. They did not collect shiny things. They collected stories.”',
  'More than two hundred years ago in Germany, Jacob and Wilhelm Grimm were born just one year apart. They played together, studied together and shared one room and one desk. Jacob was quiet and serious. Wilhelm was cheerful and chatty. They stayed best friends their whole lives.',
  'At the desk they shared, the brothers loved to learn. As they grew, they collected old words and old books. They loved collecting. “Very organized,” says Merlin. “I approve.” So their collection began with old words and old books.',
  'When they grew up, they both worked in a library. They loved the old stories that people told by the fire on winter evenings. But hardly any were written down. What if they were forgotten one day? New plan: collect them! Words, books, and now stories.',
  'So the brothers listened. They visited friends and neighbors who knew old tales, and they wrote down every word. First in their collection came the Frog King, a frog who fetched a princess’s golden ball from a well.',
  'A lady named Dorothea Viehmann came with her vegetable basket and told tale after tale, slowly, the same way every time, so the brothers could write. The collection grew: a frog, and now Rapunzel, a girl with very long hair in a tall tower.',
  'More tales came. Now they had a frog, a tower, and Hansel and Gretel, two clever children who find a gingerbread house in the forest and then find their way home. “I would have brought a map,” says Merlin.',
  'In 1812, the brothers put the tales in a book: a frog, a tower, a gingerbread house, and many more. Later their little brother Ludwig drew pictures for it. Children loved it, and the book grew and grew, until it held more than two hundred tales.',
  'Then the brothers collected something new: words! They began a giant dictionary of every word in German. A, B, C, D, E, F... It was so giant that they only reached the letter F. Other word-lovers finished it more than a hundred years later.',
  '“Plan complete!” says Merlin. Tick! “Because two brothers listened, the stories are safe for ever, and children read them all over the world. Now, {name}, here is YOUR plan. Ask someone you love to tell you an old story. Collect it!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Merlin the eagle taps his Big Book of Plans with one wing and straightens his wizard hat with the other. “Today’s plan, {name}: collect something! Pay attention, please, and no wriggling. I know two brothers who were the best collectors ever. They did not collect shiny things or shells. They collected stories, and I will tell you exactly how they did it.”',
  'More than two hundred years ago in Germany, Jacob and Wilhelm Grimm were born just one year apart, in a big family full of brothers and one sister. They played together, studied together and shared one room and one desk. Jacob was quiet and serious. Wilhelm was cheerful and chatty. They stayed best friends and worked side by side their whole lives.',
  'At the desk they shared, the brothers loved to learn, and they studied side by side. As they grew, they collected old words and old books. They loved collecting. “Very organized,” says Merlin. “I approve.” So their collection began with old words and old books. Remember that list, because it is about to grow.',
  'When they grew up, they both worked in a library, surrounded by old books. They loved the old stories that people told by the fire on winter evenings. But hardly any were written down. They lived only in people’s memories. What if they were forgotten one day? New plan: collect them! Words, books, and now stories.',
  'So the brothers listened. They visited friends and neighbors who had known old tales since they were small, and the brothers wrote down every word. First in their collection came the Frog King, about a frog who fetched a princess’s golden ball from a well. It became the very first tale in their book.',
  'A lady named Dorothea Viehmann came to their house with her vegetable basket. She knew dozens of tales, and she told each one slowly, the same way every time, so the brothers could write. The collection grew: a frog, and now Rapunzel, a girl with very long hair in a tall tower. “A good collector is a good listener,” says Merlin.',
  'More tales came, and the list grew. Now they had a frog, a tower, and Hansel and Gretel, two clever children who find a gingerbread house in the forest and then find their way home. “I would have brought a map,” says Merlin. “But they did very well without one.”',
  'In 1812, the brothers put the tales in a book: a frog, a tower, a gingerbread house, and many more. Later their little brother Ludwig drew pictures for it. Children loved it, and the brothers kept adding to it for years, until it held more than two hundred tales. Cinderella is in there, and Snow White too.',
  'Then the brothers collected something new: words! They began a giant dictionary of every word in German, with notes on where each word came from. A, B, C, D, E, F... It was so giant that they only reached the letter F. Other word-lovers finished it more than a hundred years later. “Some plans need many helpers,” says Merlin.',
  '“Plan complete!” says Merlin. Tick! “Old books, a frog, a tower, a gingerbread house and a mountain of words. Because two brothers listened, the stories are safe for ever, and children read them all over the world. Now, {name}, here is YOUR plan. Ask someone you love to tell you an old story. Collect it!”',
];

export default {
  id: 'the-story-collectors',
  title: 'The Story Collectors: The True Story of the Brothers Grimm',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Merlin the eagle and his Big Book of Plans show {name} how two brothers, Jacob and Wilhelm Grimm, collected old fairy tales by listening to storytellers, and then began a giant dictionary.',
  lesson:
    'True facts: Jacob and Wilhelm Grimm wrote down old tales told by storytellers, such as Hansel and Gretel and Rapunzel, in a book first printed in 1812, and began a giant German dictionary that others finished; listening carefully keeps stories safe.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Merlin is a proud brown eagle in a blue wizard hat with stars, carrying his enormous Big Book of Plans and a tick-marking quill; he perches on every page, a little bossy and very pleased. A “collection shelf” runs along the bottom of each page and gains one small picture at a time: an old book, a slip of paper with an old word, a frog with a golden ball, a tall tower with a long braid, a gingerbread house, a fat dictionary. The history pages show Germany in the late 1700s and early 1800s in cozy forest greens, timber browns and candle gold: half-timbered houses, a shared room with one desk and two quills, tall library shelves, a fireside, a market lady with a vegetable basket. The fairy-tale glimpses are friendly and bright, with nothing scary.',
  scenes: [
    'Merlin the eagle in his starry wizard hat, tapping a huge Big Book of Plans open to a page headed “Collect!”; the child beside him; an empty shelf along the bottom.',
    'Two boys in old-fashioned clothes sharing one desk in a half-timbered house, one serious with a book, one laughing; two quills in one inkpot.',
    'The two boys at their shared desk in their shared room, reading old books and copying old words onto slips of paper; an old book and a word slip appear on the collection shelf.',
    'The grown-up brothers among tall library shelves, looking out at a family telling stories by a fire; a thought-cloud of stories drifting away like smoke.',
    'A cozy parlour: friends telling a tale while the brothers write; above them, a friendly frog holding a golden ball beside a well; the frog joins the shelf.',
    'A smiling market lady with a vegetable basket telling a story with her hands; above her, a tall tower with a long golden braid hanging down; the tower joins the shelf.',
    'Two children hand in hand looking at a bright gingerbread house with sweets on the roof in a sunny forest clearing; the house joins the shelf.',
    'A printed book of tales open on a table; a younger brother drawing a picture for it; children crowding round to look.',
    'The two brothers, older now, at one desk heaped with paper slips of words, an enormous dictionary growing beside them with tabs A to F.',
    'Merlin making a big tick in his Big Book of Plans; the full collection shelf glowing; the child listening to a grandparent tell a story.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'The old stories might be forgotten! How would {name} catch a story: write it down or draw a picture?',
      options: [
        {
          icon: '✍️',
          label: 'Write it down',
          line: '“Write it down!” says {name}. Merlin nods. That is exactly what the brothers did.',
        },
        {
          icon: '🖍️',
          label: 'Draw a picture',
          line: '“Draw it!” says {name}. Good plan! Pictures came later. First, the brothers picked up their pens.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'The brothers collected words. Which word would {name} collect first: a tiny word or a very long word?',
      options: [
        {
          icon: '🐜',
          label: 'A tiny word',
          line: '“A tiny word!” says {name}. Merlin writes “up” in the Big Book of Plans with a flourish.',
        },
        {
          icon: '🦒',
          label: 'A very long word',
          line: '“A very long word!” says {name}. Merlin writes “extraordinary” in the Big Book of Plans. It takes a while.',
        },
      ],
    },
  ],
  voice: 'cumulative',
  touches: ['collect-them', 'talks-to-reader', 'ask-why'],
} satisfies StarterStory;
