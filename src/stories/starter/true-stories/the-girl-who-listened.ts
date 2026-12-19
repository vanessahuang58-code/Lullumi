import type { PageTexts, StarterStory } from '../types';

// A true story guided by Stretch the very tall, shy giraffe: Murasaki Shikibu,
// who learned Chinese by listening in on her brother's lessons and grew up to
// write The Tale of Genji, often called one of the first novels in the world.
// Told tenderly, straight to the child as "you". The tale's plot is left out.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stretch is shy. Hello, {name}.',
  'Long ago. A quiet girl.',
  'Brother has lessons. She listens.',
  'She learns so fast!',
  'A story grows.',
  'More, please! More!',
  'Come to the palace!',
  'Write, write, write.',
  'A very, very long book!',
  'Your story next, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Stretch the giraffe is tall and shy. He bends down to whisper to {name}.',
  'Long ago in Japan, there lived a quiet girl who loved words.',
  'Her brother had lessons. She had none. So she sat nearby and listened.',
  'She learned faster than her brother! She kept it tucked inside, like a secret.',
  'When she grew up, a long, long story began to grow in her.',
  'Her friends read a little. They wanted more and more!',
  'The Empress asked her to come and write at the palace.',
  'She was shy there. But she wrote and wrote, year after year.',
  'Her book is one of the very first long story books in the world.',
  'Quiet ones have big stories, {name}. What will yours be?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Stretch the giraffe is very tall and very shy. He bends his long neck down to you, {name}. “May I tell you about someone quiet, like me?”',
  'About 1,000 years ago in Japan, there lived a quiet girl who loved words. Nobody today knows her real name. Isn’t that a mystery?',
  'Her father taught her brother to read Chinese, which was hard. In those days, girls did not get those lessons. So she sat close by and listened.',
  'She listened so well that she learned faster than her brother! Her father was amazed. She kept her cleverness tucked inside, like a secret treasure.',
  'When she grew up, a story began to grow in her. She dipped her brush in ink and began to write about a prince and the people of a palace.',
  'Her friends read a little and wanted more. They longed to know what happened next. They copied the pages by hand to share them.',
  'Soon the palace heard about her story. She was asked to come and live there, to write and keep the young Empress company.',
  'She was shy at the palace. But she wrote and wrote, for years. People there could hardly wait for each new part!',
  'Her book is called The Tale of Genji. Many people call it one of the first novels in the world. It is still read today.',
  'Stretch lifts his head, just a little. Quiet ones can have the biggest stories. And you, {name}? You have stories growing in you too.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Stretch the giraffe is very tall and very shy. He bends his long neck all the way down to you, {name}. “May I tell you about someone quiet, like me?” he whispers. “From up high, I hear a lot of things. So did she.”',
  'About 1,000 years ago in Japan, in the city we now call Kyoto, there lived a quiet girl who loved words. Nobody today knows her real name. Isn’t that a mystery? We know her by a nickname she was given later.',
  'Her father was a scholar. He taught her brother to read Chinese, which was hard and took years. In those days, girls did not get those lessons. So she sat close by, as still as could be, and listened.',
  'She listened so well that she learned faster than her brother! Her father sighed, “What a pity she was not born a boy!” But a clever mind is a clever mind. She kept hers tucked inside, like a secret treasure.',
  'When she grew up, a story began to grow in her. She dipped her brush in ink and began to write, in Japanese, about a prince and the people of a palace. People say she began on a night when the full moon shone on a lake.',
  'Her friends read a little and wanted more. They longed to know what happened next. There were no printing machines there, so they copied the pages by hand and passed them along from friend to friend.',
  'Soon the palace heard about her wonderful story. She was asked to come and live there, to write and keep the young Empress company. They gave her paper, ink and brushes. And a nickname: Murasaki.',
  'She was shy at the palace, and she liked to watch and listen more than talk. But she wrote and wrote, for years. People could hardly wait for each new part. Once a great lord even took pages from her room!',
  'Her book is called The Tale of Genji. It has fifty-four chapters! Many people call it one of the very first novels in the world. A thousand years later, it is still read in many languages.',
  'Stretch lifts his head, just a little, and smiles. Quiet ones can have the biggest stories, because they have listened so well. And you, {name}? You have stories growing in you too. I will listen.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Stretch the giraffe is very tall and very shy. He bends his long neck all the way down to you, {name}. “May I tell you about someone quiet, like me?” he whispers. “From up high, I hear a lot of things without anyone noticing. So did she. And look what she made of it.”',
  'About 1,000 years ago in Japan, in the city we now call Kyoto, there lived a quiet girl who loved words. Nobody today knows her real name. Isn’t that a mystery? We know her by a nickname she was given later: Murasaki Shikibu.',
  'Her father was a scholar. He taught her brother to read Chinese, the language of important books then. It was hard and took years. In those days, girls did not get those lessons. So she sat close by, as still as could be, and listened to every word.',
  'She listened so well that she learned faster than her brother! Her father sighed, “What a pity she was not born a boy!” But a clever mind is a clever mind. She kept hers tucked inside, like a secret treasure. Sometimes she even pretended she could not read the hard writing at all.',
  'When she grew up, a story began to grow in her. She dipped her brush in ink and began to write, in Japanese, about a prince and the people of a palace: how they felt, what they hoped for. People say she began on a night when the full moon shone on a lake, though nobody knows for sure.',
  'Her friends read a little and wanted more. They longed to know what happened next. There were no printing machines there, so they copied the pages by hand, and passed them along from friend to friend, until people she had never met were reading them.',
  'Soon the palace heard about her wonderful story. She was asked to come and live there, to write and keep the young Empress company. They gave her fine paper, ink and brushes. And a nickname: Murasaki, the name of someone in her story. It means purple.',
  'She was shy at the palace, and she liked to watch and listen more than talk. She kept a diary of what she saw. And she wrote and wrote, for years. People could hardly wait for each new part. Once a great lord even slipped into her room and took pages she had not finished fixing!',
  'Her book is called The Tale of Genji. It has fifty-four chapters, hundreds of characters and about eight hundred poems! Many people call it one of the very first novels in the world. A thousand years later, it is still read in many languages.',
  'Stretch lifts his head, just a little, and smiles. Quiet ones can have the biggest stories, because they have listened so well. Today her picture is even on Japanese money. And you, {name}? You have stories growing in you too. Take your time. I will listen.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Stretch the giraffe is very tall and very shy. He bends his long neck all the way down to you, {name}. “May I tell you about someone quiet, like me?” he whispers. “From up high, I hear a lot of things without anyone noticing: lessons, secrets, songs. So did she, a thousand years ago. And oh, {name}, just look what she made of it.”',
  'About 1,000 years ago in Japan, in the city we now call Kyoto, there lived a quiet girl who loved words. Nobody today knows her real name. Isn’t that a mystery? In those days, a lady’s own name was hardly ever written down. We know her by a nickname she was given later: Murasaki Shikibu. Hold on to that, and you will hear where it came from.',
  'Her father was a scholar. He taught her brother to read Chinese, the language of important books in Japan then. It was hard and took years, with thousands of different signs to remember. In those days, girls did not get those lessons. So she sat close by, as still as could be, and listened to every word her brother was taught.',
  'She listened so well that she learned faster than her brother! She could remember the lines he forgot. Her father sighed, “What a pity she was not born a boy!” But a clever mind is a clever mind. She kept hers tucked inside, like a secret treasure. Later she wrote that she sometimes pretended she could not read the hard writing at all.',
  'When she grew up, a story began to grow in her. She dipped her brush in ink and began to write, in Japanese, about a prince and the people of a palace: how they felt, what they hoped for, what made them glad or sorry. People say she began at a temple on a night when the full moon shone on a lake, though nobody knows for sure.',
  'Her friends read a little and wanted more. They longed to know what happened next. There were no printing machines there, so they copied the pages by hand, brushstroke by brushstroke, and passed them along from friend to friend, until people she had never met were reading them. Imagine that, {name}: your story travelling farther than you ever have.',
  'Soon the palace heard about her wonderful story. She was asked to come and live there, to write and keep the young Empress company. They gave her fine paper, ink and brushes, which were precious. And a nickname: Murasaki, the name of someone in her story. It means purple. Shikibu came from her father’s job. So even her name was made of stories.',
  'She was shy at the palace, and she liked to watch and listen more than talk. She kept a diary of what she saw, and we can still read it. And she wrote and wrote, for years. People could hardly wait for each new part. Once a great lord even slipped into her room and took pages she had not finished fixing!',
  'Her book is called The Tale of Genji. It has fifty-four chapters, hundreds of characters and about eight hundred poems, and it fills more than a thousand pages! Many people call it one of the very first novels in the world. A thousand years later, it is still read in many languages, and painters have made pictures of it for centuries.',
  'Stretch lifts his head, just a little, and smiles. Quiet ones can have the biggest stories, because they have listened so well. Today her picture is on Japanese money, and a crater on the planet Mercury carries her name. And you, {name}? You have stories growing in you too. Take your time. Listen, watch, wonder. I will be right here to hear them.',
];

export default {
  id: 'the-girl-who-listened',
  title: 'The Girl Who Listened: The True Story of Murasaki Shikibu',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Stretch the shy giraffe tells {name} about Murasaki Shikibu, the quiet girl in Japan who learned by listening to her brother’s lessons and grew up to write The Tale of Genji, often called one of the world’s first novels.',
  lesson:
    'True facts: Murasaki Shikibu lived in Japan about 1,000 years ago, learned Chinese by listening in on her brother’s lessons, and wrote The Tale of Genji in fifty-four chapters at the Empress’s court; quiet listeners can have the biggest stories.',
  artStyle:
    'Tender, dreamy history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode with soft violet and moonlit touches). Stretch is a very tall, gentle giraffe with shy, lowered eyelashes whose long neck curves down into each picture from the top edge, as if peeking kindly over a garden wall. The history pages show Japan about 1,000 years ago, in the style of old picture scrolls: wooden houses with sliding screens seen from above, gardens with wisteria, a temple above a moonlit lake, palace halls with blinds and lamps. The girl, and later the grown writer, wears many-layered robes in soft purples, has very long dark hair and a calm, thoughtful face, and is nearly always shown listening, watching or writing with a brush at a low desk. Purple wisteria blossoms drift through the pages.',
  scenes: [
    'Stretch the giraffe bending his long neck all the way down from the top of the page to the child, eyelashes lowered shyly, wisteria petals drifting.',
    'A wooden house with a garden in old Japan; a small girl in layered robes sitting on a veranda with a book, looking up at the sky.',
    'A father teaching a boy at a low desk with scrolls of Chinese writing; the girl sitting quietly just behind a half-open screen, listening hard.',
    'The girl reciting with a small smile while her brother scratches his head and her father looks astonished.',
    'The grown writer at a low desk by an open window, brush in hand, a full moon shining on a lake below a temple.',
    'Pages passing from hand to hand between ladies in colorful robes, one copying with a brush, others reading eagerly.',
    'The writer arriving at a grand palace hall, bowing to a young Empress; a servant carrying a stack of paper, ink and brushes.',
    'The writer at her desk by lamplight, shy and absorbed, while a grand lord in a tall black hat tiptoes away with a few pages.',
    'A long, long scroll of story unrolling across the page past fifty-four tiny chapter markers, readers of many times and places along it.',
    'Stretch with his head lifted a little, smiling, as the child holds up a first page of scribbled story; the moon and one purple blossom above.',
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
      ask: 'How does {name} like to learn something new: by listening, or by looking?',
      options: [
        {
          icon: '👂',
          label: 'By listening',
          line: '“By listening,” says {name}. Just like Murasaki! And everything she learned began to grow.',
        },
        {
          icon: '👀',
          label: 'By looking',
          line: '“By looking,” says {name}. Murasaki looked closely too! And everything she learned began to grow.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What would {name} write a long, long story about: a palace, or the moon?',
      options: [
        {
          icon: '🏯',
          label: 'A palace',
          line: '“A palace!” says {name}. Oh, I would love to read that.',
        },
        {
          icon: '🌕',
          label: 'The moon',
          line: '“The moon!” says {name}. Oh, I would love to read that.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
