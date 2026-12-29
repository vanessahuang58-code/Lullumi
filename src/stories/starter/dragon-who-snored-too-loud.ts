import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bedtime, {name}.',
  'SNORE! Rattle!',
  'Who snores?',
  'Up the hill.',
  'A sleepy dragon.',
  'Cold rocks. Brr.',
  'Soft moss pillow.',
  'Warm scarf.',
  'Purr… purr…',
  'Smoke ring stars.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime in the little village by the mountain. {name}, Lumi and Dream get cozy in bed.',
  'Then they hear a big sound. SNORE! It is so loud that the windows shake!',
  'SNORE! Nobody in the village can sleep. “Who is making that noise?” they ask.',
  'The noise is coming from the mountain. So {name} takes a lantern, and the friends tiptoe up the hill to see.',
  'They look in a cave. A little dragon is sleeping there! His name is Ember. SNORE! It was him!',
  '{name} looks closely. Ember is sleeping on hard, cold rocks. That is not a good bed! That’s why he snores.',
  '{name} finds some moss. It is green and very soft. They make a pillow out of it and put it under Ember’s head.',
  'Ember is cold too. So Lumi wraps a warm scarf around his neck.',
  'Now Ember is warm and comfy. His big snore turns into a soft purr, like a sleepy cat.',
  'At last, everyone in the village can sleep. Ember’s little smoke rings float over the houses. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s bedtime in the little village under the mountain. {name}, Lumi the fox and Dream the bunny snuggle under their blankets.',
  'Then: SNOOORE! The windows rattle. The teacups clink. Dream’s ears pop straight up.',
  'SNOOORE! Nobody in the village can sleep. “Where is that noise coming from?” everyone asks.',
  '{name} takes a lantern, and the friends tiptoe up the hill toward the mountain.',
  'In a cave, curled up, is Ember, a little green dragon. Every snore puffs out a cloud of smoke. He’s the one making all that noise!',
  '{name} looks closely. Ember is sleeping on hard, cold, bumpy rocks, and his nose is all stuffy. No wonder he snores!',
  '“He’s uncomfortable,” whispers {name}. So they gather soft green moss and make him a pillow.',
  'Lumi wraps a warm, woolly scarf around his neck. Dream tucks a blanket of leaves around his toes.',
  'Ember sighs and rolls onto his side. His big snore turns into a soft purr, like a lullaby.',
  'Back home, everyone sleeps. And little smoke rings float over the village, glowing like halos. Shh. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s bedtime in the little village under the mountain. The lamps are low, the cats are curled up, and {name}, Lumi the fox and Dream the bunny snuggle down under their blankets.',
  'Then: SNOOOORE! The windows rattle in their frames. The teacups clink on the shelf. A picture falls off the wall. Dream’s long ears pop straight up like two exclamation marks.',
  'SNOOOORE! Across the village, lights flick back on. Nobody can sleep. Grown-ups in nightcaps peer out of their windows. “Where is that noise coming from?”',
  '{name} lights a lantern, and the three friends put on their slippers and tiptoe up the winding path toward the mountain. The snores get louder with every step.',
  'In a cave near the top, curled up like a cat, is Ember, a little green dragon. With every snore, he puffs out a cloud of gray smoke that rolls down the hill toward the village.',
  '{name} holds up the lantern and looks closely. Poor Ember is sleeping on hard, cold, bumpy rocks, and his nose is all stuffy from the chilly mountain air. He shivers in his sleep.',
  '“He’s not snoring to be noisy,” whispers {name}. “He’s just uncomfortable.” So they gather armfuls of soft, springy moss and make him the squishiest pillow ever.',
  'Lumi wraps a warm, woolly scarf around Ember’s neck. Dream tucks a blanket of dry leaves around his little clawed toes. They tiptoe back and hold their breath.',
  'Ember sighs a long, happy sigh and rolls onto his side, cuddling the pillow. His big, rattling snore turns into a soft, gentle purr that sounds just like a lullaby.',
  'Back home, everyone in the village falls asleep at last. And all night long, little smoke rings float softly over the rooftops, glowing in the moonlight like halos.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s bedtime in the little village under the mountain. The lamps are low, the cats are curled up on the windowsills, and {name}, Lumi the fox and Dream the bunny snuggle down under their warm blankets.',
  'Then: SNOOOORE! The windows rattle in their frames. The teacups clink on the dresser. A picture slips off the wall. Dream’s long ears pop straight up like two surprised exclamation marks.',
  'SNOOOORE! All across the village, lights flick back on. Nobody can sleep a wink. Grown-ups in nightcaps peer out of their windows, frowning. “Where on earth is that noise coming from?”',
  '{name} lights a little lantern, and the three friends put on their slippers and tiptoe up the winding path toward the mountain. The snores get louder and louder with every step they take.',
  'In a cave near the top, curled up like a giant cat, is Ember, a little green dragon with a round tummy. With every snore, he puffs out a cloud of gray smoke that rolls down the hill toward the village.',
  '{name} holds up the lantern and looks closely. Poor Ember is sleeping on hard, cold, bumpy rocks, and his nose is all stuffy from the chilly mountain air. He shivers in his sleep and wriggles.',
  '“He isn’t snoring to be noisy,” whispers {name}. “He’s just uncomfortable and cold.” So they gather armfuls of soft, springy moss from the hillside and make him the squishiest pillow in the world.',
  'Lumi wraps a warm, woolly scarf around Ember’s scaly neck. Dream tucks a blanket of dry, crispy leaves around his little clawed toes. Then they tiptoe back and hold their breath.',
  'Ember sighs a long, happy sigh and rolls onto his side, cuddling the moss pillow. His big, rattling snore turns into a soft, gentle purr that rolls down the mountain like a lullaby.',
  'Back home, everyone in the village falls asleep at last, smiling. And all night long, little smoke rings float softly over the rooftops, glowing silver in the moonlight like halos.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s bedtime in the little village under the mountain. The lamps are low, the cats are curled up on the windowsills and the streets are quiet. {name}, Lumi the fox and Dream the bunny snuggle down under their warm patchwork blankets.',
  'Then: SNOOOORE! The windows rattle in their frames. The teacups clink on the dresser. A picture slips off the wall and lands with a bump. Dream’s long ears pop straight up like two very surprised exclamation marks.',
  'SNOOOORE! All across the village, lights flick back on, one after another. Nobody can sleep a wink. Grown-ups in nightcaps and dressing gowns peer out of their windows, frowning. “Where on earth is that noise coming from?”',
  '{name} lights a little lantern, and the three friends put on their slippers and tiptoe up the winding path toward the dark mountain. The snores get louder and louder with every step they take, and the ground trembles a little.',
  'In a cave near the top, curled up like a giant cat, is Ember, a little green dragon with a round tummy and tiny wings. With every snore, he puffs out a cloud of gray smoke that rolls down the hillside toward the village.',
  '{name} holds up the lantern and looks closely. Poor Ember is sleeping on hard, cold, bumpy rocks, and his nose is all stuffy from the chilly mountain air. He shivers in his sleep and wriggles, trying to get comfortable.',
  '“He isn’t snoring to be noisy,” whispers {name}. “He’s just uncomfortable and cold, and nobody has noticed.” So they gather armfuls of soft, springy moss from the hillside and make him the squishiest pillow in the whole world.',
  'Lumi wraps a warm, woolly scarf around Ember’s scaly neck, twice. Dream tucks a blanket of dry, crispy leaves around his little clawed toes. Then they tiptoe back to the cave mouth and hold their breath, waiting.',
  'Ember sighs a long, happy, smoky sigh and rolls onto his side, cuddling the moss pillow like a teddy bear. His big, rattling snore turns into a soft, gentle purr that rolls down the mountain like a lullaby.',
  'Back home, everyone in the village falls asleep at last, smiling in their beds. And all night long, little smoke rings float softly up from the mountain and over the rooftops, glowing silver in the moonlight like halos.',
];

export default {
  id: 'dragon-who-snored-too-loud',
  title: 'The Dragon Who Snored Too Loud',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'SNOOORE! Every night, the windows rattle and nobody in the village can sleep. So {name} takes a lantern up the mountain, and finds a little dragon who needs some help getting cozy.',
  lesson:
    'Sometimes someone isn’t being difficult; they just need a little kindness to feel comfortable.',
  artStyle:
    'Cozy, softly glowing bedtime picture-book art in warm watercolor and gouache: a little storybook village tucked under a dark mountain with low lamps and cats on windowsills, rattling windows and clinking teacups, grown-ups in nightcaps peering out, friends in slippers climbing a winding path with a lantern, a cave with a small round-tummied green dragon curled like a cat on bumpy rocks puffing gray smoke, a squishy moss pillow, a woolly scarf, a blanket of dry leaves, silver smoke rings floating over moonlit rooftops like halos. Night blues, lantern gold, mossy greens and soft silver. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Calm, gentle and cozy.',
  scenes: [
    'A little village under a mountain at bedtime; the child, Lumi the orange fox and Dream the white bunny snuggling under patchwork blankets.',
    'A huge snore rattling windows and teacups; Dream’s ears popping up.',
    'Lights flicking on across the village; grown-ups in nightcaps at windows.',
    'The friends in slippers climbing a winding path with a lantern.',
    'A cave with a little green dragon curled like a cat, puffing gray smoke.',
    'The dragon shivering on hard bumpy rocks with a stuffy nose.',
    'The friends gathering soft moss into a big pillow.',
    'Lumi wrapping a woolly scarf around the dragon; Dream tucking leaves around his toes.',
    'Ember rolling over to cuddle the pillow, purring softly.',
    'The sleeping village with glowing silver smoke rings floating over the rooftops.',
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
      ask: 'What should {name} bring up the mountain: a cozy blanket, or a cup of warm milk?',
      options: [
        {
          icon: '🧣',
          label: 'A cozy blanket',
          line: '{name} tucks a cozy blanket under one arm, just in case.',
        },
        {
          icon: '🥛',
          label: 'Warm milk',
          line: '{name} carries a little flask of warm milk, just in case.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} speak to the sleeping dragon: a whisper, or no words, just a gentle pat?',
      options: [
        {
          icon: '🤫',
          label: 'A whisper',
          line: '“It’s okay, Ember,” whispers {name}. “We’re here to help.”',
        },
        {
          icon: '🫳',
          label: 'A gentle pat',
          line: '{name} gives Ember’s warm, scaly nose a gentle pat. He wriggles.',
        },
      ],
    },
  ],
} satisfies StarterStory;
