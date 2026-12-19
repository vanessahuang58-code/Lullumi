import type { PageTexts, StarterStory } from '../types';

// A true story told by Mochi the panda, a quiet friend who loves reading on
// her own: how the Kangxi Emperor of China became emperor at seven, loved
// maths and stars, settled an argument with a test of a noon shadow, and had
// a giant dictionary made that people still use.
//
// Facts checked against: Britannica, "Kangxi"
// (https://www.britannica.com/biography/Kangxi); The Palace Museum, Beijing;
// Britannica, "Ferdinand Verbiest" (https://www.britannica.com/biography/Ferdinand-Verbiest)
// on the 1668-69 shadow and calendar tests; Britannica, "Kangxi zidian".
// Left out: his illness as a child, wars, and the losing astronomer's fate.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Mochi. Shh. Reading.',
  'A boy emperor! Seven!',
  'Read! Write! Every day!',
  'Numbers! Stars!',
  'Who is right?',
  'Look! The shadow!',
  'Check the rivers!',
  'A giant word book!',
  'A big palace!',
  'Quiet. Read. Cozy.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Mochi. I’m quiet. I love reading all by myself.',
  'Long ago in China, a boy named Kangxi became emperor at seven!',
  'He read and practiced writing every single day.',
  'He loved numbers and stars. Teachers from far away taught him more.',
  'Two star experts argued about the calendar. Who was right?',
  'Kangxi said, “Let’s test it!” They watched a shadow at noon.',
  'He was emperor for 61 years. He checked rivers and dams himself.',
  'He had a giant word book made. People still use it!',
  'You can visit his palace in Beijing today.',
  'Quiet learning is a superpower. Read with me, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Mochi the panda. I’m a quiet friend. Big noisy parties make me tired, but a book and a cozy corner make me happy.',
  'About 370 years ago in China, a boy named Kangxi became emperor. He was only seven years old!',
  'Kangxi loved to learn. Every day he read books and practiced writing beautiful Chinese characters with a brush.',
  'He loved numbers and stars. Teachers from faraway Europe came to teach him geometry and astronomy.',
  'One day, two star experts argued about the calendar. Each said, “I’m right!” How could the young emperor know?',
  'Kangxi said, “Let’s test it!” Each expert guessed where a pole’s shadow would fall at noon. One guess was exactly right!',
  'Kangxi was emperor for 61 years, longer than any other emperor of China. He traveled to check rivers and dams himself.',
  'He had a giant dictionary made, with about 47,000 Chinese characters in it! People still use it today.',
  'Kangxi lived in the Forbidden City, a huge palace in Beijing. You can visit it today!',
  'Quiet learning is a superpower, {name}. Kangxi knew it. Want to read with me in my cozy corner?',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Mochi the panda. I’m a quiet friend. Big noisy parties make me sleepy and tired, but a good book and a cozy corner make me as happy as a panda with bamboo. This true story is about someone who loved quiet learning too.',
  'About 370 years ago in China, a boy named Kangxi became emperor. He was only seven years old! Grown-up helpers ruled with him until he was old enough to rule by himself.',
  'Kangxi loved to learn. Every single day, even when he was busy or tired, he read books and practiced writing beautiful Chinese characters with an ink brush.',
  'He was curious about numbers and stars. Teachers from faraway Europe, like a man named Ferdinand Verbiest, came to teach him geometry, maps and astronomy.',
  'One day, two star experts had a big argument about the calendar. Each one said, “My way is right!” How could the young emperor know who to believe?',
  'Kangxi said, “Let’s test it!” Each expert guessed exactly where the shadow of a tall pole would fall at noon. Everyone watched. Verbiest’s guess was exactly right!',
  'Kangxi was emperor for 61 years, longer than any other emperor of China. He traveled across his huge country to check rivers and dams himself, so floods wouldn’t hurt farmers.',
  'He had his scholars make a giant dictionary, with about 47,000 Chinese characters in it. It is called the Kangxi Dictionary, and people still use it today!',
  'Kangxi lived in the Forbidden City, a huge palace in Beijing with almost a thousand buildings and golden roofs. You can visit it today!',
  'Quiet learning is a superpower, {name}. Kangxi knew it. Want to read with me in my cozy corner? We don’t even have to talk.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Mochi the panda. I’m a quiet friend. Big noisy parties make me sleepy and tired, and I need a little rest after them. But a good book and a cozy corner make me as happy as a panda with fresh bamboo. This true story is about someone who loved quiet learning too.',
  'About 370 years ago in China, a boy named Kangxi became emperor of the whole empire. He was only seven years old! Grown-up helpers ruled with him until he was old enough to rule all by himself.',
  'Kangxi loved to learn. Every single day, even when he was busy or tired, he read books and practiced writing beautiful Chinese characters with an ink brush, again and again, until they were just right.',
  'He was curious about numbers and stars. Teachers from faraway Europe, like a Belgian priest and astronomer named Ferdinand Verbiest, came to the palace to teach him geometry, maps and astronomy.',
  'One day, two star experts had a big argument about the calendar, which told farmers when to plant. Each one said, “My way is right!” How could the young emperor know who to believe?',
  'Kangxi said, “Let’s test it!” Each expert had to predict exactly where the shadow of a tall pole would fall at noon on a certain day. The court gathered and watched. Verbiest’s guess was exactly right, so his way was used to fix the calendar.',
  'Kangxi was emperor for 61 years, longer than any other emperor in China’s long history. He traveled across his huge country to check rivers, dams and walls himself, so floods wouldn’t wash away the farmers’ fields.',
  'He had his scholars make a giant dictionary, with about 47,000 Chinese characters in it. It is called the Kangxi Dictionary, and people still use it to look up characters today, more than 300 years later!',
  'Kangxi lived in the Forbidden City, a huge palace in the middle of Beijing with almost a thousand buildings, golden roofs and red walls. Now it is a museum, and you can visit it!',
  'Quiet learning is a superpower, {name}. Kangxi knew it. He didn’t win the argument by being loud. He won by testing and finding out. Want to read with me in my cozy corner? We don’t even have to talk.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Mochi the panda. I’m a quiet friend. Big noisy parties make me sleepy and tired, and afterwards I need a long rest with my paws over my ears. But a good book and a cozy corner make me as happy as a panda with a whole forest of fresh bamboo. This true story is about someone who loved quiet learning too.',
  'About 370 years ago in China, a boy named Kangxi became emperor of the whole Qing empire, one of the largest countries in the world. He was only seven years old! Grown-up helpers ruled alongside him until he was old enough to rule all by himself, and he did not wait long.',
  'Kangxi loved to learn. Every single day, even when he was busy, worried or tired, he read books and practiced writing beautiful Chinese characters with an ink brush, again and again, until every stroke was just right. He said that learning was something you could never finish.',
  'He was curious about numbers and stars. Teachers from faraway Europe, like a Belgian priest and astronomer named Ferdinand Verbiest, came to the palace to teach him geometry, mapmaking and astronomy. The emperor even studied geometry books translated just for him.',
  'One day, two star experts had a big argument about the calendar, which told farmers when to plant and people when to celebrate festivals. Each one said, “My way is right!” The court was in an uproar. How could the young emperor know who to believe?',
  'Kangxi said, “Let’s test it!” Each expert had to predict exactly where the shadow of a tall pole would fall at noon on a certain day. The whole court gathered and watched the shadow creep across the ground. Verbiest’s mark was exactly right, so his way was used to fix the calendar.',
  'Kangxi was emperor for 61 years, longer than any other emperor in China’s long history. He traveled across his huge country to check rivers, dams and walls with his own eyes, so floods wouldn’t wash away the farmers’ fields and homes.',
  'He had his scholars make a giant dictionary, with about 47,000 Chinese characters in it. It is called the Kangxi Dictionary, and people still use its system to look up characters today, more than 300 years later. Even some computer letters are sorted its way!',
  'Kangxi lived in the Forbidden City, a huge palace in the middle of Beijing with almost a thousand buildings, golden roofs, red walls and lions guarding the gates. Now it is a museum, and millions of people visit it every year.',
  'Quiet learning is a superpower, {name}. Kangxi knew it. He didn’t settle the argument by shouting the loudest. He settled it by testing and finding out. Want to read with me in my cozy corner? We don’t even have to talk. Just pages turning.',
];

export default {
  id: 'the-kangxi-emperor-and-the-noon-shadow',
  title: 'The Kangxi Emperor and the Noon Shadow',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Quiet Mochi the panda tells the true story of the Kangxi Emperor, who became emperor of China at seven, studied every single day, settled a big argument by testing where a noon shadow would fall, and had a 47,000-word dictionary made. {name} helps with the test.',
  lesson:
    'True facts: the Kangxi Emperor (1654-1722) took the throne at 7, ruled China for 61 years (the longest of any Chinese emperor), studied daily, learned geometry and astronomy from European teachers like Ferdinand Verbiest, settled a calendar argument with a noon-shadow test, and ordered the Kangxi Dictionary. Test and find out, instead of shouting.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Qing palace palette: vermilion red, imperial yellow, jade green, ink black and soft paper cream, with cloud-pattern borders. Mochi is a round black-and-white panda with a little reading cushion and a book always in her paws; she narrates from a cozy corner of each page. The history pages show China about 370 to 300 years ago: a seven-year-old boy emperor in a yellow robe on a huge throne, Kangxi practising calligraphy with a brush, a European astronomer in a long robe with brass star instruments, two experts arguing while the court watches, a tall pole and its noon shadow on stone tiles, the emperor on horseback inspecting a river dam, scholars making a giant dictionary, and the Forbidden City’s golden roofs.',
  scenes: [
    'Mochi the panda curled up in a cozy reading corner with a book and a cup of tea, a noisy party far in the background; the child tiptoeing in quietly.',
    'A seven-year-old boy emperor in a yellow robe sitting on a huge throne, feet not touching the floor, looking brave; courtiers bowing.',
    'Young Kangxi at a low desk practising Chinese characters with an ink brush, a stack of practice sheets beside him.',
    'A European astronomer in a long robe showing Kangxi a brass globe of the stars and a geometry diagram; the child peering through a telescope.',
    'Two star experts arguing in the palace courtyard, waving calendars at each other; Kangxi raising a hand; Mochi covering her ears.',
    'A tall pole in a stone courtyard at noon, its shadow landing exactly on a painted mark; the court gasping; the child pointing at the mark.',
    'Kangxi on horseback beside a great river, checking a dam with workers and maps.',
    'Scholars at long tables writing a giant dictionary, a huge stack of finished volumes; the child looking up a character.',
    'The Forbidden City with golden roofs, red walls and stone lions; families visiting today with cameras.',
    'Mochi and the child reading side by side in the cozy corner, quiet and happy, a lamp glowing and stars outside the window.',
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
      ask: 'The two experts are arguing. How should {name} help find out who is right: test it by watching a shadow, or let them argue louder?',
      options: [
        {
          icon: '☀️',
          label: 'Test it',
          line: '“Let’s test it!” says {name}. Kangxi nods. That was his idea too.',
        },
        {
          icon: '📢',
          label: 'Argue louder',
          line: '“Argue louder!” says {name}. They do. It doesn’t help one bit. So Kangxi has another idea.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which word should {name} look up in the giant dictionary: bamboo, or moon?',
      options: [
        {
          icon: '🎋',
          label: 'Bamboo',
          line: '{name} looks up bamboo. The character looks like two little bamboo stalks!',
        },
        {
          icon: '🌙',
          label: 'Moon',
          line: '{name} looks up moon. The character started out as a little drawing of a crescent moon!',
        },
      ],
    },
  ],
  voice: 'curious-why',
  touches: ['talks-to-reader', 'ask-why', 'small-outsmarts-big'],
} satisfies StarterStory;
