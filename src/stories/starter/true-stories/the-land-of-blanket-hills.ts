import type { PageTexts, StarterStory } from '../types';

// A sleepy true story with Barnaby the bear, told in soft goodnight lines:
// Robert Louis Stevenson, the boy who played on his bedclothes in "the land of
// counterpane", and who later drew a treasure map with his stepson that turned
// into Treasure Island.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bedtime, {name}. Barnaby yawns.',
  'Little Louis. In bed again.',
  'Goodnight, lamplighter.',
  'One more story, Cummy.',
  'Blanket hills. Tiny soldiers.',
  'Lighthouses? No. Stories.',
  'Rain. Paints. A treasure map!',
  'Treasure Island! Goodnight, map.',
  'Poems. Ships. Far islands.',
  'Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Barnaby the bear pulls on his nightcap. “A bedtime story, {name}. A true one.”',
  'Long ago, a boy named Louis was often sick and had to stay in bed.',
  'From his window he watched a man light the street lamps. Goodnight, lamplighter.',
  'His nurse, Cummy, told him story after story. Goodnight, Cummy.',
  'His blanket became hills. His toy soldiers marched up and down.',
  'His family built lighthouses. But Louis wanted to write stories.',
  'One rainy day, grown-up Louis and a boy named Lloyd painted a treasure map.',
  'The map became a story: Treasure Island! Goodnight, map.',
  'Louis wrote poems too. Then he sailed away to warm, far islands.',
  'Goodnight, hills. Goodnight, ships. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Barnaby the bear pulls his nightcap over his ears and yawns. “Snuggle down, {name}. This is a true story about a boy in bed.”',
  'Long ago, in a grey, misty city in Scotland, lived a boy named Louis. He was often sick, and he spent many days and nights in bed.',
  'Each evening, Louis watched from his window as a man with a ladder came to light the street lamps, one by one. Goodnight, lamplighter.',
  'When Louis could not sleep, his nurse, Cummy, sat beside him and told him stories until morning came. Goodnight, Cummy.',
  'In bed, Louis made a whole world. His knees were hills. His sheets were the sea. His toy soldiers marched across the blanket. Goodnight, soldiers.',
  'Louis’s papa built lighthouses, and so had his grandpa. Everyone thought Louis would too. But Louis wanted to write stories. Goodnight, lighthouses.',
  'One rainy summer, grown-up Louis sat with his stepson, Lloyd, and a box of paints. Together they made a map of an island, with a hidden treasure.',
  'Louis looked at the map, and a story sailed into his head: Treasure Island! He wrote a chapter every day. Goodnight, map.',
  'Later, Louis wrote poems about being little: the lamplighter, his shadow, and the land on his bed. Then he sailed away to live on a warm, far island.',
  'Barnaby’s eyes are closing. Goodnight, lamps. Goodnight, blanket hills. Goodnight, ships. Goodnight, {name}. Sweet dreams.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Barnaby the bear pulls his nightcap down over his ears and gives a great big yawn. “Snuggle down, {name},” he mumbles. “This is a true story about a boy who had adventures without ever leaving his bed.”',
  'Long ago, in a grey, misty city in Scotland called Edinburgh, lived a boy named Robert Louis Stevenson. Everyone called him Louis. He was often sick, and he spent many days and nights tucked up in bed.',
  'Each evening, Louis watched from his window as a man with a ladder and a light came down the street. He lit the street lamps, one by one, until the whole road glowed. Goodnight, lamplighter.',
  'When Louis could not sleep, his nurse sat beside him. Her name was Alison, but he called her Cummy. She told him stories and sang him songs until morning came. Goodnight, Cummy.',
  'In bed, Louis made a whole world. His knees were hills. His sheets were the sea, with ships sailing on them. His toy soldiers marched across the blanket. He called it the land of counterpane, which is an old word for bedspread.',
  'Louis’s papa built lighthouses, and so had his grandpa. Everyone thought Louis would build them too. But Louis wanted to write stories. It took courage to say so, and in the end his family understood. Goodnight, lighthouses.',
  'One rainy summer, grown-up Louis was on holiday with his family. His stepson, Lloyd, had a box of paints. Together they made a map of an island, with hills, bays and a place where treasure was buried.',
  'Louis looked at the map, and a story sailed into his head: Treasure Island! He wrote a chapter every day and read it aloud by the fire. Even his papa joined in with ideas. Goodnight, map.',
  'Later, Louis wrote a book of poems about being little: the lamplighter, his shadow, a swing, and the land on his bed. Then he sailed across the sea to live on a warm, far island, where he went on telling tales.',
  'Barnaby’s eyes are closing. Children still read Louis’s poems and stories at bedtime. Goodnight, lamps. Goodnight, blanket hills. Goodnight, ships on the sheets. Goodnight, {name}. Sweet dreams.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Barnaby the bear pulls his nightcap down over his ears and gives a great big yawn. “Snuggle down, {name},” he mumbles. “I am far too sleepy for a loud story. This is a soft, true one, about a boy who had adventures without ever leaving his bed.”',
  'Long ago, in 1850, in a grey, misty city in Scotland called Edinburgh, a boy named Robert Louis Stevenson was born. Everyone called him Louis. He was often sick, especially in the cold winters, and he spent many days and nights tucked up in bed.',
  'Each evening, Louis watched from his window as a man with a ladder and a light came down the street. He lit the gas lamps, one by one, until the whole road glowed. Louis thought it was the best job in the world. Goodnight, lamplighter.',
  'When Louis could not sleep, his nurse sat beside him. Her name was Alison Cunningham, but he called her Cummy. She told him stories and sang him songs until the morning carts rattled by. He never forgot how kind she was. Goodnight, Cummy.',
  'In bed, Louis made a whole world. His knees were hills. His sheets were the sea, with ships sailing on them. His toy soldiers marched across the blanket, and he was the giant watching over them all. He called it the land of counterpane, an old word for bedspread.',
  'Louis’s papa built lighthouses, and so had his grandpa. Everyone thought Louis would build them too, and he even studied how. But Louis wanted to write stories. It took courage to say so, and in the end his family understood. Goodnight, lighthouses.',
  'One rainy summer in Scotland, grown-up Louis was on holiday with his family. His stepson, Lloyd, who was twelve, had a box of paints. Together they made a map of an island, with hills, bays and a place where treasure was buried. Louis gave every spot a name.',
  'Louis looked at the map, and a story sailed into his head: Treasure Island! He wrote a chapter every day and read it aloud by the fire. Even his papa joined in with ideas. Later the first map got lost in the post, and Louis had to draw it all again! Goodnight, map.',
  'Later, Louis wrote A Child’s Garden of Verses, a book of poems about being little: the lamplighter, his shadow, a swing, and the land on his bed. Then he sailed across the sea to live on the warm island of Samoa, where he went on telling tales.',
  'Barnaby’s eyes are closing. Children all over the world still read Louis’s poems and stories at bedtime. Goodnight, lamps. Goodnight, blanket hills. Goodnight, ships on the sheets. Goodnight, treasure map. Goodnight, {name}. Sweet dreams.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Barnaby the bear pulls his nightcap down over his ears and gives a great big yawn. “Snuggle down, {name},” he mumbles. “I am far too sleepy for a loud story, and much too grumpy for one in the morning. This is a soft, true one, about a boy who had adventures without ever leaving his bed. I like him very much already.”',
  'Long ago, in 1850, in a grey, misty city in Scotland called Edinburgh, a boy named Robert Louis Stevenson was born. Everyone called him Louis. He was often sick, especially in the cold, damp winters, and he spent many days and nights tucked up in bed, listening to the wind and waiting for morning. But his head was full of pictures.',
  'Each evening, Louis watched from his window as a man with a ladder and a light came hurrying down the street. He lit the gas lamps, one by one, until the whole road glowed gold. Louis thought it was the best job in the world, and he hoped the man would look up and nod to him. Goodnight, lamplighter.',
  'When Louis could not sleep, his nurse sat beside him. Her name was Alison Cunningham, but he called her Cummy. She told him stories and sang him songs, and sometimes she carried him to the window to see the lights, until the morning carts rattled by. He never forgot how kind she was. Goodnight, Cummy.',
  'In bed, Louis made a whole world. His knees were hills. His sheets were the sea, with fleets of ships sailing on them. His toy soldiers marched across the blanket, and he built little towns with trees and houses. He was the giant on the pillow, watching over them all. He called it the land of counterpane, an old word for bedspread.',
  'Louis’s papa built lighthouses on rocky shores all around Scotland, and so had his grandpa. Everyone thought Louis would build them too, and he even studied how. But what Louis really wanted was to write stories. It took courage to say so. His papa was disappointed at first, but in the end his family understood. Goodnight, lighthouses.',
  'One rainy summer in the hills of Scotland, grown-up Louis was on holiday with his family. His stepson, Lloyd, who was twelve, had a box of paints to pass the wet afternoons. Together they made a map of an island, with hills, bays and a place where treasure was buried. Louis gave every spot a name, such as Spyglass Hill.',
  'Louis looked at the map, and a story sailed into his head: Treasure Island! He wrote a chapter every day and read it aloud by the fire. Even his papa joined in, and made a list of what was in an old sailor’s sea chest. Later the first map got lost in the post, and Louis had to draw it all again! Goodnight, map.',
  'Later, Louis wrote A Child’s Garden of Verses, a book of poems about being little: the lamplighter, his shadow, a swing, and the land on his bed. He put Cummy’s name at the front of the book, with thanks. Then he sailed across the sea to live on the warm island of Samoa, where people called him Tusitala, the teller of tales.',
  'Barnaby’s eyes are closing, and his voice is very small now. Children all over the world still read Louis’s poems and stories at bedtime. Goodnight, lamps. Goodnight, blanket hills. Goodnight, ships on the sheets. Goodnight, treasure map. Goodnight, far, warm islands. Goodnight, {name}. Sweet dreams.',
];

export default {
  id: 'the-land-of-blanket-hills',
  title: 'The Land of Blanket Hills: The True Story of Robert Louis Stevenson',
  mood: 'bedtime',
  genre: 'trueWriters',
  blurb:
    'Sleepy Barnaby the bear tells {name} a soft bedtime true story: Robert Louis Stevenson, the boy who made a whole world on his blanket and grew up to draw a treasure map that became Treasure Island.',
  lesson:
    'True facts: Robert Louis Stevenson was often ill in bed as a child in Edinburgh and played in “the land of counterpane”, later wrote A Child’s Garden of Verses, and drew a map with his stepson Lloyd that grew into Treasure Island; imagination can take you anywhere.',
  artStyle:
    'Hushed, cozy bedtime picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode: deep blues and violets with warm gold lamplight and soft stars). Barnaby is a big, sleepy brown bear in a striped nightcap who sits by the child’s bed on every page, getting drowsier each time until his eyes are shut on the last page. The history pages show Edinburgh, Scotland, in the 1850s and later: tall grey stone houses in mist, a lamplighter with a ladder lighting golden gas lamps, a small boy propped on pillows in a big bed, a kind nurse in a white cap, a blanket landscape with toy soldiers, tiny ships and little houses among the folds, a lighthouse beam over a dark sea, a rainy cottage window, a hand-painted island map with a compass rose and a red X, a sailing ship under a warm sunset. Each page is a little dimmer and quieter than the one before.',
  scenes: [
    'A cozy bedroom at night: Barnaby the bear in a striped nightcap yawning hugely beside the child’s bed, a small lamp glowing.',
    'A tall grey stone house in a misty old city; at an upstairs window, a small boy propped on pillows in a big bed.',
    'The view from the boy’s window: a lamplighter on a ladder lighting a gas lamp, a line of golden lamps stretching down the wet street.',
    'A kind nurse in a white cap sitting by the boy’s bed in candlelight, one hand raised as she tells a story; he listens wide-eyed.',
    'The bed as a landscape: blanket hills, toy soldiers marching through the folds, tiny ships on a sheet sea, little wooden houses and trees; the boy smiling on his pillow.',
    'A lighthouse on a rock sweeping its beam over a dark blue sea; in the corner, young Louis with a notebook instead of building plans.',
    'A rainy window in a cottage; grown-up Louis and a boy at a table with a paint box, bending over a painted map of an island.',
    'The finished island map glowing on the table with a compass rose and a red X; a sailing ship rising out of it like a dream; a family listening by the fire.',
    'A sailing ship under a warm sunset heading for a green island with palm trees; an open book of poems with a small drawing of a swing.',
    'The child fast asleep under a blanket whose folds look like hills, a toy ship on the sheet; Barnaby asleep in his chair, nightcap over his eyes.',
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
      ask: 'Louis made a world on his bed. What will {name}’s blanket be tonight: tall hills or a wide sea?',
      options: [
        {
          icon: '⛰️',
          label: 'Tall hills',
          line: '“Tall hills,” whispers {name}. Barnaby pats the blanket into a mountain. Now hush, and listen on.',
        },
        {
          icon: '🌊',
          label: 'A wide sea',
          line: '“A wide sea,” whispers {name}. Barnaby smooths the blanket into soft waves. Now hush, and listen on.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Louis and Lloyd made a treasure map. What will {name} put on a map: a hidden bay or a big red X?',
      options: [
        {
          icon: '🏝️',
          label: 'A hidden bay',
          line: '“A hidden bay,” whispers {name}. A good place for a ship to rest. And every map needs a story.',
        },
        {
          icon: '❌',
          label: 'A big red X',
          line: '“A big red X,” whispers {name}. Every treasure map needs one. And every map needs a story.',
        },
      ],
    },
  ],
  voice: 'hushed-list',
  touches: ['tiny-world', 'draw-your-way', 'slow-down'],
} satisfies StarterStory;
