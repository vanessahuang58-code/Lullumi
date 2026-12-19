import type { PageTexts, StarterStory } from '../types';

// A true story told by Lumi the fox, who likes to do everything alone and
// never asks for help: how Benito Juárez, a Zapotec shepherd boy who could
// not read or speak Spanish, walked to the city, asked for help, learned,
// and became the first Indigenous president of Mexico. Lumi never takes a
// pronoun.
//
// Facts checked against: Britannica, "Benito Juárez"
// (https://www.britannica.com/biography/Benito-Juarez); Gobierno de México,
// "Natalicio de Benito Juárez" (https://www.gob.mx); his own "Apuntes para mis
// hijos" (notes for his children) on his childhood. Left out: his parents'
// deaths, wars and exile.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Lumi. I do it myself!',
  'Mountains! Sheep! Baa!',
  'Letters? I want to read!',
  'Walk, walk, walk!',
  'Help me, please?',
  'Read! Write! Learn!',
  'Hola! Amigo!',
  'President!',
  'Fair for everyone!',
  'Help me, {name}?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Lumi. I like to do everything all by myself.',
  'Long ago in Mexico, a boy named Benito looked after sheep in the mountains.',
  'He spoke Zapotec. He wanted to learn to read and write.',
  'When he was twelve, he walked all the way to the big city!',
  'He asked for help. His sister and a kind bookbinder helped him.',
  'He went to school and learned and learned.',
  'He learned to speak Spanish too. Then he became a lawyer!',
  'Benito became president of Mexico!',
  'He wanted rules to be fair for everyone.',
  'Asking for help is brave. Will you help me, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Lumi the fox. I like to do everything all by myself. Asking for help? No thank you! Hmm. Let’s see what this story says.',
  'About 220 years ago, in a mountain village in Mexico, a boy named Benito Juárez lived with his grandparents and uncle. He looked after the sheep by a lake.',
  'Benito spoke Zapotec, his family’s language. There was no school in his village, but he wanted so much to learn to read and write.',
  'When he was twelve, Benito walked all by himself over the mountains to the big city of Oaxaca.',
  'In the city, Benito asked for help. His sister helped him, and a kind man who made books let him live in his house and go to school.',
  'Benito studied very hard. He learned to read, to write and to speak Spanish too!',
  'He grew up to be a lawyer, then the governor of Oaxaca. Then he became president of all of Mexico!',
  'He was the first Indigenous person to be Mexico’s president. He said, “Respect for the rights of others is peace.”',
  'Today, his birthday, March 21, is a holiday in Mexico, and lots of streets and schools are named after him.',
  'Benito asked for help, and look what happened! Okay, {name}, here goes. Can you help me carry this basket? Thanks!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Lumi the fox, and I like to do everything all by myself. Carry a heavy basket? Myself. Climb a tall tree? Myself. Ask for help? No, thank you! Hmm. But this true story might change my mind.',
  'About 220 years ago, in a little mountain village called Guelatao in Mexico, a boy named Benito Juárez lived with his grandparents and his uncle. Every day he looked after the sheep beside a quiet lake.',
  'Benito’s family were Zapotec people, and he spoke the Zapotec language. There was no school in his village. But Benito wanted to learn to read and write more than anything in the world.',
  'So when he was twelve years old, Benito walked all by himself, over the mountains, all the way to the big city of Oaxaca. That’s a long, long walk for a kid!',
  'In the city, Benito did something brave: he asked for help. His big sister, who worked there as a cook, helped him. And a kind bookbinder named Antonio let Benito live in his house and sent him to school.',
  'Benito studied very, very hard. He learned to read, to write, and to speak Spanish too. Imagine learning a whole new language and how to read at the same time!',
  'He grew up to be a lawyer, then the governor of Oaxaca. And then, he became president of all of Mexico!',
  'He was the first Indigenous person to be president of Mexico. He worked to make the rules fair for everyone, and he said, “Respect for the rights of others is peace.”',
  'Today, his birthday, March 21, is a holiday in Mexico, and lots of streets, schools and towns are named after him.',
  'Benito asked for help, and look what happened! Okay, {name}. Here goes. I’m asking. Can you help me carry this heavy basket? Oh. That was easy. Thanks, friend!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Lumi the fox, and I like to do everything all by myself. Carry a heavy basket? Myself. Climb a tall tree? Myself. Fix my glowing tail when it flickers? Myself. Ask for help? No, thank you! Hmm. But this true story might change my mind.',
  'About 220 years ago, in a little mountain village called Guelatao in Mexico, a boy named Benito Juárez lived with his grandparents and his uncle. Every day he looked after the sheep beside a quiet blue lake, and played his reed flute.',
  'Benito’s family were Zapotec people, and he spoke the Zapotec language. There was no school in his village, and he didn’t speak Spanish, which most books were written in. But Benito wanted to learn to read and write more than anything in the world. His uncle taught him a few letters.',
  'So when he was twelve years old, Benito made a big decision. He walked all by himself, over the mountains, many, many miles, all the way to the big city of Oaxaca. That’s a very long walk for a kid!',
  'In the city, Benito did something brave: he asked for help. His big sister Josefa, who worked there as a cook, helped him. And a kind bookbinder named Antonio Salanueva let Benito live in his house, work in his shop and go to school.',
  'Benito studied very, very hard, often late into the night. He learned to read, to write, and to speak Spanish too. Imagine learning a whole new language and how to read it at the same time!',
  'He grew up to be a lawyer, then the governor of Oaxaca. And then, after many years of hard work, he became president of all of Mexico!',
  'He was the first Indigenous person to be president of Mexico. He worked to make the laws the same and fair for everyone, rich or poor, and he said, “Respect for the rights of others is peace.”',
  'Today, his birthday, March 21, is a national holiday in Mexico, and lots of streets, schools, parks and even a whole city are named after him.',
  'Benito asked for help, and look what happened! Okay, {name}. Here goes. Deep breath. I’m asking. Can you help me carry this heavy basket? Oh. Oh! That was easy. And it’s nicer with two. Thanks, friend!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Lumi the fox, and I like to do absolutely everything all by myself. Carry a heavy basket? Myself. Climb the tallest tree? Myself. Fix my glowing tail when it flickers? Myself, thank you very much. Ask for help? Never! Hmm. But I have a feeling this true story might change my mind.',
  'About 220 years ago, in a little mountain village called Guelatao in Mexico, a boy named Benito Juárez lived with his grandparents and his uncle. Every day he looked after the family’s sheep beside a quiet blue lake, playing tunes on a little reed flute while they grazed.',
  'Benito’s family were Zapotec people, and he spoke the Zapotec language. There was no school in his village, and he didn’t speak Spanish, the language most books and schools used. But Benito wanted to learn to read and write more than anything in the world. His uncle taught him a few letters, but it wasn’t enough.',
  'So when he was twelve years old, Benito made a big, brave decision. He walked all by himself, over the mountains, many, many miles, all the way to the big city of Oaxaca. That’s like walking from morning until night, and then some, for a kid!',
  'In the city, Benito did something even braver: he asked for help. His big sister Josefa, who worked there as a cook, took care of him. And a kind bookbinder named Antonio Salanueva let Benito live in his house, work in his shop among the books, and go to school.',
  'Benito studied very, very hard, often by candlelight late into the night. He learned to read, to write, and to speak Spanish too. Imagine learning a whole new language and how to read it, at the very same time, while everyone else had a head start! He didn’t give up.',
  'He grew up to be a lawyer, then a judge, then the governor of Oaxaca. And then, after many years of hard work and some very difficult times, he became president of all of Mexico!',
  'He was the first Indigenous person to be president of Mexico. He worked to make the laws the same and fair for everyone, rich or poor, and he believed every child should be able to go to school. He said, “Respect for the rights of others is peace.”',
  'Today, his birthday, March 21, is a national holiday in Mexico, and lots of streets, schools, parks and even a whole city are named after him. Not bad for a shepherd boy who couldn’t read at twelve!',
  'Benito asked for help, and look what happened! Okay, {name}. Here goes. Deep breath. I’m asking. Can you please help me carry this heavy basket? Oh. Oh! That was easy. And it’s much nicer with two. I might even try it again tomorrow. Thanks, friend!',
];

export default {
  id: 'benito-juarez-the-shepherd-boy-who-learned-to-read',
  title: 'Benito Juárez, the Shepherd Boy Who Learned to Read',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Lumi the fox never, ever asks for help, until this true story: Benito Juárez, a Zapotec shepherd boy who couldn’t read or speak Spanish, walked over the mountains at twelve, asked for help, learned, and became president of Mexico. {name} packs for the walk and learns some Spanish.',
  lesson:
    'True facts: Benito Juárez (1806-1872), a Zapotec shepherd from Guelatao, walked to Oaxaca at 12, was helped by his sister and the bookbinder Antonio Salanueva, learned Spanish and to read, became a lawyer, governor and Mexico’s first Indigenous president; his birthday, March 21, is a national holiday. Asking for help is brave.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an Oaxacan palette: marigold orange, magenta, agave green, adobe pink and mountain blue, with little woven-textile borders. Lumi is a small orange fox with a fluffy tail whose tip glows like a lantern; Lumi narrates from a corner of each page, usually carrying something too heavy. The history pages show Mexico about 220 to 150 years ago: green mountains and a blue lake with a small village, a boy in white cotton clothes and a straw hat with sheep and a reed flute, a winding mountain path, the colourful city of Oaxaca with stone churches, a cosy bookbinder’s shop full of books and glue pots, a school room, Benito grown up in a dark suit as president, and a festive March 21 celebration with flags and flowers.',
  scenes: [
    'Lumi the fox struggling to carry a huge basket all alone, tail glowing; the child holding out both hands to help, Lumi shaking a head no.',
    'Green mountains and a quiet blue lake; a small boy in white cotton clothes and a straw hat watching sheep and playing a reed flute.',
    'Young Benito looking at a page of letters his uncle has written in the dirt with a stick, eyes full of wanting to learn.',
    'Benito walking alone along a winding mountain path with a small bundle, the city of Oaxaca far in the distance; the child walking beside him.',
    'A cosy bookbinder’s shop full of books and glue pots; a kind man in an apron welcoming Benito; his sister in a cook’s apron smiling at the door.',
    'Benito at a school desk by candlelight, writing letters and Spanish words, a pile of books beside him.',
    'Benito grown up as a lawyer in a dark suit, then standing proudly as president with Mexico’s flag behind him.',
    'President Juárez at a desk writing fair laws, people of all kinds waiting with hopeful faces; a banner with his words about respect.',
    'A festive March 21 celebration in a Mexican town square, flags, flowers and a street sign that says AVENIDA JUÁREZ.',
    'Lumi and the child carrying the big basket together, both smiling, Lumi’s tail glowing extra bright.',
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
      ask: 'It’s a long walk over the mountains. What should {name} pack: warm tortillas, or a cozy blanket?',
      options: [
        {
          icon: '🫓',
          label: 'Warm tortillas',
          line: '{name} packs a bundle of warm tortillas for the road, and finally the city comes into view.',
        },
        {
          icon: '🧣',
          label: 'A cozy blanket',
          line: '{name} packs a cozy woven blanket for the cold mountain night, and finally the city comes into view.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Benito learned Spanish. Which Spanish word should {name} learn first: hola, which means hello, or amigo, which means friend?',
      options: [
        {
          icon: '👋',
          label: 'Hola',
          line: '“¡Hola!” says {name}, waving. Hello!',
        },
        {
          icon: '🤝',
          label: 'Amigo',
          line: '“¡Amigo!” says {name}, pointing at Lumi. Friend!',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'feelings-strategy', 'you-can-be'],
} satisfies StarterStory;
