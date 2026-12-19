import type { PageTexts, StarterStory } from '../types';

// A true story told by Hazel the owl, whose big ears hear everything and who
// gets overwhelmed when too many sounds come at once: how Prince Shōtoku of
// Japan, said to understand ten people talking at once, wrote rules that put
// getting along first, sent travelers to learn from China, and built one of
// the oldest wooden buildings in the world.
//
// Facts checked against: Britannica, "Shōtoku Taishi"
// (https://www.britannica.com/biography/Shotoku-Taishi) and "Seventeen-Article
// Constitution"; UNESCO, "Buddhist Monuments in the Horyu-ji Area"
// (https://whc.unesco.org/en/list/660/); Bank of Japan, past banknotes. The
// ten-listeners story is a legend and the book says so.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Hazel. So loud!',
  'A prince! Shōtoku!',
  'Ten people talk!',
  'He hears them all!',
  'Get along! Be calm!',
  'A big ship! Learn!',
  'The sun comes up!',
  'A wood temple! Old!',
  'His face on money!',
  'One at a time. Ahh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Hazel. Too many sounds make my feathers fluff up!',
  'Long ago in Japan, a prince named Shōtoku helped run the country.',
  'People say ten people talked to him all at once!',
  'And he understood every single one. Wow!',
  'He wrote rules for leaders. Rule one: get along and talk calmly.',
  'He sent travelers in ships to China to learn new things.',
  'He called Japan the land where the sun rises.',
  'He built a wooden temple. It is still standing!',
  'His face was on Japan’s money for a long time.',
  'I’ll listen to one sound at a time, {name}. Ahh, better.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. My big ears hear everything. When too many sounds come at once, my feathers fluff up and I want to hide!',
  'About 1,400 years ago in Japan, a prince named Shōtoku helped his aunt, Empress Suiko, run the whole country.',
  'People tell a story that once, ten people came to Prince Shōtoku with problems, and they all talked at the very same time!',
  'And the story says he understood every single one, and gave each person a good answer. Ten at once? I can’t even do two!',
  'Prince Shōtoku wrote 17 rules for leaders. The very first one said: getting along is precious. Talk things over calmly.',
  'He sent travelers on ships across the sea to China, to learn about books, music, building and new ideas.',
  'In a letter to China’s emperor, he called Japan the land “where the sun rises.” People still call it that!',
  'He built a temple out of wood called Hōryū-ji. Some of its buildings are among the oldest wooden buildings in the world!',
  'For many years, Prince Shōtoku’s face was printed on Japan’s paper money.',
  'Maybe I can’t hear ten at once, {name}. But I can listen to one sound at a time, calmly. Ahh. That’s better.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. My big ears hear everything: every rustle, every squeak, every crunchy leaf. When too many sounds come at once, my feathers fluff up like a pillow, and I want to hide in my hollow. That’s why this true story fascinates me.',
  'About 1,400 years ago in Japan, a prince named Shōtoku helped his aunt, Empress Suiko, run the whole country. She was the first empress of Japan, and he was her clever helper.',
  'People tell a famous story about him. Once, ten people came to Prince Shōtoku with ten different problems, and they all started talking at the very same time. What a racket!',
  'And the story says that he understood every single one of them, and gave each person a wise answer. Nobody knows if that really happened. But it shows how good a listener people thought he was.',
  'Prince Shōtoku wrote 17 rules for leaders, to help them be fair. The very first rule said that getting along with each other is precious, and that people should talk things over calmly.',
  'He sent travelers on wooden ships across the sea to China, to learn about books, music, medicine, building and new ideas, and bring them home to Japan.',
  'In a letter to the emperor of China, he called Japan the land “where the sun rises,” because the sun comes up in the east. People still call Japan the Land of the Rising Sun!',
  'He built a temple out of wood called Hōryū-ji. Some of its buildings are among the oldest wooden buildings in the whole world, more than 1,300 years old!',
  'For many years, Prince Shōtoku’s face was printed on Japan’s paper money, and people still remember him as wise, gentle and kind.',
  'Maybe I can’t hear ten people at once, {name}. But I can try his first rule: be calm, and listen to one sound at a time. Ahh. My feathers are going flat. Much better.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. My big ears hear everything: every rustle, every squeak, every crunchy leaf, even a beetle’s sneeze. When too many sounds come at once, my feathers fluff up like a pillow and I want to hide in my hollow with my wings over my ears. That’s why this true story fascinates me.',
  'About 1,400 years ago in Japan, a prince named Shōtoku helped his aunt, Empress Suiko, run the whole country. She was the first empress of Japan, and he was her clever, hard-working helper, a bit like a prime minister.',
  'People tell a famous story about him. Once, ten people came to Prince Shōtoku with ten different problems, and they all started talking at the very same time. Ten voices! Imagine the noise. My feathers are fluffing just thinking about it.',
  'And the story says he understood every single one of them, and gave each person a wise answer. Nobody knows if that really happened, and it is probably a legend. But it shows how good a listener people believed he was.',
  'In the year 604, Prince Shōtoku wrote 17 rules to help leaders be fair and wise. The very first rule said that harmony, which means getting along together, is precious. Instead of quarrelling, people should talk things over calmly.',
  'He sent travelers on wooden ships across the stormy sea to China, to learn about books, writing, music, medicine, calendars and ways of building, and to bring those ideas home to Japan.',
  'In a letter to the emperor of China, he called Japan the land “where the sun rises,” because Japan is in the east, where the sun comes up. People still call Japan the Land of the Rising Sun!',
  'He built a temple out of wood called Hōryū-ji, near the city of Nara. Some of its buildings are among the oldest wooden buildings in the whole world, standing for more than 1,300 years!',
  'For many years, Prince Shōtoku’s face was printed on Japan’s paper money, more times than anyone else’s. People still remember him as wise, gentle and a great listener.',
  'Maybe I can’t hear ten people at once, {name}. But I can try his first rule: stay calm, get along, and listen to one sound at a time. Ahh. Look, my feathers are going flat. Much, much better.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Hazel the owl. My big ears hear everything: every rustle, every squeak, every crunchy leaf, even a beetle sneezing two trees away. When too many sounds come at once, my feathers fluff up like an overstuffed pillow and I want to hide in my hollow with both wings over my ears. That’s why this true story fascinates me so much.',
  'About 1,400 years ago in Japan, a prince named Shōtoku helped his aunt, Empress Suiko, run the whole country. She was the first woman to rule Japan as empress, and he was her clever, hard-working helper, a bit like a prime minister today.',
  'People tell a famous story about him. Once, ten people came to Prince Shōtoku with ten different problems, and they all started talking at exactly the same time. Ten voices, ten worries, one prince! Imagine the noise. My feathers are fluffing just thinking about it.',
  'And the story says that he understood every single one of them, and gave each person a wise answer. Nobody knows if that really happened, and it is almost certainly a legend. One of his old names even contains the word for “ears”! But it shows what a great listener people believed he was.',
  'In the year 604, Prince Shōtoku wrote 17 rules to help leaders be fair and wise. The very first rule said that harmony, which means getting along together, is precious. Instead of quarrelling, people should talk things over calmly until they understand each other.',
  'He sent travelers on wooden ships across the stormy sea to China, which was then a huge and powerful empire, to learn about books, writing, music, medicine, calendars and ways of building, and to bring those ideas home to Japan.',
  'In a letter to the emperor of China, he began with words that meant the ruler of the land “where the sun rises” was writing to the ruler of the land “where the sun sets,” because Japan lies to the east, where the sun comes up. People still call Japan the Land of the Rising Sun!',
  'He built a temple out of wood called Hōryū-ji, near the city of Nara, with a tall pagoda like a stack of roofs. Some of its buildings are among the oldest wooden buildings anywhere in the world, standing for more than 1,300 years through rain, wind and earthquakes!',
  'For many years, Prince Shōtoku’s face was printed on Japan’s paper money, more often than anyone else’s. People still remember him as wise, gentle, curious, and the best listener in all of Japan.',
  'Maybe I can’t hear ten people at once, {name}. But I can try his very first rule: stay calm, get along, and listen to one sound at a time. A bird. A breeze. You. Ahh. Look, my feathers are going all the way flat. Much, much better.',
];

export default {
  id: 'prince-shotoku-who-listened-to-ten',
  title: 'Prince Shōtoku Who Listened to Ten',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Hazel the owl gets overwhelmed when too many sounds come at once, so she can’t believe the legend of Prince Shōtoku of Japan, who could understand ten people talking at the same time. {name} learns his very first rule, and helps Hazel listen to one sound at a time.',
  lesson:
    'True facts: Prince Shōtoku (574-622) helped Empress Suiko rule Japan, wrote the 17-article rules in 604 whose first article praises harmony, sent envoys to China, called Japan the land where the sun rises, and built Hōryū-ji, among the oldest wooden buildings in the world; the ten-listeners story is a legend. Getting along starts with calm listening.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a calm Japanese palette: vermilion red, pine green, misty blue, cherry-blossom pink and pale gold, with soft cloud-scroll borders. Hazel is a round brown owl with huge ears, big amber eyes and spectacles; her feathers fluff up into a ball when it gets noisy and lie smooth when she is calm. She narrates from a branch at the edge of each page. The history pages show Japan about 1,400 years ago: Empress Suiko on a low throne, Prince Shōtoku in old court robes and a tall black cap, ten people talking at once with speech bubbles, a scroll with seventeen rules, wooden ships with sails crossing a misty sea, a sunrise over the islands, the wooden Hōryū-ji temple and its five-storey pagoda among pine trees, and an old paper banknote with his face.',
  scenes: [
    'Hazel the owl on a branch with her feathers puffed into a ball, wings over her ears, noisy sounds drawn as squiggles all around; the child offering earmuffs.',
    'Old Japan about 1,400 years ago: Empress Suiko on a low throne, Prince Shōtoku beside her in court robes and a tall black cap.',
    'Ten people of all kinds crowding around Prince Shōtoku, all talking at once, ten tangled speech bubbles.',
    'Prince Shōtoku calmly pointing to each person in turn, the tangled speech bubbles neatly untangled into ten tidy lines; Hazel’s beak wide open.',
    'Prince Shōtoku writing seventeen rules on a long scroll with a brush, the first one glowing; people sitting in a circle, talking calmly.',
    'Wooden ships with patterned sails setting off across a misty sea toward China; the child waving from the deck.',
    'A huge golden sun rising over the islands of Japan; Prince Shōtoku writing a letter with a brush; the child pointing at the sunrise.',
    'The wooden Hōryū-ji temple with its five-storey pagoda among pine trees; builders fitting wooden beams together.',
    'An old Japanese paper banknote with Prince Shōtoku’s face, held up by the child; Hazel peering at it through her spectacles.',
    'Hazel and the child sitting quietly under a cherry tree at sunset, listening to one little bird; Hazel’s feathers smooth and calm.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Ten people are talking at once! Who should {name} listen to first: the farmer with a lost goat, or the girl with a broken kite?',
      options: [
        {
          icon: '🐐',
          label: 'The farmer',
          line: '{name} listens to the farmer first, very carefully. The goat is in the rice field!',
        },
        {
          icon: '🪁',
          label: 'The girl',
          line: '{name} listens to the girl first, very carefully. Her kite just needs new string!',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'The travelers are bringing new ideas home from China. What would {name} want them to bring: a new book, or a new kind of music?',
      options: [
        {
          icon: '📜',
          label: 'A new book',
          line: '“A new book!” says {name}. The travelers bring home whole chests of them.',
        },
        {
          icon: '🎵',
          label: 'New music',
          line: '“New music!” says {name}. The travelers bring home flutes, drums and new songs.',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['talks-to-reader', 'feelings-strategy', 'ask-why'],
} satisfies StarterStory;
