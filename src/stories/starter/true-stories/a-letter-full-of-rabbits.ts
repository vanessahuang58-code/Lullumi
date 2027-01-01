import type { PageTexts, StarterStory } from '../types';

// The true story of Beatrix Potter, told in letters from Dream the bunny to
// the child: schoolroom pets, a picture letter to a sick boy, a little book she
// printed herself, and a farm in the Lake District.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A letter for {name}!',
  'A girl named Beatrix.',
  'Pets! Mice! A hedgehog!',
  'Rabbits! Peter and Benjamin!',
  'Beatrix draws and draws.',
  'A letter with pictures!',
  '“No,” said the book makers.',
  'A tiny book for tiny hands!',
  'A farm! Sheep! Green hills!',
  'Love from Dream. Hop, hop!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dear {name}, I found a true story about rabbits! Love, Dream.',
  'Long ago in London lived a quiet girl named Beatrix.',
  'Her schoolroom was full of pets: mice, frogs and a hedgehog!',
  'Best of all were two rabbits, Peter and Benjamin.',
  'Beatrix looked closely and drew everything she saw.',
  'A little boy was sick. Beatrix sent him a picture letter.',
  'She made it into a book. The book makers said no.',
  'So Beatrix printed her little book all by herself!',
  'Later she had a farm with sheep and kept the hills green.',
  'Dear {name}, who will get your picture letter? Love, Dream.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear {name}, I’m Dream the bunny. My ears stood straight up when I found this true story. It is full of rabbits! Love, Dream.',
  'Dear {name}, about 150 years ago, a quiet girl named Beatrix Potter lived in a tall house in London. Her lessons were at home, in a schoolroom at the top.',
  'Beatrix and her little brother Bertram filled the schoolroom with pets: mice, frogs, lizards, a hedgehog and even a bat!',
  'When Beatrix grew up, she kept two rabbits. Benjamin loved buttered toast. Peter could jump through a hoop!',
  'Beatrix drew her pets every day. She drew flowers and mushrooms too. She looked very, very closely.',
  'One day a little boy named Noel was sick in bed. Beatrix sent him a letter with a story and pictures, about a rabbit named Peter.',
  'Years later, Beatrix turned her letter into a little book. She sent it to the book makers. Every one of them said no.',
  'Beatrix did not give up. She printed 250 little books herself! Then a book maker said yes at last.',
  'Beatrix bought a farm in the green hills of the Lake District. She raised sheep and worked to keep the land wild and green.',
  'Dear {name}, children still read Beatrix’s little books today. Who would you send a picture letter to? Love, Dream.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear {name}, I’m Dream the bunny. My ears stood straight up when I found this true story, because it is full of rabbits! I’ll send it to you one letter at a time. Love, Dream.',
  'Dear {name}, about 150 years ago, a quiet girl named Beatrix Potter lived in a tall house in London. She did not go to school. Her lessons were at home, in a schoolroom at the very top of the house.',
  'Beatrix and her little brother Bertram filled that schoolroom with pets. They had mice, frogs, lizards, a hedgehog and even a bat! I think it sounds like the best schoolroom ever.',
  'When Beatrix grew up, she kept two rabbits. Benjamin Bouncer went for walks on a lead and loved buttered toast. Peter Piper learned tricks, like jumping through a hoop!',
  'Beatrix drew her pets every single day. She drew flowers, beetles and mushrooms too. She looked so closely that her pictures showed every whisker and every spot.',
  'One day a little boy named Noel was sick in bed. Beatrix wanted to cheer him up, but what could she write? So she sent him a story with pictures, about a naughty rabbit named Peter.',
  'Years later, Beatrix asked to borrow that letter back. She turned it into a little book and sent it to the book makers. At least six of them said, “No, thank you.”',
  'Did Beatrix give up? No! She used her own savings to print 250 little books herself. Then a book maker said yes at last, and “The Tale of Peter Rabbit” went out into the world.',
  'With money from her books, Beatrix bought a farm called Hill Top in the green hills of the Lake District. She raised woolly sheep and worked to keep the land wild and green.',
  'Dear {name}, children all over the world still read Beatrix’s little books. And it all began with one letter to a friend. Who would you send a picture letter to? Love, Dream.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear {name}, I’m Dream the bunny. My ears stood straight up when I found this true story, because it is full of rabbits! It is also full of letters, so I’ll send it to you one letter at a time. Open the first one now. Love, Dream.',
  'Dear {name}, about 150 years ago, in 1866, a girl named Beatrix Potter was born in a tall house in London. She was quiet and shy, and she did not go to school. Her lessons were at home, in a schoolroom at the very top of the house.',
  'Beatrix and her little brother Bertram filled that schoolroom with pets. They had mice, frogs, lizards, newts, a hedgehog and even a bat! The children fed them, watched them and learned how each one moved. I think it sounds like the best schoolroom ever.',
  'When Beatrix grew up, she kept two rabbits that she loved dearly. Benjamin Bouncer went for walks on a lead and came hopping for buttered toast. Peter Piper learned tricks, like jumping through a hoop. Beatrix called Peter a loving, quiet friend.',
  'Beatrix drew her pets every single day. She drew flowers, beetles and mushrooms too, hundreds of mushrooms! She looked so closely that her pictures showed every whisker, every spot and every tiny line. Looking closely was her superpower.',
  'One day in 1893, a five-year-old boy named Noel was sick in bed. Beatrix wanted to cheer him up, but she did not know what to write. So she told him a story instead, with little ink pictures, about a naughty rabbit named Peter.',
  'Noel kept that letter safe. Years later, Beatrix asked to borrow it back. She turned the story into a little book and sent it to the book makers. At least six of them said, “No, thank you.” Some wanted a bigger, fancier book.',
  'Did Beatrix give up? No! She wanted a small book that fit in small hands. So she used her own savings to print 250 copies herself. They were soon gone! Then a book maker said yes at last, and in 1902 “The Tale of Peter Rabbit” went out into the world.',
  'With money from her books, Beatrix bought a farm called Hill Top in the green hills of the Lake District. She pulled on her boots and became a real farmer with prize-winning woolly sheep. She bought more farms too, to keep the land wild and green.',
  'Dear {name}, Beatrix left her farms and hills for everyone to enjoy, and you can still walk there today. Children all over the world still read her little books. And it all began with one letter to a friend. Who would you send a picture letter to? Love, Dream.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear {name}, I’m Dream the bunny. My ears stood straight up when I found this true story, because it is full of rabbits! It is also full of letters, so I’ve decided to send it to you one letter at a time, the way the story itself began. Find a cozy spot, wiggle your nose if you can, and open the first one now. Love, Dream.',
  'Dear {name}, about 150 years ago, in 1866, a girl named Beatrix Potter was born in a tall house in London. She was quiet and shy, and she did not go to school the way you might. A teacher called a governess came to her instead, and her lessons were at home, in a schoolroom at the very top of the house. It could have been lonely up there. It was not!',
  'Beatrix and her little brother Bertram filled that schoolroom with pets. They had mice, frogs, lizards, newts, a hedgehog and even a bat! The children fed them, watched them for hours and learned exactly how each one moved, slept and nibbled. On summer holidays in the countryside they found even more creatures to study. I think it sounds like the best schoolroom ever.',
  'When Beatrix grew up, she still lived in that tall house, and she kept two rabbits that she loved dearly. Benjamin Bouncer went for walks on a lead and came hopping whenever he smelled buttered toast. Peter Piper learned tricks, like jumping through a hoop and ringing a little bell. Beatrix called Peter a loving, quiet friend, and he traveled with her on holidays.',
  'Beatrix drew her pets every single day. She drew flowers, beetles and mushrooms too, hundreds and hundreds of mushrooms! She looked so closely, sometimes through a microscope, that her pictures showed every whisker, every spot and every tiny line. Scientists still admire her mushroom paintings today. Looking closely and patiently was her superpower.',
  'One day in 1893, a five-year-old boy named Noel was sick in bed. He was the son of Beatrix’s old governess, and Beatrix wanted to cheer him up. But she did not know what to write! So she told him a story instead, with little ink pictures on every page, about four small rabbits and the naughty one, whose name was Peter.',
  'Noel loved that letter and kept it safe. About seven years later, Beatrix had an idea, and she asked to borrow it back. She copied it out, added more pictures and turned it into a little book. Then she sent it to the book makers. At least six of them said, “No, thank you.” Some of them wanted a bigger, fancier, more expensive book.',
  'Did Beatrix give up? No! She wanted a small book that fit in small hands and did not cost too much. So she used her own savings to print 250 copies herself, with black-and-white pictures. They were soon gone, and she printed more! Then a book maker said yes at last, if she would paint the pictures in color. In 1902, “The Tale of Peter Rabbit” went out into the world.',
  'Beatrix wrote more than twenty little books. With money from them, she bought a farm called Hill Top in the green hills of the Lake District. She pulled on her boots and became a real farmer, with prize-winning woolly sheep called Herdwicks. Whenever she could, she bought more farms and fields, to keep the land wild and green and safe from being built over.',
  'Dear {name}, Beatrix left her farms and more than four thousand acres of hills for everyone to enjoy, and you can still walk there today, past her stone walls and her sheep. Children all over the world still read her little books. And it all began with one letter to cheer up a friend. Who would you send a picture letter to? Love, Dream.',
];

export default {
  id: 'a-letter-full-of-rabbits',
  title: 'A Letter Full of Rabbits: The True Story of Beatrix Potter',
  mood: 'daytime',
  genre: 'trueWriters',
  blurb:
    'Dream the bunny sends {name} a stack of letters telling the true story of Beatrix Potter: a schoolroom full of pets, a picture letter to a sick little boy, and the small book she printed herself.',
  lesson:
    'True facts: Beatrix Potter’s first book began as a picture letter to a sick child in 1893; publishers said no, so she printed 250 copies herself; later she farmed in the Lake District and saved its land. Looking closely and not giving up can turn a kind letter into a book.',
  artStyle:
    'Gentle history picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode). Every page is framed as a handwritten letter on cream paper with a small envelope and a paw-print stamp in the corner. Dream is a small white bunny with soft pink inner ears, who appears in the margin of each letter holding a pencil. The history scenes are soft greens, browns and creams of Victorian London and the English Lake District in the late 1800s and early 1900s: a tall brick town house, a top-floor schoolroom with cages and jars, a young woman in a long skirt sketching, stone farm walls and woolly grey sheep. All animals are drawn as real, ordinary animals with no clothes; do not draw any character from Beatrix Potter’s published books.',
  scenes: [
    'An envelope with a paw-print stamp opening to show Dream the white bunny, ears straight up, holding a bundle of letters tied with string for the child.',
    'A tall brick house in Victorian London; in the top window, a quiet girl with long hair looks out over the rooftops.',
    'A sunny top-floor schoolroom with a mouse in a box, a frog in a jar, a hedgehog under a chair and a small bat hanging in a corner; a girl and her little brother kneeling to watch.',
    'A young woman in a long skirt walking an ordinary brown rabbit on a lead in a garden, while a second ordinary rabbit hops through a small hoop on the grass; a plate of toast on a bench.',
    'A wooden table covered in sketchbooks and paint boxes: careful drawings of a mushroom, a beetle and a sleeping rabbit; a magnifying glass beside them.',
    'A handwritten letter with small ink sketches of ordinary wild rabbits under a tree; beside it, a little boy in bed smiling as he holds the envelope.',
    'A doormat with a pile of returned parcels, each stamped with a polite “No”; the young woman reading one with her chin up.',
    'A neat stack of very small plain books on a table, one resting in a child’s open hand to show how small it is; the young woman tying a parcel with string.',
    'A stone farmhouse among green Lake District hills, dry-stone walls, grey woolly sheep, and an older woman in boots and a tweed skirt leaning on a stick, smiling.',
    'Dream the bunny at a tiny desk drawing a picture letter of her own, an empty envelope ready beside her, the child’s hand reaching for a pencil.',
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
      ask: 'Two rabbits! Which one would {name} like to meet first: Peter or Benjamin?',
      options: [
        {
          icon: '🐇',
          label: 'Peter',
          line: '“Peter!” says {name}. Hop, hop! Now, what did Beatrix do with her pencil?',
        },
        {
          icon: '🍞',
          label: 'Benjamin',
          line: '“Benjamin!” says {name}. Save him some toast! Now, what did Beatrix do with her pencil?',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Beatrix made her book small for small hands. Would {name} make a book tiny, or giant?',
      options: [
        {
          icon: '🤏',
          label: 'Tiny',
          line: '“Tiny!” says {name}. Just like Beatrix! And her little books took her somewhere big and green.',
        },
        {
          icon: '🙌',
          label: 'Giant',
          line: '“Giant!” says {name}. What a lot of room for rabbits! Beatrix’s little books took her somewhere big and green.',
        },
      ],
    },
  ],
  voice: 'letters',
  touches: ['draw-your-way', 'slow-down', 'talks-to-reader'],
} satisfies StarterStory;
