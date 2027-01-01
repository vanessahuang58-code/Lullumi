import type { PageTexts, StarterStory } from '../types';

// A true story guided by Mochi the panda, who likes quiet and calm: Confucius
// (Teacher Kong), the teacher of ancient China whose students wrote down his
// sayings. Told with a repeating question the child can guess: "What did
// Teacher Kong say?"

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Mochi is thinking, {name}.',
  'Long ago. A boy. Kong!',
  'He loved to learn.',
  'Teacher Kong! Come in, everyone!',
  'One word? What is it?',
  'Think of others. Be kind!',
  'Bump, bump goes the cart.',
  'Write it down. A book!',
  'Everyone can teach me!',
  'Kind and calm, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Mochi the panda sits very still. She has a quiet story for {name}.',
  'Long, long ago in China, there lived a boy called Kong.',
  'Kong loved to learn. He loved music and singing too.',
  'He grew up to be Teacher Kong. Who could come to his school? Everyone!',
  'A student asked, “Is there one word to live by?” What did Teacher Kong say?',
  'He said: think of how others feel. Treat them as you want to be treated.',
  'Teacher Kong rode far in a bumpy cart to share his ideas.',
  'His students wrote down the wise things he said. They made a book.',
  'Who can teach us something? What did Teacher Kong say? Anyone can!',
  'Mochi shares her bamboo with {name}. That is just what Teacher Kong meant.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Mochi the panda sits very still under the bamboo. She likes quiet. “I know a story about a quiet, kind teacher,” she tells {name} softly.',
  'More than 2,500 years ago in China, a boy named Kong Qiu was born. His family was not rich. People say he liked to play at being polite!',
  'Kong loved to learn. When he was fifteen, he made up his mind to keep learning all his life. He loved music and singing too.',
  'He grew up to be a teacher, so people called him Teacher Kong. Who was allowed in his school? What did Teacher Kong say? Anyone who wanted to learn!',
  'One day a student asked, “Teacher, is there one word I can live by every single day?” Hmm. What did Teacher Kong say?',
  'He said it was a word about thinking of how others feel. Do not do to others what you would not want done to you.',
  'Teacher Kong wanted kings to rule kindly. He rode from place to place in a bumpy cart for many years. Not many kings listened. He kept teaching anyway.',
  'At last he went home and taught some more. His students did not want to forget his words, so they wrote them down in a book.',
  'Who can be my teacher? What did Teacher Kong say? He said that when he walked along with two other people, he could learn from them both!',
  'Mochi would not like her bamboo grabbed, so she never grabs. She breaks a piece in two and shares it with {name}. Teacher Kong would smile.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Mochi the panda sits very still under the bamboo. She likes quiet, and she likes calm. “I know a story about a quiet, kind teacher,” she tells {name} softly. “Sit with me, and we can guess what Teacher Kong said.”',
  'More than 2,500 years ago in China, a boy named Kong Qiu was born. His family was not rich. People say that when other children played chase, little Kong liked to set out cups and bowls and play at being polite!',
  'Kong loved to learn. When he was fifteen, he made up his mind to keep learning all his life. He loved music too. He sang with his friends and played a long stringed instrument.',
  'He grew up to be a teacher, so people called him Teacher Kong. Who was allowed in his school? Only rich children? What did Teacher Kong say? Anyone who truly wanted to learn was welcome, rich or poor.',
  'One day a student asked, “Teacher, is there one word I can live by every single day of my life?” What a question! Hmm. What did Teacher Kong say?',
  'He said yes, there was: a word that means thinking of how other people feel. Then he explained it. Do not do to others what you would not want done to you.',
  'Teacher Kong wanted kings to rule kindly and fairly. So he rode from place to place in a bumpy cart, for about fourteen years, with his students beside him. Not many kings listened. What did Teacher Kong do? He kept teaching anyway.',
  'At last he went home and taught some more. His students did not want to forget his words. So they wrote his sayings down, short and clear, and gathered them into a book.',
  'Who can be my teacher? What did Teacher Kong say? He said that when he walked along with two other people, he could always learn something from them. Everyone you meet knows something you do not!',
  'Mochi would not like her bamboo grabbed, so she never grabs. She breaks a piece in two and shares it with {name}. “That is the one word,” she whispers. Teacher Kong would smile.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Mochi the panda sits very still under the bamboo. She likes quiet, and she likes calm. “I know a story about a quiet, kind teacher who lived in China long ago,” she tells {name} softly. “Sit with me. Each time someone asks Teacher Kong a question, we can guess what Teacher Kong said.”',
  'More than 2,500 years ago, in a small kingdom called Lu in China, a boy named Kong Qiu was born. His family was not rich, and his mother raised him. People say that when other children played chase, little Kong liked to set out cups and bowls and play at being polite!',
  'Kong loved to learn. When he was fifteen, he made up his mind to keep learning all his life. As a young man he looked after a grain store, and then cows and sheep, and he did each job with care. He loved music too, and sang with his friends.',
  'He grew up to be a teacher. People called him Kong Fuzi, which means Teacher Kong. Who was allowed in his school? Only rich children? What did Teacher Kong say? Anyone who truly wanted to learn was welcome, even someone who could bring only a small gift of dried meat.',
  'One day a student named Zigong asked, “Teacher, is there one word I can live by every single day of my life?” What a question! The other students went quiet to listen. Hmm. What did Teacher Kong say?',
  'He said yes, there was: a word that means thinking of how other people feel. Then he explained it so nobody could forget. Do not do to others what you would not want done to you. You would not like to be pushed, so do not push.',
  'Teacher Kong wanted kings to rule kindly and fairly. So he rode from kingdom to kingdom in a bumpy cart, for about fourteen years, with his students beside him. Not many kings listened, and the road was long. What did Teacher Kong do? He kept learning and teaching anyway.',
  'At last he went home to Lu and taught some more. His students did not want to forget his words. So they and their own students wrote his sayings down, short and clear, and gathered them into a book. In English it is called the Analects.',
  'Who can be my teacher? What did Teacher Kong say? He said that when he walked along with two other people, he could always learn from them: he would copy what was good and mend in himself what was not. Everyone you meet knows something you do not!',
  'Mochi would not like her bamboo grabbed, so she never grabs. She breaks a piece in two and shares it with {name}. “That is the one word,” she whispers. Today people all over the world still read Teacher Kong’s sayings. In English we call him Confucius.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Mochi the panda sits very still under the bamboo. She likes quiet, and she likes calm, and she chews very slowly. “I know a story about a quiet, kind teacher who lived in China long ago,” she tells {name} softly. “Sit with me. Each time someone asks Teacher Kong a question, we can stop and guess what Teacher Kong said. Guessing is half the fun.”',
  'More than 2,500 years ago, in a small kingdom called Lu in China, a boy named Kong Qiu was born. His family was not rich, and his mother raised him. People say that when other children played chase, little Kong liked to set out cups and bowls in neat rows and play at bowing and being polite! Nobody can be sure, but it does sound like him.',
  'Kong loved to learn. When he was fifteen, he made up his mind to keep learning all his life. As a young man he looked after a grain store, and then cows and sheep, and he did each job with care. He loved music too. Once he heard music so beautiful that for three months he hardly noticed the taste of his dinner!',
  'He grew up to be a teacher. People called him Kong Fuzi, which means Teacher Kong. In those days, lessons were mostly for the sons of rich families. Who was allowed in his school? What did Teacher Kong say? Anyone who truly wanted to learn was welcome, even someone who could bring only a small bundle of dried meat as a gift.',
  'One day a student named Zigong, who was quick and clever and liked a short answer, asked, “Teacher, is there one word I can live by every single day of my life?” What a question! The other students went quiet to listen. Even the birds seemed to wait. Hmm. What did Teacher Kong say?',
  'He said yes, there was: a word that means thinking of how other people feel. Then he explained it so nobody could forget. Do not do to others what you would not want done to you. You would not like to be pushed, so do not push. You would not like to be left out, so make room. People have repeated that for 2,500 years.',
  'Teacher Kong wanted kings to rule kindly and fairly, like good parents. So he rode from kingdom to kingdom in a bumpy cart, for about fourteen years, with his students beside him. Not many kings listened. The road was long, and sometimes supper was small. What did Teacher Kong do? He kept learning, kept teaching and even kept singing.',
  'At last he went home to Lu and taught some more. People say he had thousands of students in his life. They did not want to forget his words. So they and their own students wrote his sayings down, short and clear, and gathered them into a book. In English it is called the Analects, which simply means a collection of sayings.',
  'Who can be my teacher? What did Teacher Kong say? He said that when he walked along with two other people, he could always learn from them: he would copy what was good and mend in himself what was not. Everyone you meet knows something you do not. A baby, a grandpa, a friend, even a very quiet panda.',
  'Mochi would not like her bamboo grabbed, so she never grabs. She breaks a piece in two and shares it with {name}. “That is the one word,” she whispers. Today people all over the world still read Teacher Kong’s sayings. In English we call him Confucius, and in some places his birthday is Teachers’ Day. A quiet voice can travel a very long way.',
];

export default {
  id: 'what-did-teacher-kong-say',
  title: 'What Did Teacher Kong Say? The True Story of Confucius',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Mochi the panda and {name} guess the answers of Confucius, the kind teacher of ancient China who welcomed any student, loved music and taught: do not do to others what you would not want done to you.',
  lesson:
    'True facts: Confucius (Kong Qiu, called Kong Fuzi) taught in China more than 2,500 years ago, welcomed students rich or poor, traveled for about fourteen years, and his students collected his sayings in the Analects; think of how others feel.',
  artStyle:
    'Calm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with soft brush lines that echo Chinese ink painting. Mochi is a round, quiet panda who sits very still under green bamboo and chews slowly; she appears in a corner of each page, sometimes with a paw raised as if guessing. The history pages show ancient China more than 2,500 years ago in jade greens, warm earth reds and misty grays: low wooden halls with curved roofs, bamboo groves, a two-wheeled cart on a dusty road, students sitting on mats with strips of bamboo for writing. Teacher Kong is a tall, gentle man with a kind face, a long robe with wide sleeves and his hair tied up in a topknot.',
  scenes: [
    'Mochi the panda sitting very still under bamboo beside the child, one paw to her lips, a soft mist behind.',
    'A small boy in ancient China carefully setting out little cups and bowls in neat rows and bowing to them, his mother smiling in a doorway.',
    'Young Kong reading bamboo strips under a tree, a long stringed instrument beside him and musical notes drifting like petals.',
    'Teacher Kong welcoming a line of students of all kinds into a simple hall, one holding a tiny bundle as a gift.',
    'Students sitting on mats in a circle, one student leaning forward to ask a question, Teacher Kong thinking, a big soft question bubble above.',
    'Two children sharing a toy under a blossoming tree, Teacher Kong’s hand open in the foreground as he explains.',
    'A two-wheeled cart bumping along a winding dusty road between hills, Teacher Kong and students inside, one student singing.',
    'Students writing with brushes on strips of bamboo by lamplight, tying the strips together into a rolled book.',
    'Teacher Kong walking a path with two companions, an old farmer and a child, listening to them both with a smile.',
    'Mochi breaking a bamboo stalk in two and offering half to the child, a tiny rolled bamboo book beside them.',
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
      ask: 'One word to live by! What does {name} guess Teacher Kong said: “kind” or “share”?',
      options: [
        {
          icon: '💛',
          label: 'Kind',
          line: '“Kind!” guesses {name}. So very close! Listen to what Teacher Kong said.',
        },
        {
          icon: '🤲',
          label: 'Share',
          line: '“Share!” guesses {name}. So very close! Listen to what Teacher Kong said.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Who could teach {name} something new today: someone older, or someone younger?',
      options: [
        {
          icon: '👵',
          label: 'Someone older',
          line: '“Someone older!” says {name}. Yes! And here is what Mochi can teach.',
        },
        {
          icon: '👶',
          label: 'Someone younger',
          line: '“Someone younger!” says {name}. Yes! And here is what Mochi can teach.',
        },
      ],
    },
  ],
  voice: 'repeat-predict',
  touches: ['talks-to-reader', 'slow-down', 'feelings-strategy'],
} satisfies StarterStory;
