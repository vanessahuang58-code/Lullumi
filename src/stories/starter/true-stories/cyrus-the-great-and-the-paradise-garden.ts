import type { PageTexts, StarterStory } from '../types';

// A true story told by Opal the unicorn, who listens more than he fixes:
// how Cyrus the Great of Persia ruled the biggest empire the world had yet
// seen by letting people keep their own languages and ways, let faraway
// people go home, wrote it on a clay cylinder, and planted the garden that
// gave us the word "paradise."
//
// Facts checked against: The British Museum, "The Cyrus Cylinder"
// (https://www.britishmuseum.org/collection/object/W_1880-0617-1941);
// Britannica, "Cyrus II" (https://www.britannica.com/biography/Cyrus-II) and
// "Pasargadae"; UNESCO, "Pasargadae" (https://whc.unesco.org/en/list/1106/);
// Online Etymology Dictionary, "paradise". The shepherd childhood is a legend
// told by the Greek writer Herodotus, and the book says so. Left out: battles.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}. I’m Opal. Shh. Listen.',
  'A boy! Play king!',
  'A big, big land!',
  'Keep your songs!',
  'Go home! Hooray!',
  'Clay! Tiny writing!',
  'In a museum!',
  'A garden! Paradise!',
  'Still here!',
  'Be you. I listen.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}. I’m Opal. I like to listen more than I talk.',
  'Long ago in Persia, a boy named Cyrus played king with his friends.',
  'He grew up to be a real king of a very big land.',
  'He said, “Keep your own songs, words and ways.”',
  'He let faraway people go back home. Hooray!',
  'His words were written on a clay roll in tiny wedge writing.',
  'You can see the clay roll in a museum today!',
  'He made a garden so lovely, its name became our word “paradise.”',
  'His stone tomb is still standing, after 2,500 years!',
  'Be yourself. I’m listening, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. I can feel when friends are sad, and I like to listen more than I talk. Shh. Let’s listen to this story.',
  'About 2,550 years ago, in a land called Persia, a boy named Cyrus was born. An old story says that when the kids played kings and queens, they always picked him as king!',
  'Cyrus grew up to be a real king. His land grew bigger and bigger, until it was the biggest the world had ever seen.',
  'Lots of different people lived there, with different words, songs and beliefs. Cyrus said, “You may keep your own ways.”',
  'In the great city of Babylon, some people had been taken far from home. Cyrus said, “You may go home and rebuild.” Hooray!',
  'His words were written on a clay roll called the Cyrus Cylinder, in tiny wedge-shaped writing.',
  'Today the Cyrus Cylinder is in a museum in London. Some people call it one of the first promises of people’s rights.',
  'Cyrus built a garden with flowers, fruit trees and little streams. The Persian word for that garden became our word “paradise”!',
  'His tomb, a stone house on tall steps, still stands in Iran today. People still remember him as a kind king.',
  'Letting people be themselves is a kind of greatness, {name}. Come plant something in our paradise garden. I’ll listen to everything you say.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. When I trot down my rainbow, I can feel if a meadow is happy or sad, and I like to listen more than I talk. Shh. Let’s listen to this true story about a king who listened too.',
  'About 2,550 years ago, in a land called Persia, which is now Iran, a boy named Cyrus was born. An old story says that when the village kids played kings and queens, they always picked Cyrus to be the king!',
  'Cyrus grew up to be a real king. His kingdom grew bigger and bigger, until it stretched across many lands, the biggest empire the world had ever seen. People called him Cyrus the Great.',
  'Lots of different people lived in his empire, with different languages, songs, clothes and beliefs. Many kings made everyone do things their way. But Cyrus said, “You may keep your own ways.”',
  'In the great city of Babylon, there were people who had been taken far away from their homes long before. Cyrus said, “You may go home, and rebuild your temples.” Families packed up and set off, cheering!',
  'Cyrus’s words were written on a clay roll the size of a rugby ball, called the Cyrus Cylinder, in tiny wedge-shaped writing called cuneiform.',
  'Today the Cyrus Cylinder is kept in the British Museum in London. Some people call it one of the first promises of people’s rights, and a copy is shown at the United Nations.',
  'Cyrus built a palace with a beautiful walled garden full of flowers, fruit trees and little stone streams. The Persian word for a walled garden later became our word “paradise”!',
  'His tomb, a simple stone house on tall steps, still stands in Iran today, after more than 2,500 years. Even people from faraway lands wrote about what a wise and fair king he was.',
  'Letting people be themselves is a kind of greatness, {name}. Come on, let’s plant something in our own paradise garden. And I’ll listen to everything you say.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. When I trot down my rainbow, I can feel if a meadow is happy or sad, and I like to listen more than I talk. My friends say I’m a bit too quiet sometimes. Shh. Let’s listen to this true story, about a king who listened too.',
  'About 2,550 years ago, in a land called Persia, which is now Iran, a boy named Cyrus was born. An old story, written by a Greek storyteller, says that when the village kids played a game of kings and queens, they always picked Cyrus to be the king, because he was so fair.',
  'Cyrus grew up to be a real king. His kingdom grew bigger and bigger, until it stretched from the edge of Europe almost to India, the biggest empire the world had ever seen. People called him Cyrus the Great.',
  'Lots of different people lived in his empire, with different languages, songs, clothes, foods and beliefs. Many kings back then made everyone do things their way. But Cyrus said, “You may keep your own ways, your own gods and your own words.”',
  'In the great city of Babylon, there were people who had been taken far away from their homes many years before. Cyrus said, “You may go home, and rebuild your temples.” Families packed their bags and set off on the long road home, singing.',
  'Cyrus’s words were written on a clay roll about the size of a rugby ball, called the Cyrus Cylinder. The writing is tiny and wedge-shaped, called cuneiform, pressed into wet clay with a reed and then baked hard.',
  'Today the Cyrus Cylinder is kept in the British Museum in London. Some people call it one of the first promises of people’s rights in history, and a copy of it is on display at the United Nations in New York.',
  'Cyrus built a palace at a place called Pasargadae, with a beautiful walled garden full of flowers, fruit trees and little stone channels of running water. The old Persian word for a walled garden later became our English word “paradise”!',
  'His tomb, a simple stone house on six tall steps, still stands at Pasargadae today, after more than 2,500 years. Even writers from faraway Greece, who did not always like Persia, wrote about what a wise and fair king he was.',
  'Letting people be themselves is a kind of greatness, {name}. Cyrus knew it. Come on, let’s plant something in our own paradise garden. And while we dig, I’ll listen to everything you want to say.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}. I’m Opal the unicorn. When I trot down my rainbow, I can feel if a meadow is happy or sad, and I like to listen far more than I talk. My friends say I’m a bit too quiet sometimes, and Sparky says I’m “mysterious.” Shh. Let’s listen to this true story, about a king who was famous for listening too.',
  'About 2,550 years ago, in a land called Persia, which is now Iran, a boy named Cyrus was born. An old story, written down by a Greek storyteller named Herodotus, says that Cyrus grew up with a shepherd family, and that when the village kids played kings and queens, they always picked him to be king. Nobody knows if that’s true, but it’s a good story.',
  'Cyrus grew up to be a real king. His kingdom grew bigger and bigger, until it stretched from the edge of Europe almost all the way to India, the biggest empire the world had ever seen. People called him Cyrus the Great.',
  'Lots of different people lived in his huge empire, with different languages, songs, clothes, foods and beliefs. Many kings back then made everyone do things their way, or else. But Cyrus said, “You may keep your own ways, your own gods and your own words.” He wanted people to feel at home.',
  'In the great city of Babylon, there were people who had been taken far away from their homes many years before, like the Jewish people from Jerusalem. Cyrus said, “You may go home, and rebuild your temples.” Families packed their bags and set off on the long road home, singing.',
  'Cyrus’s words were written on a clay roll about the size of a rugby ball, called the Cyrus Cylinder. The writing is tiny and wedge-shaped, called cuneiform, pressed into wet clay with the tip of a reed and then baked hard, so it would last. And it did!',
  'Today the Cyrus Cylinder is kept in the British Museum in London. Some people call it one of the first promises of people’s rights in history, and a copy of it is on display at the United Nations in New York, where countries meet to work things out.',
  'Cyrus built a palace at a place called Pasargadae, with a beautiful walled garden full of roses, fruit trees and little stone channels of running water. The old Persian word for a walled garden, pairidaeza, travelled through Greek and Latin and became our English word “paradise”!',
  'His tomb, a simple stone house on six tall steps, still stands at Pasargadae today, after more than 2,500 years. Even writers from faraway Greece, who were often at odds with Persia, wrote about what a wise, fair and generous king he was.',
  'Letting people be themselves is a kind of greatness, {name}. Cyrus knew it, and I think the meadow knows it too. It feels happy right now. Come on, let’s plant something in our own paradise garden. And while we dig, I’ll listen to everything you want to say.',
];

export default {
  id: 'cyrus-the-great-and-the-paradise-garden',
  title: 'Cyrus the Great and the Paradise Garden',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Opal the unicorn, who listens more than he talks, tells the true story of Cyrus the Great of Persia, who let everyone in his giant empire keep their own ways, let faraway people go home, and planted a garden so lovely it gave us the word “paradise.” {name} writes on clay and plants the garden.',
  lesson:
    'True facts: Cyrus the Great founded the Persian Empire about 2,550 years ago, let peoples keep their customs and beliefs, let exiles in Babylon return home, and is remembered through the Cyrus Cylinder (British Museum) and his garden palace and tomb at Pasargadae; the Persian word for a walled garden became “paradise.” Letting people be themselves is a kind of greatness.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with an ancient Persian palette: turquoise tile, rose pink, pomegranate red, sandstone gold and cypress green, with little rosette borders. Opal is a white unicorn with a sunrise pink-gold mane and a softly glowing horn; he narrates quietly from the edge of each page, ears turned to listen. The history pages show Persia about 2,550 years ago: a hillside village where children crown a boy with a paper crown, King Cyrus in a simple robe and a tall crown greeting people in many kinds of clothing, a map of the huge empire, families with carts and donkeys setting off from Babylon’s blue-glazed gate toward home, a scribe pressing wedge writing into a clay cylinder, the cylinder in a museum case, a walled garden with water channels, cypress trees and roses, and the simple stone tomb on six steps. No battles.',
  scenes: [
    'Opal the unicorn coming down a rainbow into a quiet meadow, ears turned forward, listening; the child sitting cross-legged, waiting.',
    'A hillside village in old Persia; children playing kings and queens, putting a paper crown on young Cyrus’s head.',
    'King Cyrus in a simple robe and tall crown standing on a hill, a huge map of his empire unrolled before him.',
    'People from many lands in different clothes and hats, each holding a different instrument or book; Cyrus smiling and welcoming them all.',
    'Families with carts, donkeys and bundles setting off through Babylon’s blue tiled gate, singing on their way home; the child waving goodbye.',
    'A scribe pressing tiny wedge-shaped writing into a wet clay cylinder with a reed; the child holding a reed too.',
    'The Cyrus Cylinder in a glass case in a modern museum, families looking at it; a copy at a big round meeting table with flags.',
    'A walled Persian garden with straight stone water channels, cypress trees, roses and pomegranate trees; Cyrus walking in it.',
    'The simple stone tomb of Cyrus on six tall steps standing in a wide golden plain under a blue sky.',
    'Opal and the child planting a little garden of their own under a rainbow, the meadow glowing softly happy.',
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
      ask: 'If {name} could press one kind rule into the clay, what would it say: everyone may keep their own songs, or everyone may go home?',
      options: [
        {
          icon: '🎶',
          label: 'Keep your own songs',
          line: '{name} presses careful little wedges into the clay: everyone may keep their own songs.',
        },
        {
          icon: '🏠',
          label: 'Everyone may go home',
          line: '{name} presses careful little wedges into the clay: everyone may go home.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} plant in the paradise garden: a pomegranate tree, or a rose bush?',
      options: [
        {
          icon: '🌳',
          label: 'A pomegranate tree',
          line: '{name} plants a little pomegranate tree beside the water channel.',
        },
        {
          icon: '🌹',
          label: 'A rose bush',
          line: '{name} plants a sweet-smelling rose bush beside the water channel.',
        },
      ],
    },
  ],
  voice: 'tender-lyrical',
  touches: ['talks-to-reader', 'ask-why', 'feelings-strategy'],
} satisfies StarterStory;
