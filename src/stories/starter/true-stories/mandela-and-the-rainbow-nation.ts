import type { PageTexts, StarterStory } from '../types';

// A true story told by Luna the star pup, who counts everyone to make sure
// nobody is left out and finds waiting hard: how Nelson Mandela stood up for
// fairness in South Africa, waited patiently for a very long time, then
// forgave and brought everyone together.
//
// Facts checked against: Nelson Mandela Foundation, "Biography of Nelson
// Mandela" (https://www.nelsonmandela.org/biography); Britannica, "Nelson
// Mandela" (https://www.britannica.com/biography/Nelson-Mandela); Nobel
// Prize, "The Nobel Peace Prize 1993" (https://www.nobelprize.org/prizes/peace/1993/summary/);
// United Nations, "Nelson Mandela International Day"
// (https://www.un.org/en/events/mandeladay/). Prison is named gently, with no
// hardships described.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Luna. One, two!',
  'A boy! Nelson!',
  'Unfair rules. Apart!',
  'Stand up! Be fair!',
  'Wait. Wait. Wait.',
  'A garden. Grow!',
  'Free! A big smile!',
  'Everyone votes!',
  'Green and gold! Go!',
  'Everyone together!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Luna. I count everyone so nobody gets left out.',
  'Long ago in South Africa, a boy named Nelson herded cows and loved stories.',
  'Unfair rules kept people apart because of the color of their skin.',
  'Nelson grew up and said, “Everyone should be treated fairly!”',
  'He was put in prison for a very, very long time. He waited.',
  'He read books and grew a little garden. He never gave up.',
  'At last he was free! He smiled and he forgave.',
  'Then everyone could vote. Nelson became the leader of the whole country!',
  'He cheered for the team in a green and gold shirt. Everyone cheered together!',
  'Everyone counts. Nobody left out. Right, {name}?',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I always count my friends to make sure nobody is left out. One, two, three... and you!',
  'About 100 years ago in South Africa, a boy was born who would be called Nelson Mandela. He herded cows and loved listening to stories.',
  'Back then, South Africa had very unfair rules. They kept people apart, just because of the color of their skin. That’s not fair!',
  'Nelson grew up to be a lawyer. He said, “Everyone should be treated fairly!” He would not stop saying it.',
  'The people in charge didn’t like that, so they put him in prison. He had to stay there for 27 years. That’s a very long wait.',
  'Nelson read books, wrote letters and even grew a little vegetable garden. He stayed patient and hopeful. He never gave up.',
  'At last, in 1990, Nelson walked out free, with a great big smile. And instead of being angry, he chose to forgive.',
  'In 1994, everyone could vote for the very first time. They chose Nelson to be president of the whole country!',
  'He wore the green and gold shirt of the country’s rugby team, and everyone cheered together, all colors side by side.',
  'Everyone counts, {name}. Nelson knew it. Let’s count all our friends together, so nobody is left out!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I always count my friends to make sure nobody is left out. One, two, three, four... and you! I also find waiting really hard. That’s why this true story amazes me.',
  'About 100 years ago, in a small village in South Africa, a baby named Rolihlahla was born. At school, his teacher gave him another name: Nelson. He herded cows and loved listening to stories by the fire.',
  'Back then, South Africa had very unfair rules. They kept Black people and white people apart, at school, on buses, even on park benches, just because of the color of their skin.',
  'Nelson Mandela grew up to be a lawyer. He worked with many others and said, “Everyone should be treated the same and fairly!” He would not stop saying it, no matter what.',
  'The people in charge did not like that at all, so they put him in prison. He had to stay there for 27 years. That’s longer than your mom or dad has probably been grown up!',
  'Nelson read books, wrote letters, studied and even grew a little vegetable garden. He stayed patient, kind and hopeful. People all over the world asked, “Let him go!”',
  'At last, in 1990, Nelson Mandela walked out free, with his fist up and a great big smile. And instead of being angry at the people who kept him there, he chose to forgive them.',
  'In 1994, everyone in South Africa could vote for the very first time, all together. People waited in lines for hours, so happy. They chose Nelson Mandela to be president!',
  'When South Africa played in the big rugby world cup, he wore the team’s green and gold shirt. People of every color cheered together. They called their country the Rainbow Nation.',
  'Everyone counts, {name}. Nelson Mandela knew it, and he waited and waited until everyone could be counted. Let’s count all our friends together, so nobody is ever left out!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I always count my friends to make sure nobody is left out. One, two, three, four... and you! I also find waiting really, really hard. Even waiting for the end of a story! That’s why this true story amazes me.',
  'About 100 years ago, in a small village in South Africa, a baby named Rolihlahla was born. On his first day of school, his teacher gave him another name: Nelson. He herded cows, played in the hills and loved listening to stories by the fire.',
  'Back then, South Africa had very unfair rules. They kept Black people and white people apart: at school, on buses, in hospitals, even on park benches. The best of everything was kept for white people, just because of the color of their skin.',
  'Nelson Mandela grew up to be a lawyer, and he joined many others who wanted to change those rules. “Everyone should be treated the same and fairly!” he said, again and again. He would not stop saying it, no matter what.',
  'The people in charge did not like that at all, so they put him in prison. He had to stay there for 27 years. That’s about 10,000 days! I would have counted every one.',
  'Nelson read books, wrote letters, studied and even grew a little vegetable garden. He stayed patient, kind and hopeful. And all over the world, people sang songs and held signs saying, “Free Nelson Mandela!”',
  'At last, in 1990, Nelson Mandela walked out free, with his fist raised and a great big smile. And here’s the amazing part: instead of being angry at the people who had kept him there, he chose to forgive them, so the whole country could start again.',
  'In 1994, everyone in South Africa could vote for the very first time, all together. People waited in lines for hours, singing and smiling. They chose Nelson Mandela to be president, the first Black president of South Africa!',
  'The next year, when South Africa played in the rugby world cup, he walked onto the field wearing the team’s green and gold shirt. People of every color cheered together. They called their country the Rainbow Nation.',
  'Everyone counts, {name}. Nelson Mandela knew it, and he waited and waited until every single person could be counted. His birthday, July 18, is now a day to help others. Let’s count all our friends together, so nobody is ever left out!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Luna the star pup. I always count my friends to make sure nobody is left out. One, two, three, four... and you! I also find waiting really, really hard. Waiting for birthdays, waiting for pancakes, even waiting for the end of a story. That’s why this true story amazes me so much.',
  'About 100 years ago, in a small village in South Africa, a baby named Rolihlahla was born. His name means something like “pulling the branch of a tree,” or “troublemaker”! On his first day of school, his teacher gave him another name: Nelson. He herded cows, slid down hills and loved stories by the fire.',
  'Back then, South Africa had very unfair rules called apartheid, which means “apartness.” They kept Black people and white people apart: at school, on buses, in hospitals, even on park benches. The best of everything was kept for white people, just because of the color of their skin.',
  'Nelson Mandela grew up to be a lawyer, and he joined many others who wanted to change those rules. “Everyone should be treated the same and fairly!” he said, again and again, in speeches and in courtrooms. He would not stop saying it, no matter what it cost him.',
  'The people in charge did not like that at all, so they put him in prison. He had to stay there for 27 years. That’s about 10,000 days! I would have counted every single one, and then counted them again.',
  'Nelson read books, wrote letters, studied to be even wiser and grew a little vegetable garden with tomatoes and onions. He stayed patient, kind and hopeful. And all over the world, people sang songs, held concerts and carried signs saying, “Free Nelson Mandela!”',
  'At last, in 1990, Nelson Mandela walked out free, with his fist raised and a great big smile. And here’s the amazing part: instead of being angry at the people who had kept him there, he chose to forgive them, so that the whole country could start again, together.',
  'In 1994, everyone in South Africa could vote for the very first time, Black and white together. People waited in lines that stretched for miles, singing and smiling. They chose Nelson Mandela to be president, the first Black president of South Africa. He had already won the Nobel Peace Prize, too.',
  'The next year, when South Africa played in the rugby world cup, President Mandela walked onto the field wearing the team’s green and gold shirt. The crowd chanted, “Nelson! Nelson!” People of every color cheered together. They called their country the Rainbow Nation.',
  'Everyone counts, {name}. Nelson Mandela knew it, and he waited, and waited, and waited, until every single person could be counted. His birthday, July 18, is now a day for helping others. So, here’s my plan: let’s count all our friends together, so nobody is ever left out.',
];

export default {
  id: 'mandela-and-the-rainbow-nation',
  title: 'Mandela and the Rainbow Nation',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Luna the star pup, who counts everyone so nobody is left out, tells the true story of Nelson Mandela, who stood up to unfair rules in South Africa, waited patiently for 27 years, then forgave and brought everyone together. {name} counts along.',
  lesson:
    'True facts: Nelson Mandela (1918-2013) fought apartheid in South Africa, was imprisoned for 27 years, was freed in 1990, forgave his jailers, and became the first Black president in 1994 after the first election open to all. Everyone counts, and patience and forgiveness can bring people together.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a South African palette: savanna gold, sky blue, protea pink, deep green and the bright colours of the South African flag. Luna is a lavender grey wolf pup with a golden star on her forehead and a yellow scarf; she counts on her paws and narrates from a corner of each page. The history pages show South Africa over the last 100 years: green rolling hills of the Eastern Cape with round huts and cattle, a little boy herding cows, a sign of unfair separate benches shown simply, a young lawyer in a suit, a small prison garden with tomatoes and a man with grey hair tending it, his smiling walk to freedom with a raised fist, long happy voting lines, and a stadium of mixed crowds cheering in green and gold. Nothing frightening: no guards, no violence.',
  scenes: [
    'Luna the star pup counting friends on her paws under a twinkling sky; the child sitting beside her, being counted last with a big smile.',
    'Green rolling hills in South Africa with round thatched huts; a small boy herding cows, listening to an elder tell stories by a fire.',
    'Two park benches side by side with unfair signs, one bright and new, one old and broken; children on each side looking sadly at each other.',
    'Young Nelson Mandela as a lawyer in a suit, speaking with friends, holding up a paper that says EVERYONE FAIRLY.',
    'Luna counting days on a long wall chart, tally marks going on and on; a small window with a patch of sky.',
    'An older Nelson Mandela with grey hair tending a little rooftop vegetable garden with tomatoes, reading a book in the sunshine.',
    'Nelson Mandela walking out through a gate, fist raised and a huge smile, crowds cheering, confetti in the air.',
    'Long, happy lines of people of every color waiting to vote, singing; a ballot going into a box; the child holding a little flag.',
    'A stadium full of people of every color cheering, Nelson Mandela on the field in a green and gold rugby shirt, a rainbow over the stadium.',
    'Luna and the child with all the Lullumi friends in a circle under the stars, Luna counting everyone, no one left out.',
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
      ask: 'Nelson waited a very long time. What helps {name} be patient: growing something, or reading a good book?',
      options: [
        {
          icon: '🌱',
          label: 'Growing something',
          line: '“Growing something!” says {name}. Watching a little plant grow makes waiting feel shorter.',
        },
        {
          icon: '📚',
          label: 'Reading a book',
          line: '“Reading a book!” says {name}. A good story makes waiting feel shorter.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Everyone can vote at last! How should {name} celebrate: a happy dance, or a great big cheer?',
      options: [
        {
          icon: '💃',
          label: 'A happy dance',
          line: '{name} does a happy dance right there in the voting line, and everyone joins in.',
        },
        {
          icon: '📣',
          label: 'A big cheer',
          line: '{name} gives a great big cheer, and the whole voting line cheers too.',
        },
      ],
    },
  ],
  voice: 'counting-days',
  touches: ['talks-to-reader', 'shout-along', 'you-can-be'],
} satisfies StarterStory;
