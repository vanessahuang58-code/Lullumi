import type { PageTexts, StarterStory } from '../types';

// A Learning Nook book about Katsushika Hokusai, guided by Mochi the panda,
// who loves quiet and likes to draw on her own: Hokusai was born in 1760 in
// Edo, now Tokyo, Japan, and said he loved drawing from the age of six; as a
// teenager he learned to carve woodblocks; in woodblock printing an artist
// draws the picture, a carver cuts a block of wood for each colour, and a
// printer inks the blocks and presses paper on them, so many copies can be
// made and sold cheaply; Mount Fuji is Japan's tallest mountain, a snowy
// volcano; around 1831 Hokusai made a series of prints called Thirty-Six
// Views of Mount Fuji; The Great Wave off Kanagawa shows a huge curling wave
// with claw-like foam, three boats of rowers, and tiny Mount Fuji far away;
// he used Prussian blue, a bright new blue paint; his sketchbooks, Hokusai
// Manga, hold thousands of drawings of people, animals and plants; he used
// many different names, moved house more than ninety times, and in old age
// called himself an old man mad about drawing, saying he was only beginning
// to understand how to draw.
//
// Facts checked against: The British Museum, "Hokusai: beyond the Great Wave";
// The Metropolitan Museum of Art, "Under the Wave off Kanagawa"; Sumida
// Hokusai Museum, Tokyo; Britannica, "Hokusai."

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi. I draw.',
  'Hokusai drew and drew!',
  'Carve the wood!',
  'Ink! Press! Print!',
  'A big snowy mountain!',
  'WHOOSH! A great wave!',
  'Blue, blue, blue!',
  'Funny faces! Frogs!',
  'Draw every day!',
  'My little wave, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. I like drawing quietly on my own. Let’s meet an artist from Japan called Hokusai!',
  'Long ago in Japan, little Hokusai loved to draw. He started when he was six!',
  'When he was older, he learned to carve pictures into wood.',
  'Artists drew, carvers carved, and printers pressed paper onto the inky wood. Lots of copies!',
  'Hokusai loved Mount Fuji, a tall, snowy mountain. He drew it from lots of places.',
  'His most famous picture is The Great Wave. A giant wave curls over three little boats!',
  'He used a bright new blue paint to make the sea deep blue.',
  'He filled sketchbooks with people, animals, plants and funny faces.',
  'Even when he was very old, he kept drawing every day to get better.',
  'I’m drawing my own little wave, quietly, just like Hokusai. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Big groups make me tired, so I like drawing quietly on my own. Today, let’s meet an artist from Japan who drew every single day: Hokusai!',
  'Hokusai was born long ago, in 1760, in a big city in Japan called Edo. Today it’s called Tokyo. He said he started loving drawing when he was six years old!',
  'When he was a teenager, Hokusai learned to carve pictures into blocks of wood with sharp little tools. Carefully, carefully!',
  'This is woodblock printing. An artist draws a picture. A carver cuts it into wood, one block for each colour. A printer brushes on ink and presses paper on top. Then you can make lots of copies!',
  'Mount Fuji is the tallest mountain in Japan. It’s a volcano with a snowy top. Hokusai made a whole set of prints showing Mount Fuji from different places.',
  'His most famous print is The Great Wave. A giant wave curls up like a claw, with foamy fingers, over three little boats. And far away, there’s tiny Mount Fuji!',
  'Hokusai used a bright new blue paint called Prussian blue. It made his sea deep and beautiful.',
  'Hokusai filled sketchbooks with thousands of drawings: people working, animals, plants, waves and funny faces.',
  'Hokusai kept drawing until he was very old. He called himself an old man mad about drawing! He said he was still learning.',
  'I’m drawing my own little wave, quietly, line by line. Hokusai shows that a little practice every day makes something amazing. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Big, busy groups make me tired, so I like drawing quietly on my own, with a cup of tea. That’s how I fill up my energy. Today, let’s meet an artist from Japan who drew every single day: Hokusai!',
  'Hokusai was born long ago, in 1760, in a big city in Japan called Edo. Today it’s called Tokyo. He later wrote that he started loving drawing when he was six years old, and he never stopped!',
  'When he was a teenager, Hokusai worked for a woodblock carver. He learned to carve pictures into smooth blocks of cherry wood with sharp little tools. Carefully, carefully, line by line!',
  'This is woodblock printing. An artist draws a picture. A carver cuts it into wood, one block for each colour. A printer brushes on ink and presses paper on top, one colour at a time. Then you can make hundreds of copies, so lots of people can buy art!',
  'Mount Fuji is the tallest mountain in Japan. It’s a volcano with a snowy cap, and people think it’s very special. When he was about seventy, Hokusai made a whole set of prints showing Mount Fuji from different places, called Thirty-Six Views of Mount Fuji.',
  'His most famous print is The Great Wave. A giant wave curls up like a claw, with foamy fingers, over three long boats. The rowers hold on tight! And far away, small and calm, there’s snowy Mount Fuji.',
  'Hokusai used a bright new blue paint called Prussian blue, which had just come to Japan from Europe. It made his sea deep and beautiful, and it didn’t fade.',
  'Hokusai filled sketchbooks with thousands of drawings: people working, cats, frogs, flowers, waves, ghosts and funny faces. They were printed as books, so other artists could learn from them.',
  'Hokusai kept drawing until he was very old. He called himself an old man mad about drawing! At seventy-three, he said he was only just starting to understand how to draw. He moved house more than ninety times, but he always kept drawing.',
  'I’m drawing my own little wave, quietly, line by line. Hokusai shows that a little practice every day, for a whole life, makes something amazing. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Big, busy groups make me tired, so I like drawing quietly on my own, with a cup of tea. That’s how I fill up my energy. Today, let’s meet an artist from Japan who drew every single day of his long life: Hokusai!',
  'Hokusai was born long ago, in 1760, in a big city in Japan called Edo. Today it’s called Tokyo. He later wrote that he started loving drawing when he was six years old, and he never stopped. He used more than thirty different names for himself during his life!',
  'When he was a teenager, Hokusai worked for a woodblock carver. He learned to carve pictures into smooth blocks of cherry wood with sharp little chisels. Carefully, carefully, line by line, leaving the lines raised up!',
  'This is woodblock printing. An artist draws a picture. A carver cuts it into wood, with a separate block for each colour. A printer brushes on ink and presses paper on top, one colour at a time, lining each one up perfectly. Then you can make hundreds of copies, so lots of people can buy art, not just rich people.',
  'Mount Fuji is the tallest mountain in Japan. It’s a volcano with a snowy cap, and many people think it’s a sacred, special place. When he was about seventy, Hokusai made a whole set of prints showing Mount Fuji from different places and seasons, called Thirty-Six Views of Mount Fuji.',
  'His most famous print is The Great Wave off Kanagawa. A giant wave curls up like a claw, with foamy fingers, over three long boats. The rowers duck down and hold on tight! And far away, small and calm, there’s snowy Mount Fuji, looking tiny beside the wave.',
  'Hokusai used a bright new blue paint called Prussian blue, which had just come to Japan from Europe. It made his sea deep and beautiful, and it didn’t fade in the sunlight like older blues did.',
  'Hokusai filled sketchbooks with thousands of drawings: people working and stretching, cats, frogs, flowers, waves, ghosts and funny faces. They were printed as books called Hokusai Manga, so other artists could learn from them.',
  'Hokusai kept drawing until he was almost ninety. He called himself an old man mad about drawing! At seventy-three, he said he was only just starting to understand how to draw, and hoped to be really good by a hundred. He moved house more than ninety times, but he always kept drawing.',
  'I’m drawing my own little wave, quietly, line by line. Today, The Great Wave is one of the most famous pictures in the world. Hokusai shows that a little practice every day, for a whole life, makes something amazing. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Shh. Hi, {name}. I’m Mochi the panda. Big, busy groups make me tired, even when I like the people, so I like drawing quietly on my own, with a cup of tea. That’s how I fill up my energy. Today, let’s meet an artist from Japan who drew every single day of his long life, and never thought he was finished learning: Hokusai!',
  'Hokusai was born long ago, in 1760, in a big city in Japan called Edo. Today it’s called Tokyo. He later wrote that he started loving drawing when he was six years old, and he never stopped. He used more than thirty different names for himself during his life, a new one for each new style!',
  'When he was a teenager, Hokusai worked for a woodblock carver. He learned to carve pictures into smooth blocks of cherry wood with sharp little chisels. Carefully, carefully, line by line, cutting away everything except the lines, which stay raised up like a stamp.',
  'This is woodblock printing. An artist draws a picture. A carver cuts it into wood, with a separate block for each colour. A printer brushes on ink and presses paper on top, one colour at a time, lining each one up perfectly with little notches. Then you can make hundreds of copies, so lots of people can buy art, not just rich people. A print could cost about the same as a bowl of noodles!',
  'Mount Fuji is the tallest mountain in Japan. It’s a volcano with a snowy cap, and many people think it’s a sacred, special place. When he was about seventy, Hokusai made a whole set of prints showing Mount Fuji from different places and seasons, called Thirty-Six Views of Mount Fuji. People loved it so much that he added ten more!',
  'His most famous print is The Great Wave off Kanagawa. A giant wave curls up like a claw, with foamy fingers, over three long boats. The rowers duck down and hold on tight! And far away, small and calm, there’s snowy Mount Fuji, looking tiny beside the wave, almost like another wave itself.',
  'Hokusai used a bright new blue paint called Prussian blue, which had just come to Japan from Europe. It made his sea deep and beautiful, and it didn’t fade in the sunlight like older blues did. Later, artists in Europe, like Claude Monet and Vincent van Gogh, collected Japanese prints and loved them.',
  'Hokusai filled sketchbooks with thousands of drawings: people working and stretching, cats, frogs, flowers, waves, ghosts and funny faces. They were printed as books called Hokusai Manga, so other artists could learn from them. Some pages show the same person in lots of poses, like an early cartoon.',
  'Hokusai kept drawing until he was almost ninety. He called himself an old man mad about drawing! At seventy-three, he said he was only just starting to understand how to draw, and hoped to be really good by a hundred. He moved house more than ninety times, and didn’t care much about tidiness, but he always kept drawing.',
  'I’m drawing my own little wave, quietly, line by line. Today, The Great Wave is one of the most famous pictures in the world, on posters, cups and even emojis. Hokusai shows that a little practice every day, for a whole life, makes something amazing, and that you’re never too old to keep learning. Goodnight, {name}.',
];

export default {
  id: 'hokusai-and-the-great-wave',
  title: 'Hokusai and the Great Wave',
  mood: 'daytime',
  genre: 'learnArtists',
  blurb:
    'Mochi the panda likes to draw quietly on her own, so she and {name} meet Hokusai, a Japanese artist who drew every day of his long life: carving woodblocks, printing pictures of snowy Mount Fuji, and making The Great Wave, with its claw-like foam, three little boats and a brand-new blue.',
  lesson:
    'True facts: Katsushika Hokusai was born in 1760 in Edo (now Tokyo) and said he loved drawing from age six; he trained as a woodblock carver as a teenager; in woodblock printing an artist draws, a carver cuts one block per colour and a printer presses each colour, so many affordable copies can be made; Mount Fuji is Japan’s tallest mountain, a snow-capped volcano; around 1830–1832 Hokusai made Thirty-Six Views of Mount Fuji (with ten more added), including The Great Wave off Kanagawa, which shows a huge wave over three boats with small Mount Fuji behind; he used imported Prussian blue; his Hokusai Manga sketchbooks hold thousands of drawings; he used over thirty names, moved house more than ninety times, called himself “old man mad about drawing” and, at 73, said he was only beginning to understand drawing.',
  artStyle:
    'Calm, flowing picture-book art in watercolour and ink with a gentle nod to Japanese woodblock prints (never copying Hokusai’s prints exactly), in the Lullumi Storybook Galaxy look (Day mode), with an ukiyo-e-inspired palette: Prussian blue, foam white, pale sky, warm cherry-wood brown and a touch of sunset pink, with a little wave-pattern border. Mochi is a round, quiet giant panda with soft black eye patches and a calm half-smile, holding a brush and a small sketchbook. The pages show Mochi drawing alone with tea, young Hokusai drawing in old Edo, a teenager carving a cherry-wood block, the steps of woodblock printing, snowy Mount Fuji from different places, a huge curling wave over three boats with tiny Fuji behind, a pot of bright new blue, sketchbooks full of funny faces and frogs, old Hokusai still drawing happily, and Mochi drawing her own little wave.',
  scenes: [
    'Mochi the panda drawing quietly on her own with a cup of tea under a pine tree; the child sitting a little way off, drawing too.',
    'Young Hokusai long ago in the busy old city of Edo, drawing happily on paper with a brush.',
    'A teenage Hokusai carefully carving lines into a smooth block of cherry wood with a little chisel.',
    'The steps of woodblock printing: a drawing, a carved block, a printer brushing ink and pressing paper, a stack of copies.',
    'Snowy Mount Fuji seen from a bridge, a tea house and a quiet lake, three little scenes side by side.',
    'A huge, curling blue wave with claw-like foam over three long boats of rowers, tiny snowy Mount Fuji far behind.',
    'A little pot of bright new Prussian blue paint, the sea in a print turning deep blue.',
    'Open sketchbooks full of funny faces, stretching people, cats and frogs.',
    'Old Hokusai with a long white beard, still drawing happily surrounded by moving boxes and papers.',
    'Mochi and the child side by side, each drawing a little wave, quietly, as the sun sets over the sea.',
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
      ask: 'Where should {name} look at Mount Fuji from: a busy bridge, or a quiet lake?',
      options: [
        {
          icon: '🌉',
          label: 'Busy bridge',
          line: '{name} looks at Mount Fuji from a busy bridge full of people. Then Hokusai shows a view from out at sea.',
        },
        {
          icon: '🏞️',
          label: 'Quiet lake',
          line: '{name} looks at Mount Fuji from a quiet lake. Mochi likes this one! Then Hokusai shows a view from out at sea.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} draw in Hokusai’s sketchbook: a funny face, or a jumping frog?',
      options: [
        {
          icon: '😜',
          label: 'Funny face',
          line: '{name} draws a funny face. Hokusai chuckles and draws one too. He never stops practising.',
        },
        {
          icon: '🐸',
          label: 'Jumping frog',
          line: '{name} draws a jumping frog. Hokusai nods and draws one too. He never stops practising.',
        },
      ],
    },
  ],
  voice: 'hushed-list',
  touches: ['draw-your-way', 'slow-down', 'big-little-moments'],
} satisfies StarterStory;
