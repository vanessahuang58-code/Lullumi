import type { PageTexts, StarterStory } from '../types';

// A true book about ancient Mesopotamia told by Rascal the raccoon, a
// tinkerer whose gadgets keep breaking: the land between two rivers where
// people built the first cities, invented writing on clay, used some of the
// first wheels, counted in sixties, built ziggurats, told the story of
// Gilgamesh, and wrote the oldest known complaint letter.
//
// Facts checked against: The British Museum, "Mesopotamia" and the Ea-nasir
// complaint tablet (https://www.britishmuseum.org/collection/object/W_1953-0411-71);
// Britannica, "Mesopotamia," "cuneiform," "wheel" and "Uruk"; Smithsonian
// Magazine on Sumerian school tablets. Left out: wars and empires.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! I’m Rascal. Oops, broke!',
  'Two rivers! A city!',
  'Press! Press! Writing!',
  'School! Clay homework!',
  'A wheel! Roll, roll!',
  'Count! Sixty!',
  'A step mountain!',
  'A big, old story!',
  'Grumble! A cross letter!',
  'It rolls! Yay!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! I’m Rascal. I build gadgets, but my new wheel keeps breaking!',
  'Long ago, people built the first big cities between two rivers.',
  'They pressed little marks into soft clay. That was the first writing!',
  'Kids went to school and practiced writing on clay. Some mistakes are still there!',
  'They made some of the first wheels, for pots and for carts!',
  'They counted in sixties. That’s why an hour has sixty minutes!',
  'They built giant step-shaped temples called ziggurats.',
  'They wrote one of the oldest stories in the world, about a king named Gilgamesh.',
  'A man wrote a cross letter about bad copper. It’s the oldest complaint ever found!',
  'Writing, wheels, minutes... and look, my wheel rolls now, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon. I’m building a wagon, but my wheel keeps wobbling off. Grr! Let’s find out who made the very first wheels.',
  'About 5,500 years ago, in a land between two rivers, now called Iraq, people built some of the first big cities in the world. One city, Uruk, had thousands of people!',
  'Farmers grew barley and kept sheep. To keep track of them, people pressed little wedge-shaped marks into soft clay. That became the first writing, called cuneiform!',
  'Kids went to school in “tablet houses” and practiced writing on clay. We have found their practice tablets, mistakes and all!',
  'Mesopotamians made some of the first wheels: spinning potter’s wheels for making pots, and solid wooden wheels for carts!',
  'They loved counting in sixties. That’s why there are sixty seconds in a minute and sixty minutes in an hour today!',
  'They built giant temples shaped like stepped mountains, called ziggurats, out of millions of mud bricks.',
  'They wrote one of the oldest stories in the world, about a king named Gilgamesh who went looking for a magic plant.',
  'About 3,750 years ago, a man named Nanni wrote a very cross letter on clay. His copper was bad! It’s the oldest complaint letter ever found.',
  'Writing, wheels, minutes and grumpy letters, all from long ago. And look, {name}, I fixed my wheel. It rolls!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. Right now I’m building a wagon, but my wheel keeps wobbling off. GRR! So let’s go and meet the people who made some of the very first wheels.',
  'About 5,500 years ago, in a land between two big rivers, the Tigris and the Euphrates, people built some of the first big cities in the world. The land is called Mesopotamia, which means “between the rivers.” Today it’s mostly in Iraq.',
  'Farmers grew barley and kept sheep and goats. To keep track of everything, people pressed little wedge-shaped marks into soft clay with a cut reed. At first they were just counting, but it grew into the first writing, called cuneiform!',
  'Kids went to school in “tablet houses,” where they copied signs onto clay tablets over and over. Archaeologists have found their practice tablets, with wobbly letters and mistakes still in them!',
  'Mesopotamians used some of the first wheels in the world: spinning potter’s wheels for shaping clay pots, and solid wooden wheels for carts pulled by donkeys!',
  'They loved counting in sixties, because sixty can be shared out in lots of ways. That’s why there are sixty seconds in a minute and sixty minutes in an hour, even today!',
  'In the middle of their cities, they built giant temples shaped like stepped mountains, called ziggurats, out of millions and millions of mud bricks.',
  'They also wrote down one of the oldest stories in the world, the story of Gilgamesh, a king who traveled far and wide, met a wild friend, and went looking for a magic plant.',
  'About 3,750 years ago, a man named Nanni wrote a very grumpy letter on clay to a trader named Ea-nasir. “Your copper is no good!” It’s the oldest complaint letter ever found, and you can see it in a museum in London.',
  'Writing, wheels, minutes and even grumpy letters, all from long, long ago. And look, {name}! I gave my wheel a stronger middle, like the old cart makers did. It rolls!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. Right now I’m building a wagon for snacks, but my wheel keeps wobbling off and rolling under the couch. GRR! So let’s go and meet the people who made some of the very first wheels. Maybe they have tips.',
  'About 5,500 years ago, in a land between two big rivers, the Tigris and the Euphrates, people built some of the first big cities in the world. The land is called Mesopotamia, which means “between the rivers” in Greek. Today it’s mostly in Iraq. One city, Uruk, may have had more than 40,000 people!',
  'Farmers grew barley and kept sheep and goats. To keep track of who owned what, people pressed little wedge-shaped marks into soft clay with the cut end of a reed. At first they were just counting sheep and sacks, but over hundreds of years it grew into the first writing, called cuneiform, which means “wedge-shaped.”',
  'Kids went to school in “tablet houses,” where a teacher made them copy signs onto clay tablets over and over, and they could smooth the clay to start again. Archaeologists have found their practice tablets, with wobbly letters and mistakes still in them!',
  'Mesopotamians used some of the first wheels in the world: spinning potter’s wheels for shaping round clay pots, and then solid wooden wheels for carts pulled by donkeys. A wheel needs a strong, steady middle, called an axle, to roll straight. Aha!',
  'They loved counting in sixties, because sixty can be shared out evenly in lots of ways: in halves, thirds, quarters, fifths and sixths. That’s why there are sixty seconds in a minute, sixty minutes in an hour, and 360 degrees in a circle, even today!',
  'In the middle of their cities, they built giant temples shaped like stepped mountains, called ziggurats, out of millions and millions of mud bricks. People climbed long staircases to the top.',
  'They also wrote down one of the oldest great stories in the world, the story of Gilgamesh, a proud king who traveled far and wide, made friends with a wild man named Enkidu, and went looking for a magic plant.',
  'About 3,750 years ago, a man named Nanni wrote a very grumpy letter on clay to a trader named Ea-nasir. “You sold me bad copper! And you were rude to my servant!” It’s the oldest complaint letter ever found, and you can see it in the British Museum in London.',
  'Writing, wheels, minutes, circles and even grumpy letters, all from long, long ago. And look, {name}! I gave my wheel a stronger axle in the middle, just like the old cart makers did. It rolls! Straight! No couch!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! I’m Rascal the raccoon, inventor of many gadgets, most of them broken. Right now I’m building a wagon for carrying snacks, but my wheel keeps wobbling off and rolling under the couch, where it is very dusty and I have to fish it out with a spoon. GRR! So let’s go and meet the people who made some of the very first wheels. Maybe they have tips.',
  'About 5,500 years ago, in a flat land between two big rivers, the Tigris and the Euphrates, people built some of the first big cities in the world. The land is called Mesopotamia, which means “between the rivers” in Greek. Today it’s mostly in Iraq. One city, Uruk, may have had more than 40,000 people, which was enormous back then!',
  'Farmers grew barley and kept sheep and goats. To keep track of who owned what and who owed what, people pressed little wedge-shaped marks into soft clay with the cut end of a reed. At first they were just counting sheep and sacks of grain, but over hundreds of years it grew into the first full writing, called cuneiform, which means “wedge-shaped.”',
  'Kids went to school in “tablet houses,” where a teacher made them copy signs onto clay tablets over and over, and they could smooth the clay flat to start again. Archaeologists have found their practice tablets, with wobbly letters and mistakes still in them, and even one story about a student who gets in trouble for messy work!',
  'Mesopotamians used some of the first wheels in the world: spinning potter’s wheels for shaping round clay pots, and then solid wooden wheels for carts pulled by donkeys. Here’s the secret: a wheel needs a strong, steady rod through its middle, called an axle, to roll straight. Aha! That’s what my wagon is missing!',
  'They loved counting in sixties, because sixty can be shared out evenly in lots of ways: in halves, thirds, quarters, fifths, sixths, tenths and twelfths. That’s why there are sixty seconds in a minute, sixty minutes in an hour, and 360 degrees in a circle, even today, thousands of years later!',
  'In the middle of their cities, they built giant temples shaped like stepped mountains, called ziggurats, out of millions and millions of mud bricks baked in the sun. People climbed long staircases to the top, closer to the sky.',
  'They also wrote down one of the oldest great stories in the world, the story of Gilgamesh, a proud king who traveled to the ends of the earth, made friends with a wild man named Enkidu, and went looking for a magic plant that would keep him young forever.',
  'About 3,750 years ago, a man named Nanni pressed a very grumpy letter into clay and sent it to a trader named Ea-nasir. “You sold me bad copper! And you were rude to my servant! Give me my money back!” It’s the oldest complaint letter ever found, and you can see it in the British Museum in London. Some things never change.',
  'Writing, wheels, minutes, circles and even grumpy letters, all from long, long ago. And look, {name}! I gave my wheel a strong axle in the middle, just like the old cart makers did. It rolls! Straight! No couch! I should write that down. On clay, maybe.',
];

export default {
  id: 'mesopotamia-where-writing-began',
  title: 'Mesopotamia: Where Writing Began',
  mood: 'daytime',
  genre: 'ancientWorlds',
  blurb:
    'Rascal the raccoon’s wagon wheel keeps wobbling off, so he visits the land between two rivers, where people built the first cities, invented writing on clay, used some of the first wheels, counted in sixties and wrote the oldest complaint letter ever found. {name} writes on clay and helps fix the wheel.',
  lesson:
    'True facts: Mesopotamia (mostly modern Iraq), between the Tigris and Euphrates, had some of the first cities like Uruk about 5,500 years ago, invented cuneiform writing on clay, used early potter’s and cart wheels, counted in sixties (hence 60 minutes), built ziggurats, wrote the Epic of Gilgamesh, and left the oldest known complaint letter (Nanni to Ea-nasir).',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Mesopotamian palette: mud-brick tan, river blue, date-palm green, clay red and sunny gold, with little cuneiform-wedge borders. Rascal is a grey raccoon with a black mask, a tool belt and a backpack of junk gadgets; his striped tail puffs up when he is frustrated, and he pulls a wobbly wagon. The pages show Mesopotamia about 5,500 to 3,750 years ago: two wide rivers with reed boats and palm trees, the walled city of Uruk, farmers with barley and sheep, a scribe pressing wedge marks into clay with a reed, children at school with clay tablets, a potter at a spinning wheel and a donkey cart with solid wheels, a giant stepped ziggurat, a storyteller telling Gilgamesh by a fire, and a grumpy man pressing a letter into clay. Peaceful.',
  scenes: [
    'Rascal the raccoon pulling a wagon whose wheel has just wobbled off and is rolling away, tail puffed up; the child chasing the wheel.',
    'Two wide rivers with reed boats and date palms, and the mud-brick walls of the busy city of Uruk.',
    'A scribe pressing little wedge marks into a soft clay tablet with a reed, a sheep and a sack of barley beside him; the child trying too.',
    'Children sitting on benches in a “tablet house” school, copying signs onto clay tablets, one rubbing out a mistake; a teacher pointing.',
    'A potter spinning a clay pot on a wheel, and a donkey pulling a cart with solid wooden wheels; Rascal studying the axle closely.',
    'A sundial-style clock face split into sixty little marks, and a Mesopotamian counting on his fingers in a clever way.',
    'A giant stepped ziggurat of mud bricks with long staircases, people climbing it at sunset.',
    'A storyteller by a fire telling the story of Gilgamesh, pictures of a king, a wild man and a magic plant floating in the smoke.',
    'A very grumpy man pressing an angry letter into clay, a lump of bad copper on the table; the letter in a museum case today.',
    'Rascal and the child pulling the fixed wagon, its wheel rolling straight on a strong axle, snacks bouncing happily inside.',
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
      ask: 'The teacher hands {name} a soft clay tablet. What should {name} press into it: a name, or a picture of a sheep?',
      options: [
        {
          icon: '✍️',
          label: 'A name',
          line: '{name} presses little wedges into the clay to spell a name. Tap, tap, tap!',
        },
        {
          icon: '🐑',
          label: 'A sheep',
          line: '{name} presses a little sheep into the clay. Baa! The teacher smiles.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'If {name} lived in Mesopotamia, what would {name} build next: a cart with wheels, or a reed boat for the river?',
      options: [
        {
          icon: '🛞',
          label: 'A cart',
          line: '“A cart with wheels!” says {name}. Rascal’s eyes light up.',
        },
        {
          icon: '🛶',
          label: 'A reed boat',
          line: '“A reed boat!” says {name}. Rascal’s eyes light up. Boats don’t need wheels!',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'oops-to-wow', 'ask-why'],
} satisfies StarterStory;
