import type { PageTexts, StarterStory } from '../types';

// The true story of Gabriela Mistral of Chile, told by Luna the wolf pup as a
// hushed goodnight list: a girl from a valley of stars who became a teacher,
// wrote lullabies for children and won the Nobel Prize. It ends in stillness.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Goodnight, stars. Goodnight, {name}.',
  'Goodnight, mountains. Goodnight, Lucila.',
  'Goodnight, birds and flowers.',
  'Goodnight, desks. Goodnight, chalk.',
  'Goodnight, poems. A new name!',
  'Goodnight, shy winner.',
  'Goodnight, lullabies. Hush.',
  'Goodnight, faraway schools.',
  'Goodnight, great big prize.',
  'Goodnight, Gabriela. Goodnight, {name}. Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Luna’s gold star glows. “Goodnight, stars. Goodnight, {name}. Here is a true story.”',
  'Goodnight, mountains of Chile. Goodnight, little girl named Lucila.',
  'Goodnight, birds and flowers. Lucila liked to talk to you.',
  'Goodnight, little school, desks and chalk. Lucila became a teacher.',
  'Goodnight, poems written at night, and her new name: Gabriela Mistral.',
  'Goodnight, big poem contest. Shy Gabriela won first prize.',
  'Goodnight, lullabies. Gabriela wrote them for children everywhere.',
  'Goodnight, faraway schools. Gabriela went to help them.',
  'Goodnight, Nobel Prize, the biggest prize of all.',
  'Goodnight, Gabriela. Goodnight, lullabies. Goodnight, {name}. Shh.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The gold star on Luna’s head glows softly. “Goodnight, stars,” she whispers. “Goodnight, {name}. I know a true story about a valley full of stars.”',
  'Goodnight, tall mountains of Chile. Goodnight, green valley. Goodnight, little girl named Lucila, who was born there long ago.',
  'Goodnight, birds. Goodnight, flowers. Goodnight, almond trees. People say Lucila talked to all of you in the garden.',
  'Goodnight, little country school. When Lucila was only fifteen, she began to help teach the children there. Goodnight, desks. Goodnight, chalk.',
  'Goodnight, candle. Goodnight, poems written at night. Lucila chose a new name for her poems: Gabriela Mistral.',
  'Goodnight, big poem contest. Gabriela won first prize! She was shy, and the prize made her famous.',
  'Goodnight, lullabies. Gabriela wrote soft songs for mothers to sing, and circle songs for children holding hands.',
  'Goodnight, faraway schools. Other countries asked Gabriela to come and help their children learn to read.',
  'Goodnight, Nobel Prize. Gabriela was the first writer from Latin America to win it. Goodnight, proud valley.',
  'Goodnight, Gabriela. Goodnight, lullabies still sung tonight. Goodnight, stars. Goodnight, {name}. Shh.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The gold star on Luna’s head glows softly, like a night light. “Goodnight, stars,” she whispers. “Goodnight, {name}. Snuggle in. I know a true story about a valley full of stars, and a girl who grew up under them.”',
  'Goodnight, tall mountains of Chile. Goodnight, green valley where the night sky is clear and bright. Goodnight, little girl named Lucila, who was born there more than a hundred years ago.',
  'Goodnight, birds. Goodnight, flowers. Goodnight, almond trees. People say Lucila talked to all of you in the garden. Goodnight, big sister, who was a teacher and taught Lucila to read.',
  'Goodnight, little country school. When Lucila was only fifteen, she began to help teach the children there. Goodnight, chalk. Goodnight, small desks. She loved her pupils very much.',
  'Goodnight, candle. Goodnight, poems written at night, after the school day was done. Lucila chose a new name to sign her poems with: Gabriela Mistral. Mistral is the name of a strong wind.',
  'Goodnight, big poem contest in the capital city. Gabriela won first prize! She was a shy teacher, and the prize made her famous all over Chile.',
  'Goodnight, lullabies. Gabriela wrote soft songs for mothers to sing at bedtime, and circle songs for children holding hands. Goodnight, book of poems called “Tenderness.”',
  'Goodnight, faraway schools. The country of Mexico asked Gabriela to come and help start schools and libraries for country children. Goodnight, ships and trains. She went all over the world.',
  'Goodnight, Nobel Prize. In 1945, Gabriela was the first writer from Latin America ever to win it. Goodnight, king who gave her the medal. Goodnight, proud valley far away.',
  'Goodnight, Gabriela. Goodnight, lullabies still sung tonight. Goodnight, mountains. Goodnight, stars. Luna’s gold star dims. Goodnight, {name}. Shh.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The gold star on Luna’s head glows softly, like a night light. “Goodnight, stars,” she whispers. “Goodnight, {name}. Snuggle in and breathe slowly. I know a true story about a valley full of stars, and a girl who grew up under them. I will tell it the quiet way, one goodnight at a time.”',
  'Goodnight, tall mountains of Chile. Goodnight, green Elqui Valley, where the night sky is so clear that the stars seem close enough to touch. Goodnight, little girl named Lucila, who was born there in 1889, more than a hundred years ago.',
  'Goodnight, birds. Goodnight, flowers. Goodnight, almond trees. People say Lucila talked to all of you in the garden, as if you were her friends. Goodnight, big sister Emelina, who was a teacher and taught Lucila to read.',
  'Goodnight, little country school. When Lucila was only fifteen, she began to help teach the children there. Goodnight, chalk. Goodnight, small desks and inky fingers. She loved her pupils very much, and she taught in village after village.',
  'Goodnight, candle. Goodnight, poems written at night, after the school day was done. Lucila chose a new name to sign her poems with: Gabriela Mistral. People say she took Mistral from a strong wind that blows across the land. Goodnight, wind.',
  'Goodnight, big poem contest in the capital city, Santiago. In 1914, Gabriela won first prize! She was a shy teacher, and the prize made her famous all over Chile. Goodnight, clapping hands. Goodnight, shy winner.',
  'Goodnight, lullabies. Gabriela wrote soft cradle songs for mothers to sing at bedtime, and round songs for children to sing in a circle, holding hands. Goodnight, book of poems called “Ternura,” which means “Tenderness.” Goodnight, sleepy babies.',
  'Goodnight, faraway schools. In 1922, the country of Mexico asked Gabriela to come and help start schools and libraries for children in the countryside. Goodnight, ships and trains. After that she lived and worked all over the world, and she kept writing.',
  'Goodnight, Nobel Prize in Literature. In 1945, Gabriela was the first writer from Latin America ever to win it. Goodnight, king of Sweden, who gave her the medal. Goodnight, proud valley far away, and proud children in their schools.',
  'Goodnight, Gabriela. She asked that money from her books go to help the children of her valley. Goodnight, lullabies still sung tonight. Goodnight, mountains. Goodnight, stars. Luna’s gold star dims, soft and low. Goodnight, {name}. Shh.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'The gold star on Luna’s head glows softly, like a night light. “Goodnight, stars,” she whispers. “Goodnight, {name}. Snuggle in and breathe slowly. I know a true story about a valley full of stars, and a girl who grew up under them and became a teacher and a poet. I will tell it the quiet way, one goodnight at a time, and each goodnight will be a little softer than the last.”',
  'Goodnight, tall mountains of Chile, at the far end of South America. Goodnight, green Elqui Valley, where the night sky is so clear that the stars seem close enough to touch. Goodnight, small village of Montegrande. Goodnight, little girl named Lucila Godoy, who was born in that valley in 1889, more than a hundred years ago, and loved it all her life.',
  'Goodnight, birds. Goodnight, flowers. Goodnight, almond trees and grapevines. People say Lucila talked to all of you in the garden, as if you were her friends, and made up little verses for you. Goodnight, big sister Emelina, who was a teacher. She taught Lucila to read, and showed her how much a good teacher can matter.',
  'Goodnight, little country school. When Lucila was only fifteen, she began to help teach the children there. Goodnight, chalk. Goodnight, small desks and inky fingers. She loved her pupils very much. She taught in village after village and town after town, from the dry north of Chile to the cold, windy south. Goodnight, long roads.',
  'Goodnight, candle. Goodnight, poems written at night, after the school day was done and the lessons were ready for tomorrow. Lucila chose a new name to sign her poems with: Gabriela Mistral. People say she took Mistral from a strong wind that blows across the land, and Gabriela from an angel. Goodnight, wind. Goodnight, new name.',
  'Goodnight, big poem contest in the capital city, Santiago. In 1914, Gabriela won first prize, the highest in all of Chile! She was a shy country teacher, and the prize made her famous. Soon people all over Chile, and then in other countries, were reading her poems. Goodnight, shy winner. Goodnight, clapping hands.',
  'Goodnight, lullabies. Gabriela wrote soft cradle songs for mothers to sing at bedtime, and round songs for children to sing in a circle, holding hands. She wrote about bread and water, mountains and little feet. Goodnight, book of poems called “Ternura,” which means “Tenderness.” Goodnight, rocking chairs. Goodnight, sleepy babies everywhere.',
  'Goodnight, faraway schools. In 1922, the country of Mexico asked Gabriela to come and help start schools and libraries for children in the countryside. Goodnight, ships and trains. After that she lived and worked all over the world, and she kept writing. Goodnight, shy boy in a rainy town who once borrowed books from her, and grew up to be a famous poet too.',
  'Goodnight, Nobel Prize in Literature. In 1945, Gabriela was the first writer from Latin America ever to win it. Goodnight, long journey to snowy Sweden. Goodnight, king who gave her the medal. Goodnight, proud valley far away, and proud children in their schools, saying her poems out loud. Goodnight, teacher who never stopped being a teacher.',
  'Goodnight, Gabriela. She asked that money from her books go to help the children of her valley, and today her face is on Chile’s money and her name is on schools. Goodnight, lullabies still sung tonight. Goodnight, mountains. Goodnight, stars. Luna’s gold star dims, soft and low. Goodnight, {name}. Shh.',
];

export default {
  id: 'the-teacher-who-wrote-lullabies',
  title: 'The Teacher Who Wrote Lullabies: The True Story of Gabriela Mistral',
  mood: 'bedtime',
  genre: 'trueWriters',
  blurb:
    'Luna the wolf pup whispers {name} a sleepy goodnight list that is also a true story: Gabriela Mistral of Chile, the shy village teacher who wrote lullabies for children and became the first Latin American writer to win the Nobel Prize.',
  lesson:
    'True facts: Gabriela Mistral was a schoolteacher in Chile who wrote poems, lullabies and circle songs for children, and in 1945 became the first Latin American writer to win the Nobel Prize in Literature. Gentle, caring work can reach the whole world.',
  artStyle:
    'Hushed, starry history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Night mode). Luna is a small grey wolf pup with a glowing gold star on her head, curled at the bottom of each page; her star is the brightest thing in the first picture and dims page by page until the last. The history scenes show the Elqui Valley and schools of Chile from the 1890s to the 1940s in deep indigo, soft violet, adobe browns and candle gold: steep dry mountains under a huge clear starry sky, an adobe village with a garden of almond trees and vines, a one-room country school with small desks, a woman with a calm, strong face and hair pulled back, writing by candlelight. Each page is a little quieter and darker than the one before, ending in a still, starry valley. People and places are drawn accurately and respectfully.',
  scenes: [
    'Luna the grey wolf pup curled beside the child’s pillow, the gold star on her head glowing like a night light, a window of stars behind.',
    'A green valley between steep dry mountains under a huge, clear starry sky; a small adobe village with one lit window; a little girl looking up.',
    'A village garden at dusk with almond trees, vines and birds settling to sleep; the little girl whispering to a flower, her big sister watching from the doorway with a book.',
    'A one-room country school at evening: small empty desks, a chalkboard, a girl of fifteen tidying the chalk, lamplight on the walls.',
    'A young woman writing poems at a wooden table by a single candle, a soft wind lifting the curtain and the corner of her page.',
    'A theater in the evening: a bright stage with flowers and a ribbon for first prize; the young woman, shy and smiling a little, with her hands clasped and her poems held close.',
    'A mother in a rocking chair singing to a baby, and, through the window, the faint outline of children in a circle holding hands under the moon.',
    'A ship on a calm night sea beneath the stars; in a small inset, country children opening the door of a new little library.',
    'A quiet snowy hall with tall windows: the woman, older, receiving a medal in a small box, seen softly from a distance.',
    'The valley at deep night, very still: mountains, stars, the sleeping village, Luna asleep with her star only faintly glowing.',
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
      ask: 'The little school is going to sleep. Would {name} whisper goodnight to the desks, or to the chalk?',
      options: [
        {
          icon: '🪑',
          label: 'The desks',
          line: '“Goodnight, desks,” whispers {name}. Luna’s star glows a little softer.',
        },
        {
          icon: '🖍️',
          label: 'The chalk',
          line: '“Goodnight, chalk,” whispers {name}. Luna’s star glows a little softer.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'A lullaby is floating by. Would {name} hum along softly, or rock gently from side to side?',
      options: [
        {
          icon: '🎵',
          label: 'Hum softly',
          line: '{name} hums, very softly. Mmm, mmm. Luna’s eyes grow sleepy.',
        },
        {
          icon: '🌙',
          label: 'Rock gently',
          line: '{name} rocks gently, side to side. Luna’s eyes grow sleepy.',
        },
      ],
    },
  ],
  voice: 'hushed-list',
  touches: ['slow-down', 'talks-to-reader'],
} satisfies StarterStory;
