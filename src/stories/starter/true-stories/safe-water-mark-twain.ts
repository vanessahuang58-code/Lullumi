import type { PageTexts, StarterStory } from '../types';

// A true story guided by Luna the wolf pup: Samuel Clemens, born the year
// Halley's comet came by, grew up beside the Mississippi, became a steamboat
// pilot and took his writing name, Mark Twain, from a river call.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A comet, {name}! Whoosh!',
  'Baby Sam. A big river.',
  'Toot, toot! A steamboat!',
  'Sam steers the big boat!',
  'How deep? Mark twain! Safe!',
  'Sam goes far away. Sam writes.',
  'A new name: Mark Twain!',
  'A jumping frog! Tom Sawyer!',
  'White suit. Lots of cats!',
  'Look up, {name}! Stars!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Luna the wolf pup looks up. “A comet, {name}! Sam was born under one.”',
  'Sam grew up by a great wide river. What did Sam love best? The river!',
  'Toot, toot! A steamboat was coming! Sam ran down to see.',
  'When Sam grew up, he learned to steer a steamboat himself.',
  'How deep is the water? “Mark twain!” That means deep enough. Safe!',
  'Later, Sam went far out west and wrote funny stories.',
  'He needed a writing name. He picked Mark Twain!',
  'He wrote about a jumping frog, and a boy named Tom Sawyer.',
  'Sam wore white suits and loved cats with funny names.',
  '“The comet will come back, {name},” says Luna. “Like a good story.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Luna the wolf pup points her nose at the sky. “Long ago, {name}, a comet with a shining tail came by. That year, a baby named Sam was born.”',
  'Sam Clemens grew up in a small town in America, beside the great, wide Mississippi River. What did Sam love best? The river!',
  'Toot, toot! When a steamboat came puffing round the bend, the whole town ran to see. Sam ran fastest of all.',
  'When Sam grew up, he learned to be a steamboat pilot. He had to remember every bend and every sandbank of the long river.',
  'How deep is the water? A sailor dropped a rope to find out. “Mark twain!” he called. That meant deep enough. Safe water!',
  'One day the steamboats stopped running for a while. So Sam rode far out west and began to write funny stories for a newspaper.',
  'Sam needed a writing name. What did Sam love best? The river! So he chose the river call: Mark Twain.',
  'His story about a jumping frog made everybody laugh. Then he wrote Tom Sawyer, about a boy who lived by a river, just like Sam.',
  'When he was older, Sam wore white suits, even in winter. He loved cats and gave them funny names, like Bambino.',
  '“People still read his books,” says Luna. “And the comet still comes back, {name}, about every seventy-six years. Let’s watch for it!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Luna the wolf pup points her nose at the night sky, and the gold star on her head twinkles. “Long ago, {name}, a comet with a shining tail came by. That very year, a baby named Sam was born.”',
  'Sam Clemens grew up in a small town called Hannibal, in America, beside the great, wide Mississippi River. He swam, he fished and he explored a big cave. But what did Sam love best? The river!',
  'Toot, toot! When a steamboat came puffing round the bend, the whole sleepy town woke up and ran to see. Sam ran fastest of all. Every boy in town dreamed of working on a steamboat.',
  'When Sam grew up, his dream came true. He learned to be a steamboat pilot! He had to remember every bend, every island and every sandbank of the long river, by day and by night.',
  'How deep is the water? A sailor dropped a rope with marks on it to find out. “Mark twain!” he called. That meant two fathoms deep, about as deep as two tall men. Safe water for the boat!',
  'One day the steamboats stopped running for a while. So Sam rode a stagecoach far out west. He looked for silver and found none! Then he began to write funny stories for a newspaper.',
  'Sam needed a writing name. What did Sam love best? The river! So he chose the happy river call that meant safe water: Mark Twain. Soon everyone knew that name.',
  'His story about a jumping frog made the whole country laugh. Then he wrote The Adventures of Tom Sawyer, about a boy who lived by a river and got into mischief, just like young Sam.',
  'When he was older, Sam wore white suits, even in winter. He sometimes wrote in bed. He loved cats and gave them funny names, like Bambino, Zoroaster and Blatherskite.',
  '“People still read his books and laugh,” says Luna. “And the comet still comes back, {name}, about every seventy-six years. What do you love best? Maybe you will write about it one day.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Luna the wolf pup points her nose at the night sky, and the gold star on her head twinkles. “Long ago, in 1835, {name}, a famous comet with a shining tail came by. It is called Halley’s comet. That very year, in a tiny village in America, a baby named Sam was born.”',
  'Sam Clemens grew up in a small town called Hannibal, in Missouri, beside the great, wide Mississippi River. He swam, he fished, he played tricks and he explored a big cave with his friends. But what did Sam love best? The river!',
  'Toot, toot! When a steamboat came puffing round the bend, with its tall chimneys and its big paddle wheel, the whole sleepy town woke up and ran to see. Sam ran fastest of all. Every boy in town dreamed of working on a steamboat.',
  'When Sam grew up, his dream came true. A pilot named Horace Bixby agreed to teach him. Sam had to remember every bend, every island and every sandbank of the river, by day and by night. He filled a notebook, and it still was not enough!',
  'How deep is the water? A sailor dropped a rope with marks on it to find out. “Mark twain!” he called. Twain is an old word for two. It meant two fathoms deep, about as deep as two tall men. Safe water for the boat!',
  'After two years, Sam was a real pilot. Then one day the steamboats stopped running for a while. So Sam rode a bumpy stagecoach far out west. He looked for silver and found none! Then he began to write funny stories for a newspaper.',
  'Sam needed a writing name. What did Sam love best? The river! So he chose the happy river call that meant safe water: Mark Twain. Soon everyone knew that name, and it is the name on all his books.',
  'His story about a jumping frog made the whole country laugh. Then he wrote The Adventures of Tom Sawyer, about a boy who lived by a river and got into mischief, just like young Sam. Tom even tricks his friends into painting a fence for him!',
  'Sam wrote in a little room with eight sides and windows all round, a bit like the pilot’s cabin on a steamboat. When he was older, he wore white suits, even in winter. He loved cats and gave them funny names, like Bambino, Zoroaster and Blatherskite.',
  '“People still read his books and laugh,” says Luna. “And the comet still comes back, {name}, about every seventy-six years. It will be back when you are grown up. What do you love best? Maybe you will write about it one day.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Luna the wolf pup points her nose at the night sky, and the gold star on her head twinkles. “Long ago, in 1835, {name}, a famous comet with a shining tail came by. It is called Halley’s comet, and it visits only once in a long, long while. That very year, in a tiny village in America, a baby named Samuel Clemens was born. Everyone called him Sam.”',
  'Sam grew up in a small town called Hannibal, in Missouri, beside the great, wide Mississippi River. It is one of the longest rivers in the world, brown and slow and full of surprises. Sam swam, he fished, he played tricks and he explored a big cave with his friends. But what did Sam love best? The river!',
  'Toot, toot! When a steamboat came puffing round the bend, with its tall chimneys and its big splashing paddle wheel, the whole sleepy town woke up and ran to see. Sam ran fastest of all. Every boy in town dreamed of working on a steamboat, and the grandest job of all was the pilot, who steered.',
  'When Sam grew up, his dream came true. A pilot named Horace Bixby agreed to teach him. Sam had to remember every bend, every island and every sandbank along more than a thousand miles of river, by day and by night, going up and coming down. He filled a notebook, and it still was not enough! He had to keep it all in his head.',
  'How deep is the water? A boat that touched the bottom would get stuck. So a sailor dropped a rope with marks on it to find out. “Mark twain!” he called. Twain is an old word for two. It meant two fathoms deep, about as deep as two tall men standing one on top of the other. Safe water for the boat!',
  'After two years of learning, Sam was a real pilot, and he was very proud. Then one day the steamboats stopped running for a while. So Sam rode a bumpy stagecoach far out west with his brother. He looked for silver and found none at all! Then he tried something new. He began to write funny stories for a newspaper.',
  'Sam needed a writing name. What did Sam love best? The river! So he chose the happy river call that meant safe water: Mark Twain. He signed it under his stories, and readers laughed and asked for more. Soon everyone knew that name, and it is the name on all his books.',
  'His story about a jumping frog made the whole country laugh. Then he wrote The Adventures of Tom Sawyer, about a boy who lived by a river and got into mischief, just like young Sam. Tom even tricks his friends into painting a fence for him! The town in the book is really Hannibal, with a made-up name.',
  'In summer, Sam wrote in a little room with eight sides and windows all round, a bit like the pilot’s cabin on a steamboat. Sometimes he wrote in bed. When he was older, he wore white suits, even in winter. He loved cats and gave them funny names, like Bambino, Zoroaster and Blatherskite, so children could practice saying big words.',
  '“People all over the world still read his books and laugh,” says Luna. “And the comet still comes back, {name}, about every seventy-six years. It will be back when you are grown up. Sam wrote about the thing he loved best. What do you love best? Maybe you will write about it one day.”',
];

export default {
  id: 'safe-water-mark-twain',
  title: 'Safe Water! The True Story of Mark Twain',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Luna the wolf pup tells {name} the true story of Sam Clemens, the river-loving boy who became a steamboat pilot, borrowed the river call “mark twain” for his writing name and wrote Tom Sawyer.',
  lesson:
    'True facts: Samuel Clemens was born in 1835, the year Halley’s comet came by, grew up beside the Mississippi, became a steamboat pilot and took the name Mark Twain from a call meaning two fathoms of safe water; write about what you love best.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode, with a starry sky on the first and last pages). Luna is a small grey wolf pup with a gold star on her head; she trots along the riverbank or sits on the steamboat rail on every page. The history pages show America in the 1830s to 1890s in sunny river colors: a wide brown-gold Mississippi, a sleepy white-fenced town, a big white steamboat with two tall black chimneys and a red paddle wheel, a glass pilot house with a huge wooden wheel, a stagecoach in dusty western hills, a little eight-sided writing room with windows all round. Sam has wild curly hair that turns white, a big moustache and, later, a white suit. A bright comet with a long soft tail appears in the sky at the start and the end.',
  scenes: [
    'A starry night sky with a bright comet and its long shining tail over a tiny wooden village; Luna the wolf pup and the child looking up, Luna’s gold star twinkling.',
    'A sunny small town beside a huge wide river; barefoot young Sam on the bank with a fishing pole, gazing at the water.',
    'A big white steamboat puffing round the bend, paddle wheel splashing; townspeople and children running down to the dock, Sam in front.',
    'Grown-up Sam at the great wooden wheel in the glass pilot house, a notebook stuffed in his pocket, an older pilot pointing at the river ahead.',
    'A sailor at the front of the boat lowering a marked rope into the water and calling out; the words “Mark twain!” curl up in a ribbon; Luna watching from the rail.',
    'A stagecoach rattling through dusty western hills; then Sam at a newspaper desk with an empty miner’s pan beside him and a pen in his hand.',
    'Sam signing a page with a flourish: “Mark Twain”; behind the name, a faint picture of the river and a steamboat.',
    'A frog in mid-leap on one side; on the other, a boy with a paintbrush beside a long white fence while his friends do the painting.',
    'White-haired Sam in a white suit in a little eight-sided room with windows all round, three cats on the desk and one on his shoulder.',
    'Night again: the child and Luna on a riverbank under the stars, a faint comet in the sky and a steamboat’s lights reflected in the water.',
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
      ask: 'All aboard the steamboat! What will {name} do: toot the whistle or call out “Mark twain!”?',
      options: [
        {
          icon: '📣',
          label: 'Toot the whistle',
          line: '“Toot, toot!” goes {name}. The big boat glides safely on down the river.',
        },
        {
          icon: '🌊',
          label: 'Call “Mark twain!”',
          line: '“Mark twain!” calls {name}. Safe water! The big boat glides on down the river.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Sam gave his cats funny names. What would {name} call a cat: Whiskers or Captain Fluff?',
      options: [
        {
          icon: '🐱',
          label: 'Whiskers',
          line: '“Whiskers!” says {name}. Sam would have liked that. Luna looks up at the sky again.',
        },
        {
          icon: '🧢',
          label: 'Captain Fluff',
          line: '“Captain Fluff!” says {name}. Sam would have laughed. Luna looks up at the sky again.',
        },
      ],
    },
  ],
  voice: 'repeat-predict',
  touches: ['shout-along', 'ask-why', 'you-can-be'],
} satisfies StarterStory;
