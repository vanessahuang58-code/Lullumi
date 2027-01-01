import type { PageTexts, StarterStory } from '../types';

// The true story of J. R. R. Tolkien, told as Merlin the eagle's step-by-step
// plan for making a whole world: made-up languages, Father Christmas letters,
// and the blank exam page where "The Hobbit" began. Merlin's bossy steps keep
// turning out wrong.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Merlin has a plan, {name}!',
  'A boy who loves words.',
  'Make up new words!',
  'A professor on a bike.',
  'Letters from Father Christmas!',
  'Bedtime stories for four.',
  'A blank page! Scribble!',
  'Draw a map. What next?',
  'A boy reads it. “Good!”',
  'Your turn, {name}! A blank page!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Merlin opens the Big Book of Plans. “{name}, let’s make a whole world!”',
  'Step one: love words. A boy named Ronald loved words.',
  'Step two: make up words. Ronald made up whole languages!',
  'Step three: grow up. Ronald became a professor on a bicycle.',
  'Step four: write letters. His children got letters from Father Christmas!',
  'Step five: tell bedtime stories. Ronald told lots and lots.',
  'Step six: find a blank page. Ronald wrote one funny sentence.',
  'Step seven: find out what happens. He wrote more and drew maps.',
  'Step eight: ask a kid. A boy of ten said, “Good!”',
  'Last step, {name}: get a blank page. A world can start there!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Merlin the eagle fixes his wizard hat and opens the Big Book of Plans. “Today, {name}, we learn how to make a whole world. Follow my steps exactly!”',
  '“Step one: love words.” Long ago in England, a boy named Ronald Tolkien loved words. His mother taught him to read when he was very small.',
  '“Step two: make up your own words.” Ronald and his cousins made up secret languages for fun. One was made of animal names!',
  '“Step three: grow up, but keep playing.” Ronald became a professor of very old words. He rode a bicycle and still made up languages.',
  '“Step four: write letters.” Every Christmas, his children got a letter from Father Christmas, with shaky writing and pictures. Ronald made them all!',
  '“Step five: tell bedtime stories.” Ronald had four children. He told them story after story. “No yawning!” says Merlin, yawning.',
  '“Step six: find a blank page.” One day Ronald was marking school tests. One page was empty. He wrote a sentence on it, about a hobbit!',
  '“Step seven: find out what happens.” What was a hobbit? Ronald did not know yet! So he wrote the story and drew the maps.',
  '“Step eight: ask a kid.” A book maker gave the story to his son, who was ten. The boy said children would love it.',
  '“Last step, {name}: your turn.” Merlin tears a blank page out of the Big Book. A whole world can start with one sentence.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Merlin the eagle straightens his wizard hat and opens the Big Book of Plans. “Today, {name}, we learn how to make a whole world. There are steps. Follow them exactly, please. No skipping!”',
  '“Step one: love words.” Long ago in England, a boy named Ronald Tolkien loved words more than sweets. His mother taught him to read when he was very small, and he loved stories about dragons best.',
  '“Step two: make up your own words. Sensible ones!” says Merlin. Ronald and his cousins made up secret languages for fun. One was built from animal names. Another was called “New Nonsense.” Not sensible at all!',
  '“Step three: grow up and stop playing.” Oops. Ronald grew up to be a professor of very old words at Oxford. He rode a bicycle to work. And he never stopped making up languages. Merlin crosses that step out.',
  '“Step four: write letters, in neat handwriting.” Every Christmas, Ronald’s children got a letter from Father Christmas, with pictures and a North Pole stamp. The writing was wobbly and shaky. Ronald made it that way on purpose!',
  '“Step five: tell bedtime stories. No yawning!” says Merlin, yawning. Ronald had four children, and he told them story after story that he made up himself.',
  '“Step six: never scribble on school tests.” Oh dear. One summer day, Ronald was marking a tall pile of tests. One page was blank. On it he wrote a sentence about a hole in the ground and a creature called a hobbit.',
  '“Step seven: always know the ending first.” But Ronald did not even know what a hobbit was! So he wrote the story to find out. He drew the maps and pictures himself.',
  '“Step eight: ask a grown-up expert.” The book maker asked his son Rayner instead, who was ten. Rayner read the story and said children would love it. He was right! The book was “The Hobbit.”',
  'Merlin looks at all his crossed-out steps. “Hm. New plan, {name}.” Merlin tears a blank page out of the Big Book. “Last step: your turn. A whole world can start with one sentence.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Merlin the eagle straightens his wizard hat and opens the Big Book of Plans with a thump. “Today, {name}, we learn how to make a whole world, with maps and languages and everything. There are steps. Follow them exactly, please. No skipping, and no giggling!”',
  '“Step one: love words.” More than a hundred years ago in England, a boy named Ronald Tolkien loved words more than sweets. His mother taught him to read when he was very small. At about seven, he wrote a story about a dragon, and he wondered why “green great dragon” sounded wrong but “great green dragon” sounded right.',
  '“Step two: make up your own words. Sensible ones!” says Merlin. Ronald and his cousins made up secret languages for fun. One, called Animalic, was built from animal names. The next was called Nevbosh, which meant “New Nonsense.” Not sensible at all! Merlin frowns at the Big Book.',
  '“Step three: grow up and stop playing.” Oops. Ronald grew up to be a professor at Oxford, where he taught very old words and very old stories. He rode a bicycle to work. And at home he never stopped making up languages. He called it his secret hobby. Merlin crosses that step out.',
  '“Step four: write letters, in neat handwriting.” Every Christmas for more than twenty years, Ronald’s children got a letter from Father Christmas, with painted pictures and a North Pole stamp. The handwriting was wobbly and shaky, because Father Christmas was so very old. Ronald made every bit of it himself!',
  '“Step five: tell bedtime stories. No yawning!” says Merlin, yawning. Ronald had four children: John, Michael, Christopher and Priscilla. He told them story after story that he made up himself, and they told him when he got a detail wrong.',
  '“Step six: never scribble on school tests.” Oh dear. One summer day, Ronald was marking a tall, boring pile of tests. One student had left a page blank. Hooray! On it Ronald wrote a sentence about a hole in the ground and a creature called a hobbit.',
  '“Step seven: always know the ending first.” But Ronald did not even know what a hobbit was! He said the word just popped into his head. So he wrote the story to find out, and told it to his children. He drew the maps and many of the pictures himself.',
  '“Step eight: ask a grown-up expert.” The book maker asked his son Rayner instead, who was ten, and paid him one shilling for his report. Rayner wrote that children would love the story. He was right! In 1937 it became a book called “The Hobbit,” and it has been read ever since.',
  'Merlin looks at all his crossed-out steps. “Hm. New plan, {name}.” Merlin tears a clean blank page out of the Big Book and holds it out with one wing. “Last step: your turn. Play with words. Draw a map. A whole world can start with one sentence on one empty page.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Merlin the eagle straightens his wizard hat and opens the Big Book of Plans with a thump that makes the dust fly. “Today, {name}, we learn how to make a whole world, with maps and mountains and languages and everything. A real man did it, so I have written down his steps. Follow them exactly, please. No skipping, no giggling, and absolutely no doodling in the margins!”',
  '“Step one: love words.” More than a hundred years ago in England, a boy named Ronald Tolkien loved words more than sweets. His mother taught him to read when he was very small, and she taught him to love trees and drawing too. At about seven, he wrote a story about a dragon, and he puzzled over why “green great dragon” sounded wrong but “great green dragon” sounded right. He wondered about it for years!',
  '“Step two: make up your own words. Sensible ones!” says Merlin. Ronald and his cousins made up secret languages for fun. One, called Animalic, was built from the names of animals and birds. The next was called Nevbosh, which meant “New Nonsense,” and they wrote silly rhymes in it. Not sensible at all! Merlin frowns at the Big Book and taps it with his beak.',
  '“Step three: grow up and stop playing.” Oops. Ronald grew up to be a professor at Oxford, where he taught very old words and very old stories about heroes and dragons. He rode a bicycle to work. And at home, late at night, he never stopped making up languages, with their own sounds and their own alphabets. He called it his secret hobby. Merlin sighs and crosses that step out.',
  '“Step four: write letters, in neat handwriting.” Every Christmas for more than twenty years, Ronald’s children got a letter from Father Christmas, with painted pictures and a North Pole stamp. The letters told of mishaps at the North Pole, often caused by a clumsy polar bear helper. The handwriting was wobbly and shaky, because Father Christmas was so very old and cold. Ronald made every bit of it himself!',
  '“Step five: tell bedtime stories. No yawning!” says Merlin, yawning so wide his hat slips. Ronald had four children: John, Michael, Christopher and Priscilla. He told them story after story that he made up himself. They listened very carefully, and they told him at once if he changed the color of a door or got some other detail wrong.',
  '“Step six: never scribble on school tests.” Oh dear. One warm summer day, around 1930, Ronald was marking a tall, boring pile of tests. Then he found that one student had left a whole page blank. Hooray, nothing to mark! On that empty page Ronald wrote a sentence about a hole in the ground and a creature called a hobbit. Then he sat and looked at it.',
  '“Step seven: always know the ending first.” But Ronald did not even know what a hobbit was! He said the word just popped into his head. So he wrote the story to find out, a bit at a time, and told it to his children. He drew the maps and many of the pictures himself, because a made-up world needs a map to keep the mountains in the right place.',
  '“Step eight: ask a grown-up expert.” The book maker asked his son Rayner instead, who was ten, and paid him one shilling for his report. Rayner wrote that the story should please children between five and nine. He was right, and older readers loved it too! In 1937 it became a book called “The Hobbit.” Later Ronald wrote a much longer story, “The Lord of the Rings,” for the same world.',
  'Merlin looks at all his crossed-out steps. Nearly every one is wrong! “Hm. New plan, {name}.” Merlin tears a clean blank page out of the Big Book and holds it out with one wing. “Last step: your turn. Play with words. Make up a silly one. Draw a map. A whole world can start with one sentence on one empty page, even if you don’t know yet what it means.”',
];

export default {
  id: 'the-blank-page',
  title: 'The Blank Page: The True Story of J. R. R. Tolkien',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Merlin the eagle has a bossy step-by-step plan for making a whole world and reads it to {name}, but the true life of J. R. R. Tolkien keeps proving the steps wrong: made-up languages, Father Christmas letters and one blank page.',
  lesson:
    'True facts: J. R. R. Tolkien invented languages for fun from childhood, wrote his children illustrated letters from Father Christmas for more than twenty years, and began “The Hobbit” by writing one sentence on a blank exam page. Playing with words, and starting before you know the ending, can grow into a whole world.',
  artStyle:
    'Cozy history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Merlin is a brown eagle in a slightly too big blue wizard hat, holding the enormous Big Book of Plans; on each page a numbered step from his book is shown as a paper slip, later ones crossed out. The history scenes show England from the 1890s to the 1930s in warm browns, greens and candle-yellows: a village with a mill and big trees, children whispering in a garden, an Oxford street with stone towers and a professor in a tweed jacket on a bicycle, a study with a pipe rack, books and piles of exam papers, hand-painted envelopes and maps. Do not draw hobbits, wizards, dragons from the books or any character or place from Tolkien’s published stories or their films; show only the real people, the handwriting, blank pages and hand-drawn maps of plain mountains and rivers.',
  scenes: [
    'Merlin the eagle in his blue wizard hat thumping open the huge Big Book of Plans in front of the child, a quill behind his ear.',
    'A small boy in 1890s England reading under a big tree near a village mill, his mother beside him with a book.',
    'Three children whispering in a garden, passing a note covered in made-up words; Merlin frowning at his Big Book in the corner.',
    'A professor in a tweed jacket riding a bicycle past the stone towers of Oxford, books in the basket; Merlin crossing out a step.',
    'A hand-painted envelope with a home-made North Pole stamp and wobbly handwriting, lying by a fireplace with stockings; four children’s hands reaching for it.',
    'A cozy study at bedtime: the father in an armchair telling a story with his hands, four children in pajamas listening on the rug; Merlin yawning.',
    'A desk piled high with exam papers on a summer day, window open; one sheet completely blank, the professor’s pen just touching it.',
    'The professor drawing a map of plain mountains, a river and a forest in ink, children leaning on his elbows to watch.',
    'A ten-year-old boy in 1930s clothes reading a thick stack of pages on a staircase, a single coin beside him; his father waiting in the doorway.',
    'Merlin, with every step in his book crossed out, holding out one clean blank page to the child with his wing, a pencil floating beside it.',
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
      ask: 'Time to make up a brand new word, {name}! Should it be a word for a tree, or a word for the moon?',
      options: [
        {
          icon: '🌳',
          label: 'A tree word',
          line: '“A tree word!” says {name}. Merlin writes it in the Big Book. “Good. Next step!”',
        },
        {
          icon: '🌙',
          label: 'A moon word',
          line: '“A moon word!” says {name}. Merlin writes it in the Big Book. “Good. Next step!”',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'A blank page! What would {name} put on it first: a word or a picture?',
      options: [
        {
          icon: '✏️',
          label: 'A word',
          line: '“A word!” says {name}. Just like Ronald! Merlin turns to the next step.',
        },
        {
          icon: '🖍️',
          label: 'A picture',
          line: '“A picture!” says {name}. Ronald loved to draw too! Merlin turns to the next step.',
        },
      ],
    },
  ],
  voice: 'how-to',
  touches: ['oops-to-wow', 'draw-your-way', 'you-can-be'],
} satisfies StarterStory;
