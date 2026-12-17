import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}. Tiptoe.',
  'Here is a glow.',
  'Here are the mice.',
  'Soft flour. Shh.',
  'Squish, fold, turn.',
  'Here is a nap.',
  'Here is the fire.',
  'Mmm. Warm bread.',
  'Here is a tiny loaf.',
  'Goodnight, bakery.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is a quiet street. Shh, {name}.',
  'Here is one window, glowing gold.',
  'Here are two mice with tall hats.',
  'Here is the flour, soft as snow.',
  'Here is the dough. Squish, fold, turn.',
  'Here is the dough, asleep under a cloth.',
  'Here is the oven, warm and orange.',
  'Here is the smell of warm bread.',
  'Here is a tiny loaf for {name}.',
  'Here is {name}, in bed. Goodnight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the town, fast asleep. Here are {name}, Lumi and Dream, tiptoeing down the quiet street.',
  'Here is one little window, glowing gold. Here is a sign: The Night Bakery. Open While You Sleep.',
  'Here are Mrs. Crumb and Mr. Crumb, two mice in tall hats. “Come in,” they whisper. “We bake while you dream.” Here is Mr. Crumb, looking for his glasses. They are on his head.',
  'Here is the flour, falling through the sieve. Tap, tap, tap. Soft and white, like snow.',
  'Here is the dough, warm and stretchy. {name} pushes and folds. Squish, fold, turn. Slow breaths now.',
  'Here is the dough, tucked under a cloth like a blanket. “Shh,” says Mr. Crumb. “While it sleeps, it grows.”',
  'Here are the loaves, sliding into the big brick oven. Here is the fire, crackling softly. Crackle, hush.',
  'Here is the smell of warm bread and honey. Here is Dream, eyes closed. Here is Lumi, curled by the oven. Here is Mr. Crumb, forgetting the bread! “The bread,” whispers {name}.',
  'Here are the first loaves, golden and crackly. Here is a tiny one, still warm, for {name}. Mr. Crumb writes it down, so he won’t forget.',
  'Here is {name}, snug in bed. Here is the window down the street, still glowing. Goodnight, little bakery.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the town, long after bedtime, fast asleep. Here are the dark houses and the curled-up cats. And here are {name}, Lumi the fox and Dream the bunny, tiptoeing down the quiet cobbled street.',
  'Here is the corner. Here is one little window, glowing warm and gold, like a candle left on. Here is a wooden sign, creaking softly: The Night Bakery. Open While You Sleep.',
  'Here are Mrs. Crumb and Mr. Crumb, two mouse bakers in tall white hats, with flour on their whiskers. “Come in,” they whisper. “Every night, we bake the morning bread while the town dreams.” Here is Mr. Crumb, looking for his glasses. Here they are, on top of his head. Again.',
  'Here is the flour, falling through the big round sieve. Tap, tap, tap. Here it drifts onto the long wooden table, soft and white, like snow on a night so still you can hear it land.',
  'Here is the dough, soft and warm and stretchy, like a pillow. {name} rolls up both sleeves and pushes and folds. Squish, fold, turn. Squish, fold, turn. Here are slow, sleepy breaths.',
  'Here is the dough, resting in a bowl under a checked cloth, like a little blanket. Mr. Crumb pats it twice. “Shh,” he whispers. “While it sleeps, it grows. Just like you.”',
  'Here are the puffy loaves, sliding one by one into the big brick oven on a long paddle. Here is the fire inside, glowing orange and crackling softly, like a song in another room.',
  'Here is the smell of warm bread, golden honey and a little cinnamon. Here is Dream, sniffing, eyes closed. Here is Lumi, curled on the warm stones, tail glowing a little brighter. Here is Mr. Crumb, forgetting the bread is in the oven. Here is {name}, whispering, “The bread.” “Oh, the bread!” he whispers back.',
  'Here are the first loaves, golden and crackly, singing softly as they cool. Here is a tiny one, still warm, in a paper bag. “For our best helper,” Mrs. Crumb smiles at {name}. Here is Mr. Crumb, writing {name}’s name on a little note, so he will never forget it.',
  'Here is {name}, cozy and full, deep under the covers. Here is the bakery window down the street, still glowing. Here is a town that will wake to fresh bread. Goodnight, little bakery.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the town, long after bedtime, fast asleep. Here are the dark houses, the curled-up cats and the old lamppost, humming to itself. And here are {name}, Lumi the fox and Dream the bunny, tiptoeing down the quiet cobbled street.',
  'Here is the corner. Here is one little window, glowing warm and golden, like a candle left burning on purpose. Here is a painted wooden sign, creaking softly in the breeze: The Night Bakery. Open While You Sleep.',
  'Here are Mrs. Crumb and Mr. Crumb, two mouse bakers in tall white hats and flowery aprons, with flour on their whiskers. “Come in, come in,” they whisper. “Every night, we bake the morning bread while the whole town dreams.” Here is Mr. Crumb, looking for his glasses. Here they are, on top of his head. Again.',
  'Here is the flour, falling through the big round sieve. Tap, tap, tap. Here it drifts slowly onto the long wooden table, soft and white, like snow on a night so still you can hear it land.',
  'Here is the dough, soft and warm and stretchy, like a pillow that bounces back. {name} rolls up both sleeves and pushes and folds. Squish, fold, turn. Squish, fold, turn. Here are shoulders, dropping. Here are slow, sleepy breaths.',
  'Here is the dough, resting in a big bowl under a checked cloth, like a little blanket. Mr. Crumb pats it twice. “Shh,” he whispers. “While it sleeps, it grows. Just like you do.”',
  'Here are the puffy, risen loaves, sliding one by one into the big brick oven on a long wooden paddle. Here is the fire inside, glowing orange and crackling softly, like a sleepy song sung in another room.',
  'Here is the smell of warm bread, golden honey and just a little cinnamon. Here is Dream, sniffing happily, eyes closed. Here is Lumi, curled up on the warm stones by the oven, tail glowing a little brighter. Here is Mr. Crumb, forgetting the bread is in the oven. Here is {name}, whispering, “The bread.” “Oh, the bread!” he whispers back.',
  'Here are the first loaves, golden and crackly, singing softly as they cool. Here is a tiny one, still warm, wrapped in a paper bag. “For the best baker’s helper we have ever had,” Mrs. Crumb smiles at {name}. Here is Mr. Crumb, writing {name}’s name on a little note, so he will never forget it.',
  'Here is {name}, cozy and full, snuggled deep under the covers. Here is the bakery window down the street, still glowing. Here is a whole town that will wake to fresh bread and never know who helped. Goodnight, little bakery.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the town, very late, long after bedtime, fast asleep. Here are the dark houses, the curled-up cats and the old lamppost, humming softly to itself. And here are {name}, Lumi the fox and Dream the bunny, tiptoeing down the quiet cobbled street, past every sleeping door.',
  'Here is the corner. Here is one little window, glowing warm and golden, like a candle left burning on purpose. Here is a painted wooden sign, creaking gently in the breeze: The Night Bakery. Open While You Sleep. Here is a hush.',
  'Here are Mrs. Crumb and Mr. Crumb, two mouse bakers in tall white hats and flowery aprons, with flour on their whiskers. “Come in, come in,” they whisper. “Every single night, we bake the morning bread while the whole town dreams.” Here is Mr. Crumb, looking for his glasses. Here they are, on top of his head. Again.',
  'Here is the flour, falling through the big round sieve. Tap, tap, tap. Here it drifts slowly onto the long wooden table, soft and white, like snow drifting down on a night so still you can hear every flake land.',
  'Here is the dough, soft and warm and stretchy, like a pillow that bounces back. {name} rolls up both sleeves and pushes and folds. Squish, fold, turn. Squish, fold, turn. Here are shoulders, dropping low. Here are slow, sleepy breaths, in and out.',
  'Here is the dough, resting in a big bowl under a checked cloth, tucked in like a little blanket. Mr. Crumb pats it twice, very gently. “Shh,” he whispers. “While it sleeps, it grows. Just like you do.”',
  'Here are the puffy, risen loaves, sliding one by one into the big brick oven on a long wooden paddle. Here is the fire inside, glowing orange and crackling softly, like a sleepy song being sung in another room.',
  'Here is the smell of warm bread, golden honey and just a little cinnamon, filling every corner. Here is Dream, sniffing happily, eyes closed. Here is Lumi, curled up on the warm stones by the oven, tail glowing a little brighter. Here is Mr. Crumb, forgetting the bread is in the oven. Here is {name}, whispering, “The bread.” “Oh, the bread!” he whispers back.',
  'Here are the first loaves, golden and crackly, singing softly as they cool on the rack. Here is a tiny one, still warm, wrapped in a paper bag. “For the best baker’s helper we have ever had,” Mrs. Crumb smiles at {name}. Here is Mr. Crumb, writing {name}’s name on a little note, so he will never forget it.',
  'Here is {name}, cozy and full, snuggled deep under the covers. Here is the bakery window down the street, still glowing. Here is a whole town that will wake to fresh bread, and never know who helped. Here is the quiet. Goodnight, little bakery.',
];

export default {
  id: 'night-bakery',
  title: 'The Night Bakery',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'While the whole town sleeps, {name} helps two mouse bakers sift flour like snow, tuck the dough in to rise and bake the morning bread in a glowing brick oven.',
  lesson:
    'Slow, gentle work with our hands can calm our busy minds, and small kindnesses done quietly still matter.',
  artStyle:
    'Cozy, glowing bedtime picture-book art in warm gouache and soft pencil: a sleeping cobbled town under a navy sky with one golden bakery window, a tiny bakery interior with wooden tables, flour drifting like snow in lamplight, two mouse bakers in tall white hats and flowery aprons, dough tucked under checked cloths, a big brick oven glowing orange, crackly golden loaves. Honey gold, flour cream, ember orange and night blue. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Warm, slow and safe.',
  scenes: [
    'A quiet cobbled street at night; the child, Lumi the orange fox and Dream the white bunny tiptoeing past dark houses.',
    'One golden bakery window glowing on the corner; a creaking sign.',
    'Two mouse bakers in tall white hats welcoming the friends in.',
    'Flour drifting down from a sieve like snow in lamplight.',
    'The child kneading soft dough on a floury wooden table.',
    'Dough resting in a bowl under a checked cloth like a blanket.',
    'Puffy loaves sliding into a glowing brick oven on a wooden paddle.',
    'The friends cozy by the warm oven; Lumi curled on the stones.',
    'Mrs. Crumb handing the child a tiny warm loaf in a paper bag.',
    'The child asleep at home; the bakery window glowing down the street.',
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
      ask: 'How should {name} say hello to the glowing bakery: a soft knock, or a peek through the window?',
      options: [
        {
          icon: '🚪',
          label: 'A soft knock',
          line: '{name} knocks softly, tap, tap. The door opens with a warm puff of air.',
        },
        {
          icon: '🪟',
          label: 'A peek',
          line: '{name} peeks through the steamy window, and two little faces peek back.',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'What should {name} shape the dough into: a round loaf, or a little braid?',
      options: [
        {
          icon: '🍞',
          label: 'A round loaf',
          line: '{name} pats the dough into a soft, round loaf, smooth as a moon.',
        },
        {
          icon: '🥨',
          label: 'A little braid',
          line: '{name} rolls three soft ropes and braids them, over, under, over.',
        },
      ],
    },
  ],
} satisfies StarterStory;
