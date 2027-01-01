import type { PageTexts, StarterStory } from '../types';

// A true story told as why after why: Hazel the owl and the child find out why
// Korean letters look the way they do, and meet King Sejong the Great, who
// made an alphabet so that everyone could read.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Look, {name}! Circles and lines!',
  'A prince loved books.',
  'Now he is king!',
  'So many hard letters.',
  'The king thinks and thinks.',
  'Mmm! Nnn! Feel your mouth.',
  'Sky. Ground. A person.',
  'New letters! Easy letters!',
  'Everyone can read!',
  'Thank you, kind king.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hazel the owl spots tiny letters. Look, {name}! Circles and lines!',
  'Long ago in Korea, a prince loved books very much.',
  'The prince grew up and became King Sejong.',
  'But why could so few people read? The letters were too hard.',
  'The king wanted easy letters. He worked for years.',
  'Say mmm. Say nnn. The letters look like your mouth!',
  'A dot for the sky. A line for the ground.',
  'The king shared his new letters with everyone.',
  'Now farmers and children could read and write.',
  'Hazel and {name} draw a circle. Thank you, kind king!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hazel the owl notices tiny things. Today she spots a sign with circles, lines and little boxes. “Why do these letters look like that, {name}?”',
  'Long ago in Korea, there was a prince who loved books. He read his favorites over and over. Why? He loved to learn.',
  'When he grew up, the prince became King Sejong. He filled a hall with clever helpers who studied all day long.',
  'But most people in Korea could not read. Why? They had to learn thousands of hard letters borrowed from China. Farmers had no time for that.',
  'King Sejong thought that was not fair. He wanted letters so easy that everyone could learn them. He worked on them for years.',
  'Say “mmm.” Your lips close like a little box, and the letter is a little box! Say “nnn.” Your tongue goes up, and the letter bends up too.',
  'Other letters are a dot, a flat line and a standing line. They stand for the sky, the ground and a person.',
  'At last, the king shared his 28 new letters. Some wise old helpers grumbled. But the king kindly kept going.',
  'Soon farmers, mothers and children were reading and writing. Today the letters are called Hangul, and Korea has a holiday for them.',
  '“One more why,” hoots Hazel softly. “Why did a king work so hard?” Because he wanted everyone to read. Even you, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a dewdrop, a comma. Today she spots a sign with circles, lines and little boxes. “These are letters from Korea. But why do they look like that, {name}?”',
  'About six hundred years ago in Korea, there was a prince who loved books. He read his favorites over and over. People say that when his father hid his books so he would rest, he found one and read that!',
  'When he was twenty-one, the prince became King Sejong. He filled a hall in the palace with clever scholars. Their job was to read, study and think up good ideas.',
  'But most people in Korea could not read or write. Why? Korean was written with letters borrowed from China, and there were thousands of them. Learning them took years. Farmers had no time for that.',
  'King Sejong thought that was not fair. What if a farmer needed to write a letter or read a sign? He wanted letters so simple that everyone could learn them. He worked on them for years.',
  'Here is his clever trick. Say “mmm.” Your lips close like a little box, and the letter for that sound is a little box! Say “nnn.” Your tongue lifts up at the front, and the letter bends the same way.',
  'For sounds like “ah” and “oh,” the king used three simple marks. A dot stands for the round sky. A flat line is the ground. A standing line is a person. Snap them together and you get a word!',
  'In the 1440s, King Sejong shared his 28 new letters in a book. Some scholars grumbled that the old way was best. The king listened politely, and then he kindly kept going.',
  'Soon farmers, mothers and children were writing letters, songs and stories. Today the alphabet is called Hangul, and it has 24 letters. Every October, South Korea has a holiday called Hangul Day.',
  '“One more why,” hoots Hazel softly. “Why did a king work so hard on a few little shapes?” Because he wanted every single person to read. That means you too, {name}. Shall we draw a little box?',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a dewdrop, a comma. Today she spots a sign covered in circles, lines and little boxes, all stacked in neat squares. “These are letters from Korea,” she says. “But why do they look like that, {name}? Somebody must have chosen those shapes.”',
  'About six hundred years ago in Korea, there was a prince named Yi Do who loved books. He read his favorites over and over. People say that once, when his father hid his books so that he would rest, he found one left behind and read that one again and again!',
  'When he was twenty-one, the prince became King Sejong. He filled a hall in the palace with clever young scholars. Their job was to read, study and think up good ideas. People say he once found a scholar asleep over his books and covered him with the royal robe.',
  'But most people in Korea could not read or write. Why? Korean was written with letters borrowed from China, and there were thousands and thousands of them. Learning them took years of study. Farmers and fishermen had no time for that.',
  'King Sejong thought that was not fair. What if a farmer needed to write a letter, or read a sign, or tell a judge what had happened? He wanted letters so simple that everyone could learn them. He worked on them for years, even when his eyes were tired.',
  'Here is his clever trick. The letters are little pictures of your mouth! Say “mmm.” Your lips close like a little box, and the letter for that sound is a little box. Say “nnn.” Your tongue lifts up at the front, and the letter bends the same way. Try it quietly, please. Hazel does not like loud sounds.',
  'For sounds like “ah” and “oh,” the king used three simple marks. A dot stands for the round sky. A flat line is the ground. A standing line is a person. The letters snap together into tidy blocks, one block for each beat of a word.',
  'In 1443 the letters were ready, and in 1446 King Sejong shared all 28 of them in a book. Some scholars grumbled that the old way was best. The king listened politely, and then he kindly kept going. The letters were for the people.',
  'Soon farmers, mothers and children were writing letters, songs and stories. Today the alphabet is called Hangul, and it has 24 letters. Every year on October 9, South Korea has a holiday called Hangul Day. You can find the king’s face on Korean money, too.',
  '“One more why,” hoots Hazel softly. “Why did a king, with a whole country to look after, work so hard on a few little shapes?” Because he wanted every single person to read. That means you too, {name}. Shall we draw a little box and say “mmm”?',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hazel the owl notices tiny things: a crumb, a dewdrop, a comma in the wrong place. Today she spots a sign covered in circles, lines and little boxes, all stacked in neat squares. “These are letters from Korea,” she says, tilting her head. “But why do they look like that, {name}? Somebody must have chosen those shapes. Let’s ask why until we find out.”',
  'About six hundred years ago in Korea, there was a prince named Yi Do who loved books more than anything. He read his favorites over and over until he knew them by heart. People say that once, when he was unwell and his father hid his books so that he would rest, he found one left behind a screen and read that one again and again!',
  'When he was twenty-one, the prince became King Sejong. Why do people call him “the Great”? One reason is that he filled a hall in the palace with clever young scholars, whose job was to read, study and think up good ideas. People say he once found a scholar asleep over his books late at night, and gently covered him with the royal robe.',
  'But most people in Korea could not read or write. Why? Korean was written with letters borrowed from China, and there were thousands and thousands of them. They did not fit the sounds of Korean very well, and learning them took years of study. Farmers and fishermen, busy from sunrise to sunset, had no time for that.',
  'King Sejong thought that was not fair. What if a farmer needed to write a letter, or read a sign, or explain to a judge what had really happened? He wanted letters so simple that everyone could learn them. So the king worked on them for years, often late into the night, even when his eyes were tired.',
  'Here is his clever trick. The letters are little pictures of your mouth making the sound! Say “mmm.” Your lips close like a little box, and the letter for that sound is a little box. Say “nnn.” Your tongue lifts up at the front, and the letter bends the same way. The letter for “sss” looks like a tooth. Try them quietly, please. Hazel does not like loud sounds.',
  'For sounds like “ah” and “oh,” the king used three simple marks. A dot stands for the round sky. A flat line is the ground. A standing line is a person standing between them. The letters snap together into tidy blocks, one block for each beat of a word. That is why the sign looks like a row of neat little squares.',
  'In 1443 the letters were ready, and in 1446 King Sejong shared all 28 of them in a book whose name means “the right sounds to teach the people.” Some scholars grumbled that the old way was best. The king listened politely, and then he kindly kept going. The book said a clever person could learn the letters in one morning, and anyone at all in ten days.',
  'Soon farmers, mothers and children were writing letters, songs and stories. Today the alphabet is called Hangul, and it has 24 letters. Every year on October 9, South Korea has a holiday called Hangul Day. A big golden statue of the king sits in the middle of the city of Seoul, and you can find his face on Korean money, too.',
  '“One more why,” hoots Hazel softly. “Why did a king, with a whole country to look after, work so hard on a few little shapes?” Because he believed that reading belongs to everybody, not only to scholars. That means you too, {name}. Hazel picks up a pencil in one careful claw. “Shall we draw a little box and say ‘mmm’?”',
];

export default {
  id: 'letters-for-everyone',
  title: 'Letters for Everyone: The True Story of King Sejong the Great',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Hazel the owl asks why Korean letters are made of circles, lines and little boxes, and {name} helps her find out: King Sejong the Great shaped them like the mouth making each sound, so that everyone could learn to read.',
  lesson:
    'True facts: King Sejong of Korea created the Hangul alphabet in the 1440s so that everyone, not only scholars, could read; some letters are shaped like the mouth making the sound, and South Korea celebrates Hangul Day on October 9. Reading belongs to everybody.',
  artStyle:
    'Bright, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Hazel is a small brown owl with big round eyes who perches beside the child on each page, peering closely at tiny details. The history pages show Korea in the 1400s, in the Joseon period: palace halls with sweeping tiled roofs painted green, red and blue, paper sliding doors, low reading desks, scholars in long robes and tall black horsehair hats, King Sejong in a red royal robe with a gold dragon circle, farmers in white clothes in green rice fields. Hangul letters are drawn large, simple and clear as friendly shapes: a box, a circle, a dot, a flat line, a standing line.',
  scenes: [
    'Hazel the owl and the child looking up at a wooden sign painted with large, simple Korean letters: circles, lines and little boxes.',
    'A young prince in a Korean palace room reading happily at a low desk, a tall wobbly stack of books beside him, one book peeking out from behind a folding screen.',
    'King Sejong in a red royal robe in a hall full of scholars reading; one scholar asleep at his desk with the king’s robe laid over his shoulders.',
    'A farmer in a rice field scratching his head at a notice board covered in very complicated characters.',
    'King Sejong working late at a low desk with brush and paper, crumpled tries around him, a small lamp glowing softly.',
    'A big friendly close-up of a child’s mouth saying “mmm” beside a simple box shape, and “nnn” beside a bent line; Hazel holding one wing to her beak for quiet.',
    'Three simple marks floating in the sky: a round dot like the sun, a flat line like the ground, and a standing line like a little person.',
    'King Sejong holding up an open book of the new letters to a crowd; a few scholars with folded arms, many more people smiling.',
    'Farmers, mothers and children reading and writing together; small pictures of a golden statue of the king and a holiday banner.',
    'Hazel holding a pencil in one claw and the child drawing a little box together on paper, both making a quiet “mmm” face.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Which shape does {name} spot first on the sign: a circle or a line?',
      options: [
        {
          icon: '⭕',
          label: 'A circle',
          line: '“A circle!” says {name}. But who chose it? Let’s go back in time.',
        },
        {
          icon: '➖',
          label: 'A line',
          line: '“A line!” says {name}. But who chose it? Let’s go back in time.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Which quiet sound will {name} try with Hazel: “mmm” or “nnn”?',
      options: [
        {
          icon: '😙',
          label: 'Mmm',
          line: '“Mmm,” hums {name}, lips closed like a box. Now for more shapes.',
        },
        {
          icon: '👅',
          label: 'Nnn',
          line: '“Nnn,” hums {name}, tongue up at the front. Now for more shapes.',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['ask-why', 'talks-to-reader', 'kind-heroes'],
} satisfies StarterStory;
