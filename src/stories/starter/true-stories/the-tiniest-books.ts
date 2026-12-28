import type { PageTexts, StarterStory } from '../types';

// A true story guided by Cheddar the mouse: how Charlotte, Emily and Anne
// Brontë began as children making matchbox-sized books for toy soldiers and
// grew up to be writers, first under the names Currer, Ellis and Acton Bell.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look, {name}! A teeny book!',
  'A windy hill. A stone house.',
  'Papa brings a box!',
  'Twelve soldiers! One each!',
  'A pretend land! Glass Town!',
  'Tiny books for tiny soldiers!',
  'Write, write, write!',
  'Secret names! Shh!',
  'Big books! Three sisters!',
  'Your turn, {name}! Write!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Cheddar the mouse finds a teeny book. “Look, {name}! It’s my size!”',
  'Long ago, four children lived in a stone house on a windy hill.',
  'One night, Papa came home with a box for their brother.',
  'Twelve wooden soldiers! Each child picked one to keep.',
  'The soldiers needed a land. The children made up Glass Town!',
  'Soldiers need books. So the children made books as small as matchboxes.',
  'The sisters grew up. They never stopped writing stories.',
  'They sent out poems with secret names: Currer, Ellis and Acton Bell.',
  'Then came three big books. Readers loved them! Who were the Bells?',
  '“Three sisters!” squeaks Cheddar. “Let’s make a tiny book too, {name}!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Cheddar the mouse holds up a book no bigger than a matchbox. “Look, {name}! A book just my size! Who made it?”',
  'About two hundred years ago, in a stone house on a windy hill in England, lived Charlotte, Branwell, Emily and Anne Brontë.',
  'One night, Papa came home late with a present for Branwell. In the morning, Branwell ran to show his sisters the box.',
  'Twelve wooden soldiers! Each child grabbed one and gave it a name. Charlotte called hers the Duke of Wellington.',
  'The soldiers needed somewhere to live. So the children made up a whole pretend land called Glass Town, with kings, ships and palaces.',
  'Soldiers need something to read! So the children made tiny books from scraps of paper, with writing so small you need a magnifying glass.',
  '“Did they stop when they grew up?” asks Cheddar. No! Charlotte, Emily and Anne kept writing at the same table, evening after evening.',
  'Back then, some people thought ladies should not write books. So the sisters chose secret names: Currer, Ellis and Acton Bell.',
  'Their first book sold only two copies. They tried again! Soon everyone was reading Jane Eyre and asking, “Who are the Bells?”',
  '“Three sisters who started with toy soldiers!” squeaks Cheddar. “{name}, let’s make a tiny book. Mine is about the moon. It’s cheese, you know.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Cheddar the mouse holds up a book no bigger than a matchbox. “Look, {name}! A book just my size!” he squeaks. “Did a mouse make it?” No, Cheddar. Four children did. Here is their true story.',
  'About two hundred years ago, in a stone house at the top of a village called Haworth, in England, lived four children: Charlotte, Branwell, Emily and Anne Brontë. Outside, the wind raced over the wild, grassy hills.',
  'One June night, Papa came home late from a trip with a present for Branwell. The children were already asleep. In the morning, Branwell ran to his sisters’ door with the box.',
  'Inside were twelve wooden soldiers! Each child grabbed one and gave it a name. Charlotte picked the tallest and called him the Duke of Wellington. Emily’s looked very serious, so they called him Gravey.',
  'The soldiers needed somewhere to live. So the children invented a pretend land called Glass Town, with kings, ships, palaces and even magazines. “A pretend game with its own magazines?” says Cheddar. “That’s a BIG game.”',
  'Soldiers need something to read! So the children stitched tiny books from scraps of paper, about the size of a matchbox. The writing was teeny, to look like real print. Grown-ups could hardly read it!',
  '“Did they stop when they grew up?” asks Cheddar. Not at all! In the evenings, Charlotte, Emily and Anne walked round and round the dining table, talking about their stories. Emily’s big dog, Keeper, was never far away.',
  'The sisters dreamed of making real books. But back then, some people thought ladies should not be writers. So they chose secret names that kept their own first letters: Currer, Ellis and Acton Bell.',
  'Their first book, a book of poems, sold only two copies at first. Did they give up? No! Each sister wrote a long story. Soon everyone was reading Jane Eyre and asking, “Who ARE these Bells?”',
  'At last the secret was out: three sisters who started with toy soldiers! “{name}, let’s make a tiny book,” squeaks Cheddar. “Mine is about the moon. It’s made of cheese, you know.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Cheddar the mouse holds up a book no bigger than a matchbox. “Look, {name}! A book just my size!” he squeaks. “Did a mouse make it?” No, Cheddar. Four children made it, a very long time ago, for readers even smaller than you. Here is their true story.',
  'About two hundred years ago, in a stone house at the top of a steep village called Haworth, in the north of England, lived four children: Charlotte, Branwell, Emily and Anne Brontë. Outside, the wind raced over wild, grassy hills called the moors.',
  'One June night in 1826, Papa came home late from a trip to the town of Leeds with a present for Branwell. The children were already asleep. In the morning, Branwell ran to his sisters’ door with the box.',
  'Inside were twelve wooden soldiers! Each child grabbed one and gave it a name. Charlotte picked the tallest and called him the Duke of Wellington. Emily’s looked very serious, so they called him Gravey. Anne’s was a funny little fellow named Waiting-Boy.',
  'The soldiers needed somewhere to live. So the children invented a pretend land called Glass Town, with kings, ships, palaces and even its own magazines. Later came two more kingdoms, Angria and Gondal. “A pretend game with THREE lands?” says Cheddar. “That’s a big game.”',
  'Soldiers need something to read! So the children stitched tiny books from scraps of paper, even old sugar bags, each about the size of a matchbox. The writing was teeny, to look like real print. Grown-ups could hardly read it, which kept it nicely secret!',
  '“Did they stop when they grew up?” asks Cheddar. Not at all! In the evenings, Charlotte, Emily and Anne walked round and round the dining table, talking about their stories. Emily’s big dog, Keeper, was never far away, and neither was Anne’s silky spaniel, Flossy.',
  'The sisters dreamed of making real, printed books. But back then, some people thought ladies should not be writers, and would not read their books fairly. So they chose secret names that kept their own first letters: Currer, Ellis and Acton Bell.',
  'Their first book, a book of poems, sold only two copies at first. Did they give up? No! Each sister wrote a long story: Charlotte’s Jane Eyre, Emily’s Wuthering Heights and Anne’s Agnes Grey. Soon readers everywhere were asking, “Who ARE these Bells?”',
  'At last the secret was out: three sisters who started with a box of toy soldiers! Their tiny books are kept safe in their old house, which is a museum now. “{name}, let’s make one,” squeaks Cheddar. “Mine is about the moon. It’s made of cheese, you know.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Cheddar the mouse holds up a book no bigger than a matchbox, stitched down the middle with thread. “Look, {name}! A book just my size!” he squeaks. “Did a mouse make it?” No, Cheddar. Four children made it, a very long time ago, for readers even smaller than you. Sit down on this cheese crumb and listen. Here is their true story.',
  'About two hundred years ago, in a stone house at the top of a steep village called Haworth, in the north of England, lived four children: Charlotte, Branwell, Emily and Anne Brontë. Their papa was the village minister. Outside, the wind raced over wild, grassy hills called the moors, and the children raced over them too.',
  'One June night in 1826, Papa came home late from a trip to the town of Leeds with a present for Branwell. The children were already asleep. In the morning, Branwell ran to his sisters’ door with the box. Charlotte wrote the whole morning down later, so we know just what happened next.',
  'Inside were twelve wooden soldiers! Each child grabbed one and gave it a name. Charlotte picked the tallest and called him the Duke of Wellington, after a famous hero of the day. Emily’s looked very serious, so they called him Gravey. Anne’s was a funny little fellow named Waiting-Boy, and Branwell chose one too.',
  'The soldiers needed somewhere to live. So the children invented a pretend land called Glass Town, with kings, ships, palaces and even its own magazines. Later came two more kingdoms: Angria, for Charlotte and Branwell, and Gondal, for Emily and Anne. “A pretend game with THREE lands?” says Cheddar. “That’s a big game. Is there a cheese shop?”',
  'Soldiers need something to read! So the children stitched tiny books from scraps of paper, even old sugar bags, each about the size of a matchbox. They filled them with stories, poems and maps. The writing was teeny, to look like real print. Grown-ups could hardly read it without a magnifying glass, which kept everything nicely secret!',
  '“Did they stop when they grew up?” asks Cheddar. Not at all! In the evenings, Charlotte, Emily and Anne walked round and round the dining table, talking about their stories. Charlotte could not see far, so she held her pages close to her nose. Emily’s big dog, Keeper, was never far away, and neither was Anne’s silky spaniel, Flossy.',
  'The sisters dreamed of making real, printed books. But back then, some people thought ladies should not be writers, and would not read their books fairly. That was not fair at all! So the sisters thought of a clever plan. They chose secret names that kept their own first letters: Currer, Ellis and Acton Bell.',
  'Their first book, a book of poems, sold only two copies at first. Did they give up? No! Each sister wrote a long story: Charlotte’s Jane Eyre, Emily’s Wuthering Heights and Anne’s Agnes Grey. Soon readers everywhere were asking, “Who ARE these Bells?” So Charlotte and Anne took a train to London and surprised their publisher.',
  'The secret was out: three sisters who started with a box of toy soldiers! People still read their books today, and their tiny books are kept safe in their old house, which is a museum now. “{name}, let’s make one,” squeaks Cheddar. “Fold, snip, stitch! Mine is about the moon. It’s made of cheese, you know.”',
];

export default {
  id: 'the-tiniest-books',
  title: 'The Tiniest Books: The True Story of the Brontë Sisters',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Cheddar the mouse finds a book just his size and tells {name} the true story of Charlotte, Emily and Anne Brontë, who made matchbox-sized books for toy soldiers and grew up to be famous writers.',
  lesson:
    'True facts: the Brontë children invented pretend kingdoms and wrote tiny books for twelve toy soldiers, and the sisters first published as Currer, Ellis and Acton Bell; pretend games can grow into real work, and trying again pays off.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Cheddar is a small, round, cheerful mouse who pops up in a corner of every page, often carrying a crumb of cheese or the tiny book. The history pages show the north of England in the 1820s to 1840s in soft heather purples, stone grays and candle gold: a grey stone parsonage at the top of a steep cobbled village, windy moors with purple heather, four children in simple old-fashioned clothes, a wooden box of twelve painted toy soldiers, books the size of a matchbox with teeny brown-ink writing, a dining table with a lamp, a big tawny dog and a small black-and-white spaniel. Cozy, lively and never gloomy.',
  scenes: [
    'Cheddar the mouse proudly holding up a tiny hand-stitched book the size of a matchbox, showing it to the child; a magnifying glass lies nearby.',
    'A grey stone house at the top of a steep village, purple moors rolling away behind it, four children running in the wind with their hair flying.',
    'Morning light in a hallway: a boy in a nightshirt, Branwell, hurrying to a bedroom door hugging a wooden box.',
    'The open box with twelve painted wooden soldiers; four children each holding one up, the tallest in Charlotte’s hand; Cheddar saluting.',
    'The toy soldiers lined up on a rug that turns, in the children’s imagination, into a shining pretend city with glass towers, ships and a palace.',
    'Close-up of small hands stitching a matchbox-sized book from paper scraps, a pen with teeny writing, one toy soldier “reading” a finished book; Cheddar peering through a magnifying glass.',
    'Three grown-up sisters walking round a dining table by lamplight, papers in hand, a big tawny dog and a small spaniel resting by the fire.',
    'The three sisters at the table writing three names on a parcel: Currer, Ellis and Acton Bell; Cheddar holding a finger to his lips.',
    'A bookshop window long ago with three books on show and curious readers peering in; a small sign reads “By the Bells”.',
    'The child and Cheddar at a table folding and stitching their own tiny book; Cheddar’s has a round yellow moon like a cheese on the cover.',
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
      ask: 'Each child picked a soldier. Which one would {name} pick: the tallest soldier or the smallest?',
      options: [
        {
          icon: '🎖️',
          label: 'The tallest',
          line: '“The tallest!” says {name}. That is the one big sister Charlotte chose! But where will the soldier live?',
        },
        {
          icon: '🐭',
          label: 'The smallest',
          line: '“The smallest!” says {name}. Cheddar cheers for small ones! But where will the soldier live?',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What would {name} write in a tiny book: an adventure or a poem?',
      options: [
        {
          icon: '⛵',
          label: 'An adventure',
          line: '“An adventure!” says {name}. The children wrote adventures too, lots and lots of them.',
        },
        {
          icon: '🪶',
          label: 'A poem',
          line: '“A poem!” says {name}. The children wrote poems too, lots and lots of them.',
        },
      ],
    },
  ],
  voice: 'family-talk',
  touches: ['tiny-world', 'pretend-turns-real', 'you-can-be'],
} satisfies StarterStory;
