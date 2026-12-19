import type { PageTexts, StarterStory } from '../types';

// A true story told by Cheddar the mouse, who hides his snacks and does NOT
// want to share with grumpy Mr. Nibbles next door: how King Moshoeshoe of
// the Basotho made a safe home on a flat-topped mountain, welcomed families
// who had lost theirs, and even sent food to people who came to fight him.
//
// Facts checked against: Britannica, "Moshoeshoe"
// (https://www.britannica.com/biography/Moshoeshoe); South African History
// Online, "King Moshoeshoe I" (https://www.sahistory.org.za); Government of
// Lesotho, Moshoeshoe's Day (11 March); Lesotho Tourism on Thaba Bosiu and
// the mokorotlo hat. Left out: the details of the wars of his time.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. My snacks! Mine!',
  'A boy! Cows! Moo!',
  'Lost homes. Hungry.',
  'A big flat mountain!',
  'Come in! Come in!',
  'Hungry? Here, eat!',
  'A school! Read!',
  'A pointy hat!',
  'A kingdom in the sky!',
  'Share! Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Cheddar. These are MY snacks. Not for grumpy Mr. Nibbles!',
  'Long ago in southern Africa, a boy named Moshoeshoe looked after cows.',
  'In hard times, many families lost their homes. They were hungry and scared.',
  'Moshoeshoe found a big flat mountain with water and grass on top.',
  'He said, “Come in! Live with us!” Everyone became one big family.',
  'Some people came to fight, then went home. He sent them food: “You must be hungry!”',
  'He asked for teachers, and children learned to read.',
  'His people wear a pointy hat shaped like a mountain!',
  'Today his land is called Lesotho, the kingdom in the sky.',
  'If a king can share with them, I can share with Mr. Nibbles. Here, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Cheddar the mouse. I keep my snacks hidden, so grumpy Mr. Nibbles next door can’t have any. Hmph. Want to hear a story?',
  'About 240 years ago, in the mountains of southern Africa, a boy was born who grew up to be called Moshoeshoe. He looked after his family’s cattle.',
  'A wise old chief taught him, “A good leader wins people’s hearts with kindness.” Then hard times came. Many families lost their homes and were hungry.',
  'Moshoeshoe led his people to a big, flat-topped mountain called Thaba Bosiu, the mountain of night. On top there was fresh water and grass. It was safe!',
  'He welcomed every family that needed a home. He gave them land and lent them cows for milk. They all became one people, the Basotho.',
  'Some people came to fight, but they couldn’t climb the mountain. When they gave up and left, Moshoeshoe sent them cows for food. “They must be hungry,” he said.',
  'Moshoeshoe asked for teachers to come, and schools were started. Lots of children learned to read and write.',
  'Basotho people wear a special straw hat with a pointy top, shaped like a mountain near Thaba Bosiu, and cozy patterned blankets.',
  'Today, Moshoeshoe’s land is a country called Lesotho. It’s so high up in the mountains that people call it the Kingdom in the Sky!',
  'Moshoeshoe even shared with people who came to fight him. So I guess I can share with Mr. Nibbles. Here, {name}, help me take him a snack!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Cheddar the mouse. I keep my snacks hidden in a secret cheese cupboard, so grumpy Mr. Nibbles next door can’t have a single crumb. He took my crumb ONCE. Hmph. Anyway. Want to hear a true story?',
  'About 240 years ago, in the green mountains of southern Africa, a boy named Lepoqo was born. When he grew up, people called him Moshoeshoe. As a boy, he looked after his family’s cattle in the high, windy hills.',
  'A wise old chief named Mohlomi taught him something important: “A good leader wins people’s hearts with kindness and fairness, not by fighting.” Then hard times came to the land. Many families lost their homes and were hungry and scared.',
  'Moshoeshoe led his people to a big, flat-topped mountain called Thaba Bosiu, which means “mountain of night.” On top there were fresh springs of water and grass for the cows, and the cliffs all around kept everyone safe.',
  'He welcomed every family that needed a home, whoever they were and wherever they came from. He gave them land and lent them cows, so they’d have milk. Together, they all became one people, the Basotho.',
  'Sometimes armies came to fight, but they could never get up the mountain. Once, when an army gave up and went home, Moshoeshoe sent them cattle for food. “They must be hungry after such a long trip,” he said. They never came back to fight.',
  'Moshoeshoe wanted his people to learn. He asked teachers to come, and they started schools. Lots of children learned to read and write.',
  'Basotho people wear a special woven straw hat with a pointy top, shaped just like a mountain near Thaba Bosiu, and warm, cozy blankets with beautiful patterns.',
  'Today, Moshoeshoe’s land is a country called Lesotho. It’s so high up in the mountains that people call it the Kingdom in the Sky! His special day, March 11, is a holiday there.',
  'Moshoeshoe even shared with people who came to fight him. Which makes my crumb problem look small. So, {name}, let’s take Mr. Nibbles a snack. Maybe he’s only grumpy because he’s hungry.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Cheddar the mouse. I keep my snacks hidden in a secret cheese cupboard behind a loose brick, so grumpy Mr. Nibbles next door can’t have a single crumb. He took my crumb ONCE, three weeks ago, and I have not forgotten. Hmph. Anyway. Want to hear a true story?',
  'About 240 years ago, in the green mountains of southern Africa, a boy named Lepoqo was born. When he grew up, people gave him a new name, Moshoeshoe, and that’s the name everyone remembers. As a boy, he looked after his family’s cattle in the high, windy hills.',
  'A wise old chief named Mohlomi taught young Moshoeshoe something important: “A good leader wins people’s hearts with kindness and fairness, not by fighting.” Moshoeshoe never forgot it. Then hard times came to the whole region. Many families lost their homes and were hungry and scared.',
  'Moshoeshoe led his people to a big, flat-topped mountain called Thaba Bosiu, which means “mountain of night,” because they arrived there at night. On top there were fresh springs of water and grass for the cows, and steep cliffs all around kept everyone safe.',
  'Moshoeshoe welcomed every family that needed a home, whoever they were and wherever they came from. He gave them land to farm and lent them cows, so they’d have milk and could start again. Together, all these different families became one people, the Basotho.',
  'Sometimes armies came to fight, but they could never get up the steep mountain. Once, when an army gave up and set off for home, Moshoeshoe sent them cattle for food. “They must be hungry after such a long journey,” he said. They were so surprised that they never came back to fight.',
  'Moshoeshoe wanted his people to learn new things. He invited teachers to come and live with the Basotho, and they started schools. Lots of children, and grown-ups too, learned to read and write.',
  'Basotho people wear a special woven straw hat with a pointy top, called a mokorotlo, shaped just like a little cone-shaped mountain near Thaba Bosiu. They also wrap up in warm, cozy blankets with beautiful patterns, perfect for cold mountain mornings.',
  'Today, Moshoeshoe’s land is a country called Lesotho. It’s so high up in the mountains that even its lowest point is higher than the lowest point of any other country in the world! People call it the Kingdom in the Sky. His special day, March 11, is a holiday there.',
  'Moshoeshoe even shared with people who came to fight him. Which makes my crumb problem look very, very small. So, {name}, let’s take Mr. Nibbles a snack. Maybe he’s only grumpy because he’s hungry. Moshoeshoe would have thought of that.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Cheddar the mouse. I keep my snacks hidden in a secret cheese cupboard behind a loose brick, so grumpy Mr. Nibbles next door can’t have a single crumb. He took my crumb ONCE, three weeks and two days ago, and I have not forgotten. Not even a little. Hmph. Anyway. Want to hear a true story? It’s about a king and a mountain.',
  'About 240 years ago, in the green mountains of southern Africa, a boy named Lepoqo was born. When he grew up, people gave him a new name, Moshoeshoe, and that’s the name everyone remembers today. As a boy, he looked after his family’s cattle in the high, windy hills, where the grass grows short and the stars come down close at night.',
  'A wise old chief named Mohlomi taught young Moshoeshoe something important: “A good leader wins people’s hearts with kindness and fairness, not by fighting.” Moshoeshoe never forgot it. Then hard times came to the whole region. Many families lost their homes, their fields and their cattle, and wandered the land hungry and scared.',
  'Moshoeshoe led his people to a big, flat-topped mountain called Thaba Bosiu, which means “mountain of night,” because they climbed it in the dark. On top there were fresh springs of water and grass for the cows, and steep cliffs all around, with only a few narrow paths up. It was the safest place for miles.',
  'Moshoeshoe welcomed every family that needed a home, whoever they were, whatever language they spoke and wherever they came from. He gave them land to farm and lent them cows, so they’d have milk and could build their lives again. Together, all these different families became one people, the Basotho.',
  'Sometimes armies came to fight, but they could never get up the steep mountain. Once, when an army gave up and set off on the long walk home, Moshoeshoe sent them cattle for food. “They must be hungry after such a long journey,” he said. The army was so astonished by his kindness that they never came back to fight.',
  'Moshoeshoe wanted his people to learn new things, too. He invited teachers to come and live with the Basotho, and together they started schools. Lots of children, and plenty of grown-ups, learned to read and write, and the Sesotho language was written down in books.',
  'Basotho people wear a special woven straw hat with a pointy top, called a mokorotlo, shaped just like a little cone-shaped mountain near Thaba Bosiu. It’s even on Lesotho’s flag! They also wrap up in warm, cozy blankets with beautiful patterns, perfect for frosty mountain mornings.',
  'Today, Moshoeshoe’s land is a country called Lesotho. It’s so high up in the mountains that even its lowest point is higher than the lowest point of any other country in the whole world! People call it the Kingdom in the Sky. His special day, March 11, is a national holiday there.',
  'Moshoeshoe even shared food with people who came to fight him. Which makes my one-crumb problem look very, very, very small. So, {name}, let’s take Mr. Nibbles a snack. Maybe he’s only grumpy because he’s hungry. Moshoeshoe would have thought of that first. And maybe, just maybe, Mr. Nibbles has a snack cupboard too.',
];

export default {
  id: 'king-moshoeshoe-and-the-mountain-of-night',
  title: 'King Moshoeshoe and the Mountain of Night',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Cheddar the mouse will NOT share his snacks with grumpy Mr. Nibbles, until he tells the true story of King Moshoeshoe, who made a safe home on a flat-topped mountain, welcomed every family who had lost theirs, and even sent food to an army that came to fight him. {name} packs food for the travellers and tries on a mountain hat.',
  lesson:
    'True facts: Moshoeshoe I (about 1786-1870) founded the Basotho nation, made Thaba Bosiu his mountain stronghold, welcomed families displaced by hard times and lent them cattle, sent food to a retreating army, invited teachers who started schools, and is honored on March 11 in Lesotho, the “Kingdom in the Sky.” Kindness can turn enemies into neighbors.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Lesotho highlands palette: mountain blue, golden grass, sandstone pink, blanket red and indigo night sky with big stars, with little woven-blanket pattern borders. Cheddar is a small round grey-brown mouse with big pink ears and a yellow cheese-wedge backpack; he narrates from a corner of each page, guarding a tiny cupboard of snacks; grumpy Mr. Nibbles is an older, frowning mouse with bushy eyebrows peeking from next door. The history pages show southern Africa about 240 to 160 years ago: high green hills with cattle, a boy with a herding stick, a wise old chief talking under a tree, the flat-topped mountain Thaba Bosiu at night with a line of families climbing by starlight, round stone houses on top with springs, families of many kinds arriving and being welcomed, cattle being led down to a departing group of travellers, a small school, people in cone-shaped straw hats and patterned blankets, and today’s Lesotho flag with the hat on it. No battles.',
  scenes: [
    'Cheddar the mouse guarding a tiny cupboard of snacks with his arms spread wide; grumpy Mr. Nibbles peeking over the fence; the child trying not to laugh.',
    'High green hills in southern Africa long ago; a boy with a herding stick watching cattle under a wide sky.',
    'A wise old chief talking with young Moshoeshoe under a big tree; far away, families walking with bundles, looking tired and hungry.',
    'The flat-topped mountain Thaba Bosiu at night under huge stars, a line of families climbing a narrow path by starlight; the child holding a lantern.',
    'The top of the mountain: round stone houses, a spring of water, cattle grazing; Moshoeshoe welcoming new families with open arms and lending them cows.',
    'A group of tired travellers walking away down the hill; Basotho people leading cattle down after them with friendly waves; Moshoeshoe smiling.',
    'A small school on the mountain, children and grown-ups learning letters together on slates; Cheddar reading too.',
    'People in pointy cone-shaped straw hats and colourful patterned blankets on a frosty morning, a cone-shaped hill behind them; the child trying on a hat.',
    'The mountains of Lesotho high above the clouds, the blue, white and green flag with the straw hat on it; a March 11 celebration.',
    'Cheddar and the child carrying a basket of snacks to Mr. Nibbles’ door; Mr. Nibbles surprised, starting to smile, holding out a cheese of his own.',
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
      ask: 'New families have arrived at the mountain! How should {name} welcome them: with a warm blanket, or a bowl of hot porridge?',
      options: [
        {
          icon: '🧣',
          label: 'A warm blanket',
          line: '{name} wraps a warm, patterned blanket around a tired little girl. She smiles at last.',
        },
        {
          icon: '🥣',
          label: 'Hot porridge',
          line: '{name} hands a bowl of hot porridge to a tired little boy. He smiles at last.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which would {name} love to wear on a cold mountain morning: the pointy straw hat, or a cozy patterned blanket?',
      options: [
        {
          icon: '👒',
          label: 'The pointy hat',
          line: '{name} puts on the pointy straw hat. It looks just like a little mountain!',
        },
        {
          icon: '🧣',
          label: 'A cozy blanket',
          line: '{name} wraps up in a cozy patterned blanket, snug as a mouse in a cupboard.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'grumpy-heart', 'silly-food'],
} satisfies StarterStory;
