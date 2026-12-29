import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bye-bye, winter!',
  'Pancakes like the sun!',
  'A hundred to make!',
  'Stick! Rip!',
  'Flip! Splat! Up high!',
  'Only one lumpy one.',
  'Oh, Masha.',
  '{name} sees a potato.',
  'Rub, pour, flip!',
  'A big pancake tower!',
  'Share, share.',
  'Lumpy for Lumi. Yum!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi visit Masha in Russia. Winter is almost over, so people eat pancakes for a whole week!',
  'Why pancakes? They are round and gold, just like the sun. They say that the warm sun is coming back!',
  'Masha wants to make a hundred pancakes, for everyone on her street.',
  'But the first pancake sticks to the pan. Rip! It breaks in half!',
  'Masha flips the next one too hard. Splat! It sticks to the ceiling!',
  'She works for a long time. But she has just one lumpy pancake.',
  '“I’ll never make a hundred,” says Masha. She has flour all over her.',
  '{name} looks at Grandma’s stove. There’s a potato on a fork, in a dish of oil. What is it for?',
  '“We rub it on the pan!” says Grandma. The oil makes the pan slippery. Now the pancakes don’t stick!',
  'Pour, flip! Pour, flip! Soon there’s a tall, tall pile of pancakes!',
  'Everyone on the street eats them with jam. Yum!',
  'And the first lumpy pancake? Lumi eats it up!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Russia, at the end of winter, there’s Maslenitsa, a whole week of pancakes! People sled down snowy hills, play games and say goodbye to winter.',
  'Everyone eats blini, thin round pancakes. They’re golden and round, like the warm spring sun coming back.',
  'This year, Masha wants to make a hundred blini for everyone on her street. Babushka hands her the pan.',
  'Masha pours the batter and waits. But the first pancake sticks to the pan and rips in half!',
  'The next one she flips too hard. Whoosh! Splat! It sticks to the ceiling! Lumi waits underneath, hoping.',
  'After a long, messy time, Masha has made just one lumpy, bumpy pancake.',
  '“I’ll never make a hundred,” says Masha, covered in flour.',
  'Then {name} notices something small. Next to Babushka’s stove is half a potato stuck on a fork, sitting in a little dish of oil.',
  '“Of course!” says Babushka. She rubs the hot pan with the oily potato. Now the pancakes slide around without sticking!',
  'Pour, swirl, flip! Pour, swirl, flip! Soon there’s a tall tower of golden pancakes, a hundred high!',
  'Everyone on the street shares blini with jam, honey and sour cream. “The first pancake is always lumpy,” says Babushka. “That’s how you learn.”',
  'And the lumpy first pancake? Lumi gobbles it up and licks those whiskers. It was the best one of all!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Russia, at the end of winter, there’s Maslenitsa, a whole week of pancakes! People sled down snowy hills, ride in sleighs, play games and say goodbye to the long, cold winter.',
  'Everyone eats blini, thin, round pancakes. They’re golden and round, just like the warm spring sun that’s finally coming back.',
  'This year, Masha wants to make a hundred blini for everyone on her street. Babushka ties an apron on her and hands her the pan.',
  'Masha pours the batter and waits. But the very first pancake sticks to the pan and rips right in half!',
  'The next one she flips too hard. Whoosh! Splat! It sticks to the ceiling! Lumi sits underneath, waiting very hopefully.',
  'After a long, messy, floury time, Masha has made just one lumpy, bumpy pancake.',
  '“I’ll never make a hundred,” says Masha, covered in flour from her nose to her toes.',
  'Then {name} notices something small. Next to Babushka’s stove is half a potato stuck on a fork, sitting in a little dish of oil.',
  '“Of course!” says Babushka. “I forgot to show you.” She rubs the hot pan with the oily potato. Now the pancakes slide around without sticking!',
  'Pour, swirl, flip! Pour, swirl, flip! Masha gets faster and faster. Soon there’s a tall, wobbly tower of golden pancakes, a hundred high!',
  'Everyone on the street shares blini with jam, honey and sour cream. “The first pancake is always lumpy,” says Babushka. “That’s how everyone learns.”',
  'And the lumpy first pancake? Lumi gobbles it up and licks those whiskers. It was the best one of all!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Russia, at the end of winter, there’s Maslenitsa, a whole week of pancakes! People sled down snowy hills, ride in sleighs with jingling bells, play games and say goodbye to the long, cold winter.',
  'Everyone eats blini, thin, round pancakes. They’re golden and round, just like the warm spring sun that’s finally coming back after all those dark days.',
  'This year, Masha wants to make a hundred blini for everyone on her street. Babushka ties a flowery apron on her and hands her the big black pan.',
  'Masha pours the batter, swirls it round and waits. But the very first pancake sticks to the pan and rips right in half!',
  'The next one she flips too hard. Whoosh! Splat! It sticks to the kitchen ceiling! Lumi sits underneath, waiting very hopefully with an open mouth.',
  'After a long, messy, floury time, with batter on the walls and on the cat, Masha has made just one lumpy, bumpy pancake.',
  '“I’ll never make a hundred,” says Masha, covered in flour from her nose to her toes.',
  'Then {name} notices something small. Next to Babushka’s stove is half a potato stuck on a fork, sitting in a little dish of oil, as if it’s been waiting for a job.',
  '“Of course!” says Babushka. “I forgot to show you my trick.” She rubs the hot pan with the oily potato. Now the pancakes slide around without sticking at all!',
  'Pour, swirl, flip! Pour, swirl, flip! Masha gets faster and faster. Soon there’s a tall, wobbly tower of golden pancakes, a hundred high!',
  'Everyone on the street shares blini with jam, honey and sour cream. “There’s an old saying: the first pancake is always lumpy,” says Babushka. “That’s how everyone learns.”',
  'And the lumpy first pancake? Lumi gobbles it up and licks those whiskers. It was the best one of all! And the one on the ceiling? It’s still up there.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Russia, at the end of winter, there’s Maslenitsa, a whole week of pancakes! People sled down snowy hills, ride in sleighs with jingling bells, play snowball games and say goodbye to the long, cold winter.',
  'Everyone eats blini, thin, round pancakes. They’re golden and round, just like the warm spring sun that’s finally coming back after all those long, dark days.',
  'This year, Masha wants to make a hundred blini, one for everyone on her street and more for seconds. Babushka ties a flowery apron on her and hands her the big black pan.',
  'Masha pours the batter, swirls it round the pan just like Babushka does, and waits. But the very first pancake sticks to the pan and rips right in half!',
  'The next one she flips too hard. Whoosh! Splat! It sticks to the kitchen ceiling! Lumi sits underneath, waiting very hopefully with an open mouth and a wagging tail.',
  'After a long, messy, floury time, with batter on the walls, on the windows and on the sleepy cat, Masha has made just one lumpy, bumpy pancake.',
  '“I’ll never make a hundred,” says Masha, covered in flour from her nose to her toes. “I can’t even make two.”',
  'Then {name} notices something small. Next to Babushka’s stove is half a potato stuck on a fork, sitting in a little dish of oil, as if it’s been waiting patiently for a job.',
  '“Of course!” says Babushka. “I forgot to show you my secret trick.” She rubs the hot pan with the oily potato, making it shine. Now the pancakes slide around without sticking at all!',
  'Pour, swirl, flip! Pour, swirl, flip! Masha gets faster and faster, and the kitchen smells of warm butter. Soon there’s a tall, wobbly tower of golden pancakes, a hundred high!',
  'Everyone on the street shares blini with jam, honey and sour cream. “There’s an old saying: the first pancake is always lumpy,” says Babushka. “That’s how everyone learns, even me.”',
  'And the lumpy first pancake? Lumi gobbles it up and licks those whiskers. It was the best one of all! And the one on the ceiling? Nobody knows how to get it down, so it’s still up there.',
];

export default {
  id: 'week-of-a-hundred-pancakes',
  title: 'The Week of a Hundred Pancakes',
  mood: 'daytime',
  genre: 'cultures',
  blurb:
    'At Maslenitsa, the pancake week that says goodbye to winter, Masha wants to make a hundred pancakes for her whole street. But every pancake sticks, rips or flies away!',
  lesson: 'First tries are often lumpy, and that’s how we learn.',
  artStyle:
    'Warm, cozy folk-art picture-book art with soft gouache and bright painted patterns: a wooden kitchen with a carved window looking out on snowy hills, sleds and a sleigh with bells, a grandmother in a flowered headscarf and a girl in a flowery apron covered in flour, a big black pan, half a potato on a fork in a dish of oil, a tall wobbly tower of thin golden pancakes, bowls of jam, honey and sour cream, a pancake stuck to the ceiling. Funny, warm and gentle, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Snowy hills with sleds and a sleigh at the end of winter.',
    'Golden round pancakes like the spring sun.',
    'Masha in an apron with the big black pan.',
    'The first pancake ripping in the pan.',
    'A pancake splatted on the ceiling; Lumi waiting below.',
    'Masha with one lumpy pancake and flour everywhere.',
    'Masha covered in flour, sighing.',
    'Half a potato on a fork in a dish of oil.',
    'Babushka rubbing the pan with the oily potato.',
    'A tall wobbly tower of golden pancakes.',
    'Everyone sharing pancakes with jam and sour cream.',
    'Lumi gobbling the lumpy pancake.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} set out for the pancakes: sweet strawberry jam, or golden honey?',
      options: [
        {
          icon: '🍓',
          label: 'Strawberry jam',
          line: '{name} sets out a jar of sweet strawberry jam, ready and waiting.',
        },
        {
          icon: '🍯',
          label: 'Golden honey',
          line: '{name} sets out a pot of golden honey, ready and waiting.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Masha: flip more gently, or pour more batter?',
      options: [
        {
          icon: '🤏',
          label: 'Flip gently',
          line: '{name} flips very gently. The pancake still sticks and rips.',
        },
        {
          icon: '🥣',
          label: 'More batter',
          line: '{name} pours more batter. A big, thick, sticky pancake!',
        },
      ],
    },
  ],
} satisfies StarterStory;
