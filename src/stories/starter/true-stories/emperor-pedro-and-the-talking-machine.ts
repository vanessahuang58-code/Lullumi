import type { PageTexts, StarterStory } from '../types';

// A true story told by Sparky the dragon, who tells tangled tall tales and
// gets star hiccups: how Pedro II became emperor of Brazil at five, loved
// science, took some of Brazil's first photographs, and was one of the first
// people ever to hear a telephone talk.
//
// Facts checked against: Britannica, "Pedro II"
// (https://www.britannica.com/biography/Pedro-II); Smithsonian, "The 1876
// Centennial Exhibition" and the Bell telephone demonstration; Biblioteca
// Nacional do Brasil, Dom Pedro II photograph collection (UNESCO Memory of
// the World); Britannica, "Golden Law". Left out: his exile and losing his
// throne.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'PLOMP! Hi, {name}! Hic!',
  'A boy emperor! Five!',
  'Learn! Stars! Words!',
  'Click! A camera!',
  'A big, big beard!',
  'A big fair! A box!',
  'It talks!',
  'Ring, ring! Hello!',
  'Free! Everyone free!',
  'True is amazing, {name}! Hic!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'PLOMP! Hi, {name}! I’m Sparky the dragon. I tell tall tales. But this one is TRUE! Hic!',
  'Long ago in Brazil, a boy named Pedro became emperor. He was five!',
  'Pedro loved lessons: stars, numbers and lots of languages.',
  'At fourteen, he got one of the first cameras in Brazil. Click!',
  'He grew up, grew a big beard, and ruled Brazil for a long time.',
  'He went to a big fair in America. A man showed him a strange box.',
  'Pedro held it to his ear and shouted, “It talks!” It was a telephone!',
  'He put telephones in his palace. Ring, ring!',
  'Later, his daughter signed a law to free all enslaved people in Brazil.',
  'True stories can be amazing, {name}! Hic! Oops, star hiccups.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'PLOMP! In a puff of rainbow smoke, hello, {name}! I’m Sparky the dragon. I tell the BEST tall tales. But today’s story is TRUE. Totally! Hic!',
  'About 200 years ago in Brazil, a boy named Pedro became emperor. He was only five years old! Grown-ups helped him until he was older.',
  'Pedro loved his lessons. He studied stars, numbers, plants and lots of languages, and he read and read and read.',
  'When he was fourteen, Pedro got one of the very first cameras in Brazil. He took pictures and collected thousands of photos!',
  'Pedro grew up and grew a long, bushy beard. He was emperor of Brazil for almost fifty years. Did I tell you about the goat? No? Never mind!',
  'In 1876, Pedro traveled to a giant fair in America full of new inventions. A young inventor named Alexander Graham Bell showed him a strange new machine.',
  'Bell spoke into it from far across the room. Pedro held it to his ear and jumped: “My goodness, it talks!” It was a telephone!',
  'Pedro loved it so much that he put telephones in his palace, some of the very first in Brazil. Ring, ring!',
  'Pedro wanted slavery to end in Brazil. In 1888, his daughter, Princess Isabel, signed the law that set everyone free.',
  'So true stories can be just as amazing as tall tales, {name}! Maybe even more! Hic! Oops. Star hiccups.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'PLOMP! In a puff of rainbow smoke and glitter, hello, {name}! I’m Sparky the dragon, and I tell the BEST tall tales. Like the time I raced a comet. But today’s story is TRUE. Totally, really, honestly true! Hic!',
  'About 200 years ago in Brazil, a boy named Pedro became emperor. He was only five years old! Grown-up helpers ran the country until he turned fourteen.',
  'Pedro loved his lessons more than toys. He studied the stars, numbers, plants and lots of different languages, and he always had a book in his hands.',
  'When he was fourteen, Pedro got one of the very first cameras in Brazil. He loved taking pictures, and he collected thousands and thousands of photographs!',
  'Pedro grew up and grew a long, bushy beard. He was emperor of Brazil for almost fifty years, and he loved schools, museums and science. Did I ever tell you about the goat? No? Later!',
  'In 1876, Pedro traveled to a giant fair in Philadelphia, in America, full of amazing new inventions. A young inventor named Alexander Graham Bell showed him a strange new machine with a wire.',
  'Bell went to the far end of the room and spoke into it. Pedro held the other end to his ear, then jumped up in surprise: “My goodness, it talks!” It was one of the first telephones in the world!',
  'Pedro loved it so much that he put telephones in his palace, some of the very first in Brazil. He also became friends with famous scientists and writers all over the world.',
  'Pedro wanted slavery to end in Brazil, so that no one could be owned by anyone. In 1888, his daughter, Princess Isabel, signed the law that set everyone free.',
  'So true stories can be just as amazing as tall tales, {name}! Maybe even more! A talking box! A five-year-old emperor! Hic! Oops. Star hiccups. They happen when I’m excited.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'PLOMP! In a puff of rainbow smoke and glitter, hello, {name}! It’s me, Sparky the dragon, and I tell the BEST tall tales. Like the time I raced a comet and won by a whisker. But today’s story is TRUE. Totally, really, honestly, cross-my-scales true! Hic!',
  'About 200 years ago in Brazil, a boy named Pedro became emperor of the whole country. He was only five years old! Grown-up helpers ran things until he was fourteen, when he became emperor for real.',
  'Pedro loved his lessons even more than toys. He studied the stars, numbers, plants and lots of different languages, more than a dozen of them over his life. He always had a book in his hands, even at dinner.',
  'When he was fourteen, Pedro got one of the very first cameras ever brought to Brazil. He was one of the first photographers in the whole country, and he collected thousands and thousands of photographs. Today they are kept safe in a library.',
  'Pedro grew up and grew a long, bushy, very impressive beard. He was emperor of Brazil for almost fifty years, and he loved schools, museums, libraries and science. Did I ever tell you about the goat? No? It’s a long story. Later!',
  'In 1876, Pedro traveled all the way to a giant fair in Philadelphia, in America, full of amazing new inventions from around the world. There, a young inventor named Alexander Graham Bell showed him a strange new machine with a long wire.',
  'Bell went to the far end of the room and spoke into it. Pedro held the other end to his ear, listened, then jumped up in surprise and shouted, “My goodness, it talks!” It was one of the very first telephones in the world, and people everywhere heard about the emperor’s amazement.',
  'Pedro loved the telephone so much that he put some in his palace, among the very first in Brazil. He also became friends with famous scientists and writers all over the world, like Louis Pasteur and Victor Hugo, and wrote them letters.',
  'Pedro wanted slavery to end in Brazil, so that no person could ever be owned by another. In 1888, while he was away, his daughter, Princess Isabel, signed the Golden Law, which set everyone free.',
  'So true stories can be just as amazing as tall tales, {name}! Maybe even more! A talking box! A five-year-old emperor! A whole library of old photographs! Hic! Oops. Star hiccups. They always happen when I’m excited.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'PLOMP! In a puff of rainbow smoke and a shower of glitter, hello, {name}! It’s me, Sparky the dragon, and I tell the BEST tall tales. Like the time I raced a comet and won by a whisker, or the time I taught a cloud to juggle. But today’s story is TRUE. Totally, really, honestly, cross-my-scales true! Hic!',
  'About 200 years ago in Brazil, a boy named Pedro became emperor of the whole enormous country. He was only five years old! Imagine being emperor when you still need help tying your shoes. Grown-up helpers ran things until he was fourteen, when he became emperor for real.',
  'Pedro loved his lessons even more than toys. He studied the stars, numbers, plants, rocks and lots of different languages, more than a dozen of them over his life, including Hebrew, Arabic and Sanskrit. He always had a book in his hands, even, people say, at the dinner table.',
  'When he was fourteen, Pedro got one of the very first cameras ever brought to Brazil, just a year after photography was invented. He became one of the first photographers in the whole country, and he collected tens of thousands of photographs. Today, his collection is kept safe in Brazil’s national library.',
  'Pedro grew up and grew a long, bushy, very impressive beard. He was emperor of Brazil for almost fifty years, and he loved schools, museums, libraries and science so much that people called him a scholar on a throne. Did I ever tell you about the goat? No? It’s a long story. Involves a hat. Later!',
  'In 1876, Pedro traveled all the way to a giant fair in Philadelphia, in America, to celebrate the country’s hundredth birthday. It was full of amazing new inventions from around the world. There, a young inventor named Alexander Graham Bell showed him a strange new machine with a long wire.',
  'Bell went to the far end of the room and spoke into it. Pedro held the other end to his ear, listened carefully, then jumped up in surprise and cried, “My goodness, it talks!” It was one of the very first telephones in the world, and newspapers everywhere told the story of the amazed emperor.',
  'Pedro loved the telephone so much that he soon had some put in his palace, among the very first in Brazil. He also became friends with famous scientists and writers all over the world, like Louis Pasteur and Victor Hugo, and wrote them long letters full of questions.',
  'Pedro wanted slavery to end in Brazil, so that no person could ever again be owned by another. In 1888, while he was away in Europe, his daughter, Princess Isabel, signed the Golden Law, which set everyone free. Brazil was the last country in the Americas to end slavery, and people danced in the streets.',
  'So true stories can be just as amazing as tall tales, {name}! Maybe even more! A talking box! A five-year-old emperor! A whole library full of old photographs! I don’t even need to make anything up. Hic! Oops. Star hiccups. They always happen when I’m excited. And I am VERY excited.',
];

export default {
  id: 'emperor-pedro-and-the-talking-machine',
  title: 'Emperor Pedro and the Talking Machine',
  mood: 'daytime',
  genre: 'trueLeaders',
  blurb:
    'Sparky the dragon usually tells tall tales, but this one’s true: Pedro II became emperor of Brazil at five, took some of Brazil’s first photographs, and was one of the first people ever to hear a telephone talk. {name} snaps a photo and speaks into the very first phone.',
  lesson:
    'True facts: Pedro II (1825-1891) became emperor of Brazil at 5 and ruled for almost 50 years, studied many languages and sciences, was one of Brazil’s first photographers, heard Bell’s telephone at the 1876 Philadelphia fair and exclaimed that it talked, and supported ending slavery, which his daughter Isabel signed into law in 1888. True stories can be as amazing as tall tales.',
  artStyle:
    'Warm, gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a Brazilian palette: rainforest green, parrot yellow, ocean blue, coffee brown and white colonial plaster. Sparky is a round green dragon with iridescent wings, a crooked grin and a little backpack; he arrives in puffs of rainbow smoke and glitter, and little stars pop out when he hiccups. He narrates from the corner of each page. The history pages show Brazil and America about 200 to 135 years ago: a five-year-old emperor in a tiny crown and cape on a big throne, a boy at a desk piled with books and star charts, an old wooden box camera on a tripod, Pedro grown up with a big bushy beard, the busy 1876 fair hall in Philadelphia full of machines, young Alexander Graham Bell with an early telephone, Pedro jumping up in surprise, a palace with a wall telephone, and joyful crowds in Rio de Janeiro in 1888.',
  scenes: [
    'Sparky the dragon landing PLOMP in a puff of rainbow smoke and glitter, a few little stars popping from a hiccup; the child laughing.',
    'A five-year-old boy emperor in a tiny crown and a big cape on an enormous throne in Rio de Janeiro, legs swinging; grown-ups bowing.',
    'Young Pedro at a desk piled with books, star charts, a globe and a pressed flower, reading with a candle; Sparky reading upside down.',
    'Teenage Pedro peering into an old wooden box camera on a tripod, a parrot posing on a chair; the child under the camera cloth.',
    'Pedro grown up with a long bushy beard, visiting a school full of children; Sparky trying on a fake beard.',
    'A giant fair hall in Philadelphia in 1876 full of steam engines and inventions; young Alexander Graham Bell showing Pedro a strange box with a wire.',
    'Pedro jumping up in surprise with an early telephone at his ear, eyes wide, beard flying; Bell speaking at the far end of the room; crowd gasping.',
    'A palace room with an early wooden wall telephone; Pedro chatting into it; a stack of letters from scientists on his desk.',
    'Joyful crowds dancing in the streets of Rio de Janeiro in 1888, flowers and flags in the air; Princess Isabel smiling with a pen and a scroll.',
    'Sparky and the child sitting on a hill above Rio at sunset, Sparky hiccuping a little shower of stars, both grinning.',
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
      ask: 'Pedro lets {name} take a picture with his brand-new camera! What should it be of: the palace parrot, or Sparky doing a silly pose?',
      options: [
        {
          icon: '🦜',
          label: 'The palace parrot',
          line: '{name} takes a picture of the palace parrot. Hold still... click! The parrot winks.',
        },
        {
          icon: '🐉',
          label: 'Sparky’s silly pose',
          line: '{name} takes a picture of Sparky doing a silly pose. Hold still... click! Hic!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Bell lets {name} try the telephone too! What should {name} say into it: “Hello, emperor!” or “Can you hear me?”',
      options: [
        {
          icon: '👑',
          label: '“Hello, emperor!”',
          line: '“Hello, emperor!” says {name} into the telephone, and Pedro laughs and waves from across the room.',
        },
        {
          icon: '📞',
          label: '“Can you hear me?”',
          line: '“Can you hear me?” says {name} into the telephone, and Pedro shouts back, “Yes! Yes, I can!”',
        },
      ],
    },
  ],
  voice: 'wry-first-person',
  touches: ['talks-to-reader', 'ask-why', 'shout-along'],
} satisfies StarterStory;
