import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Here is the river.',
  'Little pot. Big pot. BONG!',
  'Plip! Plop! Float.',
  'Here is {name}. Lantern.',
  '“Come close!” BONG!',
  '“Not too close.”',
  'Bump. Tink!',
  'Big bong, big wave.',
  'Small bong. Sorry.',
  'Here is Pottle. Tink, tink.',
  'Bong… softly.',
  'Here is the shelf.',
  'Goodnight, pots.',
  'Goodnight, {name}. Bong.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Here is the Milkwater River. Here is the moon.',
  'Here is Dimity, a little pot made of clay. Here is Bosworth, a big pot made of metal. BONG!',
  'The pots are for sale by the river. A sleepy goat bumps the table. Plip! Plop! Both pots fall in and float away.',
  'Here is {name}, walking home with a lantern. “I will walk next to you, all the way home.”',
  '“Float close to me, little pot!” says Bosworth. BONG!',
  '“Thank you,” says Dimity. “But you are hard metal, and I am clay. If you bump me, I could crack.”',
  'Bosworth wants to keep her safe, so he floats closer anyway. Bump. Tink! A tiny bit of Dimity chips off.',
  '{name} sees why they bump. Every big BONG makes a big wave. The wave pushes the pots together.',
  'Bosworth is very quiet. “I only wanted to help,” he says, in a very small voice. Bong.',
  'Here is Pottle, an old clay flowerpot. Pottle is clay, just like Dimity. They touch. Tink, tink. No cracks.',
  'Now Bosworth knows what to do. He floats a little way off and hums very softly. No big waves. Dimity is safe.',
  'Here is the house of the Potter, who makes pots. Here is the shelf. {name} lifts up each pot.',
  'Goodnight, Pottle. Goodnight, Dimity. Goodnight, Bosworth.',
  'Goodnight, little space between them, so nobody gets bumped. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is the Milkwater River, slow and silver. Here is the moon. Here is the Night Market, packing up.',
  'Here is Dimity Claybury, a little clay pot with a thumbprint. Here is Bosworth Bongle, a big brass pot. BONG!',
  'A sleepy goat yawns and bumps the stall. Plip! Plop! Both pots tumble into the river and float away.',
  'Here is {name}, walking home along the bank with a lantern. “I will walk with you, all the way home.”',
  '“Float close to me, little pot!” booms Bosworth. “I am big and strong. I will keep you safe!” BONG!',
  '“Thank you,” whispers Dimity. “But you are brass, and I am clay. If you bump me, I might crack.”',
  'Bosworth floats closer anyway, to keep Dimity safe from a log. Bump. Tink! A tiny chip. Dimity wobbles.',
  '{name} watches the water. Every big, happy BONG makes a big wave. “Bosworth, it’s your hugs that bump.”',
  'Bosworth is very quiet for a long time. Then, very small: “Bong. I only wanted to help.”',
  'Here is Pottle, an old clay flowerpot with a snail asleep inside. Tink, tink, says Pottle. Nobody cracks.',
  'Bosworth floats one lily pad away. He hums a low, soft lullaby. Bong… bong… Just little ripples now.',
  'Here is the Potter’s cottage. Here is the shelf. {name} lifts each pot up, one by one.',
  'Goodnight, Pottle and the sleeping snail. Goodnight, Dimity, with your thumbprint. Goodnight, Bosworth, at the far end.',
  'Goodnight, little space between them. Goodnight, lantern. Goodnight, {name}. And very softly, from the shelf: bong.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is the Milkwater River, slow and silver. Here is the round, quiet moon. Here is the Night Market by the water, packing up its stalls for bed.',
  'Here is Dimity Claybury, a little clay pot with the potter’s thumbprint on her side. Here is Bosworth Bongle, a big shiny brass pot. When he laughs, he goes BONG!',
  'A sleepy goat yawns, stretches, and bumps the pot stall. Plip! Plop! Both pots tumble into the river and float gently away under the stars.',
  'Here is {name}, walking home along the riverbank with a lantern, in slippers. “Don’t worry, pots. I will walk with you, all the way home.”',
  '“Float close to me, little pot!” booms Bosworth. “I am big and strong and shiny. Nothing will hurt you while I am here!” BONG! The water ripples.',
  '“Thank you, Bosworth,” whispers Dimity. “You are very kind. But you are brass, and I am clay. If you bump into me, even by accident, I might crack.”',
  'A floating log drifts near. Bosworth swoops closer to protect Dimity. Bump. Tink! A tiny chip falls off her rim. Dimity wobbles, and counts the stars to stay calm.',
  '{name} holds the lantern low over the water and watches. Every big, happy BONG makes a big wave. “Bosworth,” says {name} gently, “it’s your hugs that bump.”',
  'Bosworth is very quiet for a long, long time. His shine looks a little less shiny. Then, very small: “Bong. I only wanted to help.”',
  'Here is Pottle, an old clay flowerpot, with a snail asleep inside. Pottle bobs up beside Dimity. Tink, tink. They clink, and nobody cracks. Clay and clay.',
  'Bosworth floats one lily pad away, close enough to see, far enough to be safe. He hums a low, soft lullaby. Bong… bong… Only little ripples now.',
  'Here is the Potter’s cottage, with one window glowing. Here is the long wooden shelf. {name} lifts each pot out of the river, one by one, and dries it.',
  'Goodnight, Pottle and the snail. Goodnight, Dimity, with your thumbprint and your tiny chip. Goodnight, Bosworth, at the far end, with a folded tea towel between.',
  'Goodnight, little space between big and small. Goodnight, river. Goodnight, lantern. Goodnight, {name}. And from the end of the shelf, very, very softly: bong.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is the Milkwater River, slow and silver. Here is the round, quiet moon. Here is the Night Market by the water, folding its awnings and packing up its stalls for bed.',
  'Here is Dimity Claybury, a little clay pot with the potter’s thumbprint on her side and a sprig of mint inside. Here is Bosworth Bongle, a big shiny brass pot. When he laughs, he goes BONG!',
  'A sleepy goat yawns, stretches a long stretch, and bumps the pot stall. Plip! Plop! Both pots tumble off the edge into the river and float gently away under the stars.',
  'Here is {name}, walking home along the riverbank with a lantern, in pyjamas and slippers. “Don’t worry, pots. I will walk with you, all the way home to the Potter.”',
  '“Float close to me, little pot!” booms Bosworth. “I am big and strong and shiny. Nothing in this whole river will hurt you while I am here!” BONG! The water ripples outward.',
  '“Thank you, Bosworth,” whispers Dimity. “You are very kind. But you are brass, and I am clay. If you bump into me, even by accident, even a friendly bump, I might crack.”',
  'A floating log drifts near. Bosworth swoops closer to protect Dimity. Bump. Tink! A tiny chip falls off her rim and sinks. Dimity wobbles, and softly counts the stars to stay calm.',
  '{name} holds the lantern low over the water and watches carefully. Every big, happy BONG makes a big wave, and every wave rocks Dimity. “Bosworth,” says {name} gently, “it’s your hugs that bump.”',
  'Bosworth is very quiet for a long, long time. Even his shine looks a little less shiny. Then, in the smallest voice a big brass pot can make: “Bong. I only wanted to help.”',
  'Here is Pottle, an old clay flowerpot, with a snail asleep inside. Pottle bobs up beside Dimity. Tink, tink. They clink together, side by side, and nobody cracks. Clay and clay. Just right.',
  'Bosworth floats one lily pad away, close enough to see, far enough to be safe. He hums a low, soft lullaby for both of them. Bong… bong… Only little ripples now, like a rocking cradle.',
  'Here is the Potter’s cottage, with one window still glowing. Here is the long wooden shelf by the door. {name} lifts each pot out of the river, one by one, and dries it with a tea towel.',
  'Goodnight, Pottle and the sleeping snail. Goodnight, Dimity, with your thumbprint and your tiny chip. Goodnight, Bosworth, at the far end of the shelf, with a folded tea towel in between.',
  'Goodnight, little space between the big and the small. Goodnight, river. Goodnight, lantern. Goodnight, {name}. And from the far end of the shelf, very, very softly, so nobody wobbles: bong.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is the Milkwater River, slow and silver, curling past the reeds. Here is the round, quiet moon. Here is the Night Market by the water, folding its striped awnings and packing up its stalls for bed.',
  'Here is Dimity Claybury, a little clay pot with the potter’s thumbprint on her side and a sprig of mint inside. Here is Bosworth Bongle, a big brass pot, polished like a second moon. When he laughs, he goes BONG!',
  'A sleepy goat yawns, stretches a long, creaky stretch, and bumps the pot stall with her bottom. Plip! Plop! Both pots tumble off the edge into the river and float gently away under the stars.',
  'Here is {name}, walking home along the riverbank with a lantern, in pyjamas and fluffy slippers. “Don’t worry, pots. I will walk beside you, all the way home to the Potter’s cottage.”',
  '“Float close to me, little pot!” booms Bosworth. “I am big and strong and very shiny. Nothing in this whole river will hurt you while I am here!” BONG! The water ripples outward in wide rings.',
  '“Thank you, Bosworth,” whispers Dimity. “You are truly kind. But you are brass, and I am clay. If you bump into me, even by accident, even a friendly, happy bump, I might crack.”',
  'A floating log drifts near. Bosworth swoops closer to protect Dimity from it. Bump. Tink! A tiny chip falls off her rim and sinks out of sight. Dimity wobbles, and softly counts the stars to stay calm.',
  '{name} holds the lantern low over the water and watches carefully. Every big, happy BONG makes a big wave, and every wave rocks little Dimity. “Bosworth,” says {name} gently, “it isn’t the log. It’s your hugs that bump.”',
  'Bosworth is very quiet for a long, long time. Even his shine looks a little less shiny. Then, in the smallest voice a big brass pot can possibly make: “Bong. I only wanted to help. I only wanted to be near.”',
  'Here is Pottle, an old clay flowerpot, with a snail asleep inside. Pottle bobs up beside Dimity. Tink, tink. They clink together, side by side, rim to rim, and nobody cracks. Clay and clay. Just the right strength for each other.',
  'Bosworth floats one lily pad away, close enough to see, far enough to be safe. He hums a low, soft lullaby for both of them. Bong… bong… bong… Only little ripples now, rocking the pots like a cradle.',
  'Here is the Potter’s cottage, with one window still glowing. Here is the long wooden shelf by the door. {name} lifts each pot out of the river, one by one, and dries it carefully with a checked tea towel.',
  'Goodnight, Pottle and the sleeping snail. Goodnight, Dimity, with your thumbprint and your tiny new chip. Goodnight, Bosworth, at the far end of the shelf, with a folded tea towel in between, just in case.',
  'Goodnight, little space between the big and the small, where friends can still see each other. Goodnight, river. Goodnight, lantern. Goodnight, {name}. And from the far end of the shelf, very, very softly, so nobody wobbles: bong.',
];

export default {
  id: 'dimity-claybury-floats-home',
  title: 'Dimity Claybury Floats Home (Not Too Close, Bosworth)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'hushed-list',
  touches: ['objects-with-feelings', 'slow-down'],
  source: { tale: 'The Two Pots', origin: "Aesop's Fables (Townsend no. 83)" },
  blurb:
    'A little clay pot and a big, booming brass pot float down the Milkwater River at bedtime. Bosworth wants to keep Dimity safe, but every happy BONG makes a wave. A hushed goodnight with {name} and a lantern.',
  lesson:
    'Friends of the same strength can bump without breaking, and big friends can love small ones from a gentle distance.',
  artStyle:
    'Soft, hushed bedtime watercolor with fine ink lines and lots of deep indigo night, the moon and the child’s lantern making warm golden pools of light on a slow silver river edged with reeds, lily pads and fireflies; a little Night Market of striped awnings at the start and a stone Potter’s cottage with one glowing window and a long wooden shelf at the end. Palette of indigo, slate blue, moonlight cream, terracotta and warm brass gold. Dimity Claybury is a small round terracotta pot with a darker thumbprint on her side, a tiny chip on her rim after page seven, a sprig of mint poking out, and two dot eyes. Bosworth Bongle is a big, round, very shiny brass cooking pot with two curly handles like ears and a wide happy mouth; drawn ripples ring out from him whenever he bongs, smaller each time by the end. Pottle is an old mossy clay flowerpot with a sleeping lilac-shelled snail inside. The sleepy goat is shaggy and cream. The child wears pyjamas and fluffy slippers and carries a round paper lantern.',
  scenes: [
    'A slow silver river under a round moon; a little night market of striped awnings packing up by the water.',
    'Dimity the small clay pot and Bosworth the big shiny brass pot side by side on a market stall; ripples of BONG around Bosworth.',
    'A sleepy shaggy goat yawning and bumping the stall; both pots plopping into the river.',
    'The child in pyjamas and slippers with a paper lantern on the riverbank, beside the two floating pots.',
    'Bosworth booming proudly, ripples rolling out; Dimity bobbing on the waves.',
    'Dimity whispering to Bosworth, a little worried; reeds and fireflies around them.',
    'A log drifting by; Bosworth swooping close; a tiny chip falling from Dimity’s rim with a small “tink”.',
    'The child holding the lantern low, watching big waves spread out from Bosworth.',
    'Bosworth floating very still and a little dull, small and sorry; Dimity looking back at him kindly.',
    'Pottle the mossy flowerpot with a sleeping snail bobbing up beside Dimity, the two clinking rims gently.',
    'Bosworth one lily pad away, humming, with tiny soft ripples; Dimity and Pottle rocking gently.',
    'The Potter’s stone cottage with one glowing window; the child lifting the pots onto a long wooden shelf and drying them.',
    'The shelf: Pottle and the snail, Dimity, a folded tea towel, then Bosworth at the far end, all with sleepy eyes.',
    'The quiet shelf in moonlight, the lantern dimmed, the child yawning in the doorway, a tiny soft “bong” drawn above Bosworth.',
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
      ask: 'How should {name} hold the lantern: up high like a star, or low over the water?',
      options: [
        {
          icon: '⭐',
          label: 'Up high',
          line: '{name} holds the lantern up high, and the two pots shine.',
        },
        {
          icon: '🏮',
          label: 'Low by the water',
          line: '{name} holds the lantern low, and the river glows gold.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Bosworth feels sad. Should {name} pat his handle, or hum him a little tune?',
      options: [
        {
          icon: '🤲',
          label: 'Pat his handle',
          line: '{name} reaches out and pats Bosworth’s handle. Just then, something else floats by.',
        },
        {
          icon: '🎵',
          label: 'Hum a tune',
          line: '{name} hums a little tune for Bosworth. Just then, something else floats by.',
        },
      ],
    },
  ],
} satisfies StarterStory;
