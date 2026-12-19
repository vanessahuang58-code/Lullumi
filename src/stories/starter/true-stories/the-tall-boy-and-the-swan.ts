import type { PageTexts, StarterStory } from '../types';

// A true story told tenderly to the child, with Stretch the tall, shy giraffe:
// Hans Christian Andersen, a poor shoemaker's son in Denmark who loved his toy
// theater, followed his dream to Copenhagen and wrote The Ugly Duckling.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stretch is shy, {name}. So tall!',
  'A little house. Tap, tap, shoes.',
  'A toy theater! Puppets!',
  'Hans grows tall. Hans dreams.',
  'Off to the big city!',
  'Sing? Dance? Not yet, Hans.',
  'Kind helpers. Back to school!',
  'A pea! A duckling! A swan!',
  'Snip, snip! A paper surprise!',
  'Stand tall, {name}. Just right.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Stretch the giraffe feels too tall today. Come close, {name}. Here is a story.',
  'Long ago, a boy named Hans lived in a tiny house. His papa made shoes.',
  'Papa made Hans a toy theater. Hans made the puppets dance.',
  'Hans grew tall, with big feet. He dreamed of a real stage.',
  'At fourteen, Hans went all alone to the big city.',
  'He tried to sing and dance. Nobody picked him. He kept trying.',
  'Kind people helped Hans go to school. He wrote and wrote.',
  'He wrote fairy tales! In one, a lonely duckling becomes a swan.',
  'Hans told stories and cut paper. Snip, snip. Unfold. Surprise!',
  'Stretch lifts his head. You are just right too, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Stretch the giraffe is hiding behind a tree. He feels too tall today. Come close, {name}. Let’s tell him about a tall boy named Hans.',
  'Long ago, in a land called Denmark, Hans lived in a tiny house with one room. His papa was a shoemaker. Tap, tap, tap went the hammer.',
  'At night, Papa read stories aloud. And he built Hans a toy theater! Hans made puppets and sewed them tiny clothes from scraps.',
  'Hans grew very tall and thin, with big feet and a long nose. Other children did not always understand him. But oh, how he dreamed of the stage!',
  'When Hans was only fourteen, he packed a small bundle and set off, all by himself, for the great city of Copenhagen.',
  'Hans tried to be a singer. He tried to be a dancer. He tried to be an actor. Each time the answer was no. Life was hard for a while.',
  'Then kind people helped Hans go to school. He was much bigger than the other pupils! He kept on learning, and he kept on writing.',
  'One day Hans wrote fairy tales. The Princess and the Pea! And The Ugly Duckling, about a lonely little bird who grows into a beautiful swan.',
  'Hans loved to tell a story while he snipped at folded paper. At the end he opened it. Surprise! Swans, dancers and castles.',
  'Stretch lifts his long neck and smiles. The world still loves the tall boy’s stories. And you, {name}, are just right as you are.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Stretch the giraffe is hiding behind a tree, but his head sticks out of the top. He feels too tall and too different today. Come close, {name}. Let’s tell him about a tall boy named Hans, who felt that way too.',
  'About two hundred years ago, in a land called Denmark, Hans Christian Andersen lived in a tiny house with just one room. His papa was a shoemaker. Tap, tap, tap went the hammer, all day long.',
  'At night, Papa read stories aloud. And one day he built Hans a little toy theater! Hans made puppets, sewed them tiny clothes from scraps of cloth, and put on plays all by himself.',
  'Hans grew very tall and thin, with big feet and a long nose. Other children did not always understand the dreamy boy who talked to puppets. But oh, how he dreamed of a real stage with real lights!',
  'When Hans was only fourteen, he packed a small bundle, counted his few coins, and set off, all by himself, for the great city of Copenhagen. It was a long, bumpy ride in a coach. His heart beat fast.',
  'Hans tried to be a singer. He tried to be a dancer. He tried to be an actor. Each time the answer was, “No, thank you.” Life was hard for a while. But Hans would not give up his dream.',
  'Then kind people noticed how hard Hans tried. They helped him go to school. He sat in class with children much smaller than he was! He kept on learning, and he kept on writing.',
  'One day Hans began to write fairy tales. The Princess and the Pea was a tale he had heard as a little boy. The Ugly Duckling was all his own: a lonely little bird who grows into a beautiful swan.',
  'Hans loved to tell a story while he snipped at folded paper with a big pair of scissors. Nobody knew what it would be. At the end he opened it. Surprise! Swans, dancers, castles and hearts.',
  'Stretch lifts his long neck and smiles. Children all over the world still love the tall boy’s stories. Being different was the start of something wonderful. And you, {name}, are just right as you are.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Stretch the giraffe is hiding behind a tree, but his head sticks out of the top. He feels too tall and too different today, and he wishes he could fold himself small. Come close, {name}. Let’s tell him about a tall boy named Hans, who felt that way too.',
  'About two hundred years ago, in the town of Odense in a land called Denmark, Hans Christian Andersen lived in a tiny house with just one room. His papa was a shoemaker. Tap, tap, tap went the hammer, all day long. There was not much money, but there was plenty of love.',
  'At night, Papa read stories aloud, tales of flying carpets and far-off lands. And one day he built Hans a little toy theater! Hans made puppets, sewed them tiny clothes from scraps of cloth, and put on plays all by himself. It was his favorite thing in the world.',
  'Hans grew very tall and thin, with big feet and a long nose. Other children did not always understand the dreamy boy who talked to puppets and sang to himself. Sometimes he felt lonely. But oh, how he dreamed of a real stage with real lights!',
  'When Hans was only fourteen, he packed a small bundle, counted his few coins, and set off, all by himself, for the great city of Copenhagen. It was a long, bumpy ride in a coach. His heart beat fast. He did not know a single person there.',
  'Hans knocked on the doors of the grand theater. He tried to be a singer. He tried to be a dancer. He tried to be an actor. Each time the answer was, “No, thank you.” Life was hard for a while. But Hans would not give up his dream.',
  'Then kind people noticed how hard Hans tried. One of them, Mr. Collin, helped him go to school. Hans was seventeen, and he sat in class with children much smaller than he was! It was not easy. He kept on learning, and he kept on writing.',
  'When Hans was thirty, he began to write fairy tales. The Princess and the Pea was a tale he had heard as a little boy. The Ugly Duckling was all his own: a lonely little bird who grows into a beautiful swan. Hans said that story was a bit like his own life.',
  'Hans loved to tell a story while he snipped at folded paper with a big pair of scissors. Nobody knew what it would be. At the very end he opened it. Surprise! Swans, dancers, castles and hearts. He gave the paper cuttings away to the children who listened.',
  'Stretch lifts his long neck and smiles. Children all over the world still love the tall boy’s stories, and his birthday, April 2, is a special day for children’s books. Being different was the start of something wonderful. And you, {name}, are just right as you are.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Stretch the giraffe is hiding behind a tree, but his head sticks out of the top. He feels too tall and too different today, and he wishes he could fold himself small, like a paper fan. Come close, {name}. You have a kind voice. Let’s tell him about a tall boy named Hans, who felt that way too, and who grew up to make the whole world listen.',
  'About two hundred years ago, in the town of Odense in a land called Denmark, Hans Christian Andersen lived in a tiny house with just one room. His papa was a shoemaker, and his workbench stood by the window. Tap, tap, tap went the hammer, all day long. There was not much money, but there was plenty of love.',
  'At night, Papa read stories aloud, tales of flying carpets and far-off lands. And one day he built Hans a little toy theater! Hans made puppets, sewed them tiny clothes from scraps of cloth, and put on plays all by himself. He knew whole plays by heart. It was his favorite thing in the world, and you would have loved it too.',
  'Hans grew very tall and thin, with big feet and a long nose. Other children did not always understand the dreamy boy who talked to puppets and sang to himself. Sometimes he felt lonely, like the only one of his kind. But oh, how he dreamed of a real stage with real lights, far away in the capital city!',
  'When Hans was only fourteen, he packed a small bundle, counted his few coins, and set off, all by himself, for the great city of Copenhagen. It was a long, bumpy ride in a coach, and then a boat across the water. His heart beat fast. He did not know a single person there. He only knew what he wanted to be.',
  'Hans knocked on the doors of the grand Royal Theater. He tried to be a singer, but his voice changed. He tried to be a dancer, and that did not work out either. He tried to be an actor. Each time the answer was, “No, thank you.” Life was hard for a while. But Hans would not give up his dream.',
  'Then kind people noticed how hard Hans tried. One of them, Mr. Collin from the theater, helped him go to school. Hans was seventeen, and he sat in class with children much smaller than he was, his knees poking up above the desk! It was not easy. He kept on learning, and he kept on writing, poems and plays and stories.',
  'When Hans was thirty, he began to write fairy tales, in the plain, lively words that people use when they tell a story out loud. The Princess and the Pea was a tale he had heard as a little boy. The Ugly Duckling was all his own: a lonely little bird who grows into a beautiful swan. Hans said that story was a bit like his own life.',
  'Hans loved to tell a story while he snipped at folded paper with a big pair of scissors. Nobody knew what it would be. At the very end he stopped talking and opened it. Surprise! Swans, dancers, castles and hearts. He gave the paper cuttings away to the children who listened, and hundreds of them are still kept safe today.',
  'Stretch lifts his long neck and smiles down at you. Hans wrote more than a hundred and fifty fairy tales. Children all over the world still love them, and his birthday, April 2, is a special day for children’s books. Being different was the start of something wonderful. And you, {name}, are just right as you are.',
];

export default {
  id: 'the-tall-boy-and-the-swan',
  title: 'The Tall Boy and the Swan: The True Story of Hans Christian Andersen',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'To cheer up shy, too-tall Stretch the giraffe, {name} hears the true story of Hans Christian Andersen, the shoemaker’s son with a toy theater who followed his dream and wrote The Ugly Duckling.',
  lesson:
    'True facts: Hans Christian Andersen was a poor shoemaker’s son in Denmark who went to Copenhagen alone at fourteen, kept trying, and wrote fairy tales such as The Ugly Duckling and The Princess and the Pea; feeling different can be the start of something wonderful.',
  artStyle:
    'Tender, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Stretch is a very tall, shy giraffe with long eyelashes who starts each page half hidden (behind a tree, a curtain, a lamp post) and stands a little taller as the story goes on. The history pages show Denmark in the early 1800s in soft sea blues, warm reds and cream: a tiny yellow half-timbered house, a shoemaker’s bench by the window, a home-made toy theater with scrap-cloth puppets, a coach on a country road, the towers and copper roofs of Copenhagen, a schoolroom of small desks, white swans on a lake, and delicate white paper cuttings of swans, dancers, castles and hearts scattered like snowflakes. Hans is very tall and thin with a long nose, big feet and a gentle, hopeful face.',
  scenes: [
    'Stretch the giraffe trying to hide behind a small tree, his head and neck poking out of the top; the child reaching up a hand to him.',
    'A tiny yellow one-room house in an old Danish town; inside, a shoemaker tapping at his bench by the window while small Hans watches.',
    'Candlelight: Papa reading from a book while Hans works a home-made toy theater with scrap-cloth puppets.',
    'Tall, thin young Hans with big feet walking alone by a river, head full of a dreamy picture of a grand stage with lights.',
    'Fourteen-year-old Hans with a small bundle climbing into a coach, the road winding toward a far-off city of towers.',
    'Hans standing hopefully at the great doors of a grand theater, hat in hand; a doorman kindly shaking his head; Stretch peeking round a lamp post.',
    'A schoolroom of small desks: very tall Hans folded into one of them, knees up, writing carefully among much smaller children; a kind gentleman at the door.',
    'Hans at a writing desk; above him, a tower of mattresses with one green pea, and a small grey duckling looking at a white swan on a lake.',
    'Hans with a big pair of scissors unfolding a white paper cutting of swans and dancers to delighted children; cuttings float like snowflakes.',
    'Stretch standing at his full height, smiling, a white swan gliding on the lake beside him and a paper swan in the child’s hands.',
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
      ask: 'Hans made puppets for his toy theater. Which puppet would {name} make: a king or a dancer?',
      options: [
        {
          icon: '👑',
          label: 'A king',
          line: '“A king!” says {name}. Hans made kings too, with tiny robes of scrap cloth. And the years went by.',
        },
        {
          icon: '🩰',
          label: 'A dancer',
          line: '“A dancer!” says {name}. Hans made dancers too, with tiny skirts of scrap cloth. And the years went by.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Snip, snip! What would {name} cut out of folded paper: a swan or a castle?',
      options: [
        {
          icon: '🦢',
          label: 'A swan',
          line: '“A swan!” says {name}. Snip, snip, unfold! And look who is peeking out to see.',
        },
        {
          icon: '🏰',
          label: 'A castle',
          line: '“A castle!” says {name}. Snip, snip, unfold! And look who is peeking out to see.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['you-can-be', 'draw-your-way'],
} satisfies StarterStory;
