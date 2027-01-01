import type { PageTexts, StarterStory } from '../types';

// A true story told by Nova the purple cat, who likes her space ("ask
// first"): Sei Shōnagon, the quick-witted writer at the Japanese court about
// 1,000 years ago, and The Pillow Book, her book full of lists. Nova tells it
// in her own voice, with opinions, and ends by inviting the child to make a
// list too.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Nova. Ask first, {name}.',
  'Long ago. A palace. A lady.',
  'She was quick. She was funny.',
  'A palace cat! Very grand.',
  'Paper! A big pile!',
  'Lists! Cute things! Annoying things!',
  'Spring. Summer. A snow mountain!',
  'Oops! Everyone read it.',
  'The Pillow Book! Hearts beat faster!',
  'Make a list, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I am Nova the cat. I like lists, {name}. And I like space. Ask first.',
  'Long ago in Japan, a clever lady lived in a palace.',
  'She was quick and funny. She helped the young Empress every day.',
  'The palace even had a cat with a grand title. I approve.',
  'One day the Empress gave her a big pile of paper.',
  'She filled it with lists. Cute things! Annoying things! Things I like!',
  'She wrote about spring mornings, summer nights and a mountain made of snow.',
  'The book was a secret. Then a visitor found it. Oops!',
  'It is called The Pillow Book. One list is things that make the heart beat faster. People still read it today.',
  'Now {name} can make a list. I made one too. It says: ask first.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Nova. I am a cat, I am purple, and I like my space. Ask first, {name}. I also like lists. So did a lady I admire.',
  'About 1,000 years ago in Japan, a clever lady lived in the Emperor’s palace. We do not know her real name! Her palace nickname was Sei Shōnagon.',
  'Her father was a poet, so she grew up with poems. She was quick and funny. Her job was to keep the young Empress company.',
  'Palace people wore long silk robes in many colors. And the Emperor’s cat had a grand title, like a fine lady. Quite right, too.',
  'One day the Empress was given a big pile of paper. Paper was precious then! She gave it all to Sei Shōnagon to write on.',
  'She filled it with lists. Cute things: a baby sparrow hopping. Annoying things: a mosquito that whines at bedtime. I agree about the mosquito.',
  'She wrote about more than lists. The best part of spring is the early morning, she said. One winter, the palace built a mountain of snow!',
  'She said the book was only for herself. But one day a visitor spotted it and carried it off. Soon everybody was reading it. Oops.',
  'It is called The Pillow Book. One list in it is things that make the heart beat faster. For 1,000 years people copied it out and passed it on. It is still read all over the world.',
  'Now it is your turn, {name}. Make a list of anything you like. Here is mine. Things that make a cat purr: a friend who asks first.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Nova. I am a cat, I am purple, and I like my space. Ask first, {name}. Thank you. I also like lists. Lists are tidy. A lady I admire wrote a whole book of them, so sit over there and I will tell you.',
  'About 1,000 years ago in Japan, a clever lady lived in the Emperor’s palace. We do not know her real name! Everyone called her by her palace nickname, Sei Shōnagon. I think a mystery name is rather grand.',
  'Her father was a well-known poet, so she grew up with poems all around. She was quick and funny, and she always had a clever answer ready. Her job was to keep the young Empress company.',
  'Palace people wore long silk robes, layer over layer, in many colors. They sent each other poems as notes. And the Emperor’s cat had a grand title, like a fine lady of the court. Quite right, too.',
  'One day the Empress was given a big pile of paper. Paper was precious then! “What shall we write on it?” she asked. Sei Shōnagon said she would make it into a pillow. So the Empress gave it all to her.',
  'She filled it with lists. Things that make the heart beat faster: watching sparrows feed their babies. Cute things: a baby’s face drawn on a melon. Annoying things: a mosquito that whines just as you fall asleep. I agree about the mosquito.',
  'She wrote about more than lists. The best part of spring is the early morning, she said, and the best part of summer is the night, with fireflies. One winter, the palace built a mountain of snow, and everyone guessed how long it would last.',
  'She said the book was only for herself. She kept it tucked away. But one day a visitor spotted it and carried it off. Soon everybody at the palace was reading it. Oops. I would have sat on it.',
  'It is called The Pillow Book. For 1,000 years people copied it out by hand and passed it on. Now it is read all over the world, and people still love to write lists just like hers.',
  'Now it is your turn, {name}. Make a list of anything you like: cute things, annoying things, things that make your heart beat faster. Here is mine. Things that make a cat purr: a friend who asks first.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Nova. I am a cat, I am purple, and I like my space. Ask first, {name}. Thank you. I also like lists. Lists are tidy, and nobody gets fur on them. A lady I admire wrote a whole book of them 1,000 years ago, so sit over there and I will tell you about her.',
  'About 1,000 years ago in Japan, a clever lady lived in the Emperor’s palace, in the city we now call Kyoto. We do not know her real name! Everyone called her by her palace nickname, Sei Shōnagon. I think a mystery name is rather grand. I may get one.',
  'Her father was a well-known poet, so she grew up with poems all around. She was quick and funny, and she always had a clever answer ready. When she was grown up, she went to live at the palace. Her job was to keep the young Empress company.',
  'Palace people wore long silk robes, layer over layer, in carefully chosen colors. They sent each other poems as notes, sometimes tied to a flowering branch. And the Emperor’s cat had a grand title, like a fine lady of the court. Quite right, too.',
  'One day the Empress was given a big pile of paper. Paper was precious then! “What shall we write on it?” she asked. Sei Shōnagon said she would make it into a pillow. Nobody is quite sure what she meant. Perhaps a notebook to keep by her pillow. The Empress gave it all to her.',
  'She filled it with lists. Things that make the heart beat faster: watching sparrows feed their babies. Cute things: a baby’s face drawn on a melon, and a baby sparrow that hops over when you squeak like a mouse. Annoying things: a mosquito that whines just as you fall asleep. I agree about the mosquito.',
  'She wrote about more than lists. The best part of spring is the early morning, she said. Summer is best at night, with fireflies. Autumn is best in the evening, and winter very early in the day. One winter, the palace built a mountain of snow, and everyone guessed how long it would last.',
  'She said the book was only for herself, a place to put whatever she saw and thought. She kept it tucked away. But one day a visitor spotted it and carried it off. Soon everybody at the palace was reading it. Oops. I would have sat on it.',
  'It is called The Pillow Book. There were no printing machines there then, so for hundreds of years people copied it out by hand and passed it on. Now it is read all over the world in many languages, and people still love to write lists just like hers.',
  'Now it is your turn, {name}. Make a list of anything you like: cute things, annoying things, things that make your heart beat faster. Notice small things, as she did. Here is mine. Things that make a cat purr: a warm patch of sun, and a friend who asks first.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am Nova. I am a cat, I am purple, and I like my space. Ask first, {name}. Thank you. I also like lists. Lists are tidy, they keep things in order, and nobody gets fur on them. A lady I admire wrote a whole book of them 1,000 years ago. It is a true story, so sit over there, not too close, and I will tell you about her.',
  'About 1,000 years ago in Japan, a clever lady lived in the Emperor’s palace, in the city we now call Kyoto. We do not know her real name! Everyone called her by her palace nickname, Sei Shōnagon. The first part comes from her family’s name, and the second part was a title at court. I think a mystery name is rather grand. I may get one.',
  'Her father was a well-known poet, so she grew up with poems all around. She was quick and funny, and she always had a clever answer ready, which people at the palace loved. When she was grown up, she went to live there. Her job was to keep the young Empress company, and the two of them liked each other very much.',
  'Palace people wore long silk robes, layer over layer, in carefully chosen colors, and wearing the wrong colors was noticed by everyone. They sent each other poems as notes, sometimes tied to a flowering branch. And the Emperor’s cat had a grand title, like a fine lady of the court, and a helper all of her own. Quite right, too.',
  'One day the Empress was given a big pile of paper. Paper was precious then! “What shall we write on it?” she asked. Sei Shōnagon said she would make it into a pillow. Nobody today is quite sure what she meant. Perhaps a notebook to keep by her pillow. The Empress gave it all to her. Imagine: a whole heap of blank pages, all yours.',
  'She filled it with lists. Things that make the heart beat faster: watching sparrows feed their babies. Cute things: a baby’s face drawn on a melon, and a baby sparrow that hops over when you squeak like a mouse. Annoying things: a mosquito that whines just as you fall asleep, and a guest who chatters on when you are in a hurry. I agree about the mosquito.',
  'She wrote about more than lists. The best part of spring is the early morning, she said, when the sky slowly grows light. Summer is best at night, with fireflies. Autumn is best in the evening, and winter very early in the day. One winter, the palace built a mountain of snow in the garden, and everyone guessed how long it would last.',
  'She said the book was only for herself, a place to put whatever she saw and thought and felt. She kept it tucked away. But one day a visitor spotted it lying on a mat and carried it off. He kept it a long while, and soon everybody at the palace was reading it. Oops. I would have sat on it. Nobody moves a sitting cat.',
  'It is called The Pillow Book. There were no printing machines there then, so for hundreds of years people copied it out by hand, brushstroke by brushstroke, and passed it on. Now it is read all over the world in many languages. It shows us just how people lived, laughed and grumbled 1,000 years ago, and people still love to write lists just like hers.',
  'Now it is your turn, {name}. Make a list of anything you like: cute things, annoying things, things that make your heart beat faster. Notice small things, as she did, and say exactly what you think. Here is mine. Things that make a cat purr: a warm patch of sun, a quiet lap that was offered politely, and a friend who asks first.',
];

export default {
  id: 'a-book-full-of-lists',
  title: 'A Book Full of Lists: The True Story of Sei Shōnagon',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Nova the cat tells {name}, with plenty of opinions, about Sei Shōnagon, the witty lady of the Japanese court who filled a gift of precious paper with lists of cute, annoying and heart-thumping things, then invites {name} to make a list too.',
  lesson:
    'True facts: Sei Shōnagon served the Empress at the Japanese court about 1,000 years ago and wrote The Pillow Book, full of lists and sharp-eyed notes on palace life, still read worldwide; noticing small things and writing them down is a joy anyone can try.',
  artStyle:
    'Elegant, witty history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Nova is a sleek purple cat with a cool, dignified expression who always sits a polite distance from everyone, tail curled neatly; a small “ask first” paw gesture is her signature. The history pages show the Japanese imperial court about 1,000 years ago, in the style of old picture scrolls: open wooden halls with sliding screens and blinds, gardens with plum and cherry trees, ladies in many-layered silk robes in plum, leaf green, cream and rose, hair worn very long, writing with brushes at low tables. Sei Shōnagon has bright, amused eyes and a quick smile. Her lists appear on the page as small, charming brush sketches: a sparrow, a melon with a face, a mosquito.',
  scenes: [
    'Nova the purple cat sitting neatly on a cushion a polite distance from the child, one paw raised in an “ask first” gesture.',
    'A wide wooden palace with curved roofs among cherry trees long ago; a lady in layered silk robes seen at a veranda, her face bright and curious.',
    'The lady kneeling beside a young Empress, both laughing behind their sleeves, a poem on a slip of paper between them.',
    'A grand palace cat on a silk cushion wearing a tiny court ribbon, an attendant bowing to it; Nova watching with clear approval.',
    'The Empress presenting a tall, neat stack of creamy paper; the lady’s eyes wide with delight.',
    'The lady writing with a brush; around her float little sketches: sparrows feeding chicks, a melon with a baby’s face, a whining mosquito.',
    'Four small season pictures: a spring dawn, fireflies on a summer night, an autumn evening sky, a winter morning with a big snow mountain in a garden.',
    'A visitor in court dress tiptoeing away with a bundle of pages while the lady reaches after him; Nova sitting firmly on her own book.',
    'A line of hands through time copying the book with brushes, ending with a modern child reading it in bed.',
    'The child writing a list with a crayon at a low table, Nova beside it purring in a patch of sun, a little closer than before.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Which list would {name} start first: cute things, or annoying things?',
      options: [
        {
          icon: '🐥',
          label: 'Cute things',
          line: '“Cute things!” says {name}. A good choice. But there is more in her book than lists.',
        },
        {
          icon: '🦟',
          label: 'Annoying things',
          line: '“Annoying things!” says {name}. I have a few to add. But there is more in her book than lists.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What goes first on {name}’s list of things that make the heart beat faster: a surprise, or a big hug?',
      options: [
        {
          icon: '🎁',
          label: 'A surprise',
          line: '“A surprise!” says {name}. Write it down. I will wait.',
        },
        {
          icon: '🤗',
          label: 'A big hug',
          line: '“A big hug!” says {name}. Lovely. From someone who asked first, I hope. Write it down.',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'grumpy-heart', 'draw-your-way'],
} satisfies StarterStory;
