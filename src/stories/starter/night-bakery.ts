import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sleepy town, {name}.',
  'One warm window.',
  'Hello, bakers!',
  'Flour like snow.',
  'Squish, squish.',
  'Dough goes to bed.',
  'Into the oven.',
  'Mmm. Warm bread.',
  'A cozy loaf.',
  'Sleep tight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The town is asleep. {name} is not, yet.',
  'One little window glows. It is the bakery.',
  'Two mouse bakers wave. “Come in!”',
  'Flour falls softly, like snow.',
  '{name} squishes the soft dough.',
  'The dough sleeps under a blanket, too.',
  'The loaves go into the warm oven.',
  'The whole bakery smells warm and sweet.',
  'The bakers give {name} a tiny loaf.',
  'Warm and full, {name} falls asleep.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The whole town is asleep. Only {name}, Lumi the fox and Dream the bunny are tiptoeing down the quiet street.',
  'At the corner, one little window glows golden. A sign creaks softly: The Night Bakery.',
  'Inside are two mouse bakers in tall white hats, Mrs. Crumb and Mr. Crumb. “Come in,” they whisper.',
  'Mrs. Crumb sifts flour through a sieve. It falls softly onto the table, like snow on a quiet night.',
  '{name} pushes and folds the dough. It is soft and warm, like a pillow. Squish, fold, squish, fold.',
  'Then the dough needs a rest. Mr. Crumb tucks it under a cloth, like a blanket. “Shh. It’s growing.”',
  'Later, the puffy loaves slide into the big brick oven. The fire glows orange and crackles softly.',
  'Soon the bakery smells of warm bread and honey. Dream sniffs happily. Lumi’s tail glows a little brighter.',
  'Mrs. Crumb gives {name} a tiny loaf, still warm. “For the baker’s helper,” she smiles.',
  'Back home, cozy and full, {name} snuggles in. By morning, the whole town will have fresh bread. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is very late, and the whole town is asleep. Only {name}, Lumi the fox and Dream the bunny are tiptoeing down the quiet street, past dark houses and sleeping cats.',
  'At the corner, one little window glows warm and golden. A wooden sign creaks softly in the breeze: The Night Bakery. Open While You Sleep.',
  'Inside are two mouse bakers in tall white hats and flowery aprons, Mrs. Crumb and Mr. Crumb. “Come in, come in,” they whisper. “We bake the morning bread while the town dreams.”',
  'Mrs. Crumb sifts flour through a big round sieve. It falls slowly onto the wooden table, soft and white, like snow drifting down on a quiet night.',
  '{name} rolls up both sleeves and pushes and folds the dough. It is soft and warm, like a pillow. Squish, fold, turn. Squish, fold, turn. It is very calming.',
  'Then the dough needs a rest. Mr. Crumb tucks it under a checked cloth, like a little blanket. “Shh,” he whispers. “While it sleeps, it grows.”',
  'Later, the puffy loaves slide one by one into the big brick oven on a long wooden paddle. The fire inside glows orange and crackles softly, like a sleepy song.',
  'Soon the whole bakery smells of warm bread, honey and cinnamon. Dream sniffs happily and closes her eyes. Lumi’s tail glows a little brighter in the warmth.',
  'Mrs. Crumb wraps a tiny loaf, still warm, in a paper bag and gives it to {name}. “For the best baker’s helper we’ve ever had,” she smiles.',
  'Back home, cozy and full, {name} snuggles under the covers. Outside, the bakery window still glows. By morning, the whole town will wake to fresh bread. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is very late, and the whole town is fast asleep. Only {name}, Lumi the fox and Dream the bunny are tiptoeing down the quiet cobbled street, past dark houses, sleeping cats and a lamppost humming to itself.',
  'At the corner, one little window glows warm and golden, like a candle. A wooden sign creaks softly in the breeze: The Night Bakery. Open While You Sleep.',
  'Inside are two mouse bakers in tall white hats and flowery aprons, Mrs. Crumb and Mr. Crumb. “Come in, come in,” they whisper. “Every night we bake the morning bread while the whole town dreams.”',
  'Mrs. Crumb sifts flour through a big round sieve, tap, tap, tap. It falls slowly onto the wooden table, soft and white, like snow drifting down on a still and quiet night.',
  '{name} rolls up both sleeves and pushes and folds the dough. It is soft and warm and stretchy, like a pillow. Squish, fold, turn. Squish, fold, turn. Every push makes {name} feel a little calmer.',
  'Then the dough needs a rest. Mr. Crumb tucks it into a bowl under a checked cloth, like a little blanket. “Shh,” he whispers. “While it sleeps, it grows. Just like you.”',
  'Later, the puffy, risen loaves slide one by one into the big brick oven on a long wooden paddle. The fire inside glows orange and crackles softly, like a sleepy song in another room.',
  'Soon the whole bakery smells of warm bread, honey and a little cinnamon. Dream sniffs happily and closes her eyes. Lumi curls up by the oven, tail glowing a little brighter in the warmth.',
  'When the first loaves come out, golden and crackly, Mrs. Crumb wraps a tiny one, still warm, in a paper bag for {name}. “For the best baker’s helper we have ever had,” she smiles.',
  'Back home, cozy and full, {name} snuggles under the covers. Down the street, the bakery window still glows. By morning, the whole town will wake up to fresh bread, and nobody will know who helped. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is very late, long after bedtime, and the whole town is fast asleep. Only {name}, Lumi the fox and Dream the bunny are tiptoeing down the quiet cobbled street, past dark houses, curled-up cats and an old lamppost humming softly to itself.',
  'At the corner, one little window glows warm and golden, like a candle left burning on purpose. A painted wooden sign creaks gently in the breeze: The Night Bakery. Open While You Sleep.',
  'Inside are two mouse bakers in tall white hats and flowery aprons, Mrs. Crumb and Mr. Crumb, with flour on their whiskers. “Come in, come in,” they whisper. “Every single night, we bake the morning bread while the whole town dreams.”',
  'Mrs. Crumb sifts flour through a big round sieve, tap, tap, tap. It falls slowly onto the long wooden table, soft and white, like snow drifting down on a night so still you can hear it land.',
  '{name} rolls up both sleeves and pushes and folds the dough. It is soft and warm and stretchy, like a pillow that bounces back. Squish, fold, turn. Squish, fold, turn. With every push, {name}’s shoulders drop and breathing slows.',
  'Then the dough needs a rest. Mr. Crumb tucks it into a big bowl under a checked cloth, like a little blanket, and pats it twice. “Shh,” he whispers. “While it sleeps, it grows. Just like you do.”',
  'Later, the puffy, risen loaves slide one by one into the big brick oven on a long wooden paddle. The fire inside glows orange and crackles softly, like a sleepy song being sung in another room.',
  'Soon the whole bakery smells of warm bread, golden honey and just a little cinnamon. Dream sniffs happily and closes her eyes. Lumi curls up on the warm stones by the oven, tail glowing a little brighter.',
  'When the first loaves come out, golden and crackly and singing softly as they cool, Mrs. Crumb wraps a tiny one, still warm, in a paper bag for {name}. “For the best baker’s helper we have ever had,” she smiles.',
  'Back home, cozy and full, {name} snuggles deep under the covers. Down the street, the bakery window still glows. By morning, the whole town will wake up to fresh bread, and nobody will ever know who helped. Goodnight, little bakery.',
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
