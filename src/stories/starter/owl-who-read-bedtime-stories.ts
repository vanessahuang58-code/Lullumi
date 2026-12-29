import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, owl.',
  'Uh-oh. No glasses.',
  'We can help!',
  'Not here.',
  'Not here.',
  'Shh. Hedgehog.',
  'Look! Her head!',
  'Story time.',
  'Yawn, yawn.',
  'Dim, dim.',
  'Sleepy {name}.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Grandma Hoo is an owl. She reads bedtime stories to the animals every night.',
  'But tonight she can’t find her glasses. She can’t read without them!',
  '“We’ll help you look,” says {name}. Lumi and Dream help too.',
  'They look in the soft moss. They only find a snail, fast asleep.',
  'They look by the pond. No glasses here.',
  'They look in the leaves. They only find a hedgehog, fast asleep.',
  '{name} looks up. The glasses are on Grandma Hoo’s head!',
  'Now she can read! Everyone snuggles up, and Grandma Hoo opens her big book.',
  'She reads very slowly. The baby rabbits yawn.',
  'The Moonmoths make their lights go low.',
  'The last story is about a child who helped an owl. It’s about {name}!',
  '{name}’s eyes close. Goodnight, Grandma Hoo. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In the old oak tree lives Grandma Hoo, an owl who reads bedtime stories.',
  'Tonight the forest babies are waiting. But Grandma Hoo has lost her reading glasses.',
  '“We’ll help you look,” says {name}. Lumi’s tail glows softly to light the way.',
  'They peek into the mossy nook. There is only a snail, fast asleep.',
  'They look by the pond. Two round moons shine in the water, but no glasses.',
  'They peek into a pile of leaves. A hedgehog snores, curled up like a ball.',
  '{name} looks up and smiles. The glasses are on top of Grandma Hoo’s head!',
  'Everyone snuggles onto the branches. Grandma Hoo opens her big, soft book.',
  'She reads slowly. The baby rabbits yawn. The mice curl up in a knot of moss.',
  'The Moonmoths dim their wings, one by one, like little lamps turning low.',
  'The last story is about a child named {name}, who helped a sleepy owl.',
  '{name}’s eyes close. “Goodnight,” whispers Grandma Hoo. “Sweet dreams, {name}.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In the hollow of the old oak tree lives Grandma Hoo, a soft grey owl who reads bedtime stories to the forest babies every single night.',
  'Tonight the baby rabbits, mice and squirrels are waiting on the branches. But Grandma Hoo is fluttering about. “Oh dear,” she hoots. “I’ve lost my reading glasses.”',
  '“Don’t worry, we’ll help you look,” says {name} gently. Lumi the fox and Dream the bunny nod, and Lumi’s tail glows softly to light the way.',
  'First they peek into the mossy nook at the bottom of the tree. It is soft and green and quiet, but there is only a little snail inside, fast asleep.',
  'Next they look by the still, dark pond. Two round moons shine back from the water, like a pair of glasses. But they are only the moon and its reflection.',
  'Then they tiptoe to a pile of crunchy leaves. Shh. A tiny hedgehog is curled up in a ball, snoring softly. No glasses there either.',
  '{name} looks up at Grandma Hoo and starts to smile. There, perched right on top of her feathery head, are her reading glasses. They were there all along!',
  'Grandma Hoo laughs a soft, hooting laugh and pops them on. Everyone snuggles onto the branches, and she opens her big, soft storybook.',
  'She reads in a slow, quiet voice. The baby rabbits yawn. The mice curl up in a knot of moss. The squirrels wrap their fluffy tails around themselves.',
  'The Moonmoths dim their glowing wings, one by one, like little lamps being turned down low. The forest grows quiet and dark and cozy.',
  'The very last story is about a kind child named {name}, who helped a sleepy old owl find her glasses. {name}’s eyes feel heavy and warm.',
  'Lumi and Dream walk {name} home and tuck the blanket in. “Goodnight,” hoots Grandma Hoo softly from the oak. “Sweet dreams, {name}.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In the hollow of the old oak tree lives Grandma Hoo, a soft grey owl with a speckled chest. Every single night, she reads bedtime stories to all the forest babies.',
  'Tonight the baby rabbits, mice and squirrels are waiting on the branches, wrapped in their leaf blankets. But Grandma Hoo is fluttering about. “Oh dear, oh dear,” she hoots. “I’ve lost my reading glasses.”',
  '“Don’t worry, Grandma Hoo. We’ll help you look,” says {name} gently. Lumi the fox and Dream the bunny nod, and Lumi’s tail begins to glow softly, lighting the way through the dark.',
  'First they peek into the mossy nook at the bottom of the tree. It is soft and green and very quiet. But there is only a little snail inside, tucked into its shell, fast asleep.',
  'Next they look by the still, dark pond. Two round moons shine back from the water, side by side, just like a pair of glasses. But they are only the moon and its own reflection.',
  'Then they tiptoe over to a pile of crunchy autumn leaves. Shh. A tiny hedgehog is curled up in a prickly ball inside, snoring softly. There are no glasses there either.',
  '{name} looks up at Grandma Hoo and starts to smile. There, perched right on top of her feathery head, are her little round reading glasses. They were there all along!',
  'Grandma Hoo laughs a soft, hooting laugh and pops them onto her beak. Everyone snuggles onto the branches, close together, and she opens her big, soft, well-loved storybook.',
  'She reads in a slow, quiet voice, like a gentle breeze. The baby rabbits yawn. The mice curl up in a knot of moss. The squirrels wrap their fluffy tails around themselves like scarves.',
  'The Moonmoths dim their glowing wings, one by one, like little lamps being turned down low. The forest grows quiet and dark and cozy, and the only sound is Grandma Hoo’s soft voice.',
  'The very last story is about a kind child named {name}, who helped a sleepy old owl find her glasses on a quiet night. {name}’s eyes feel heavy and warm, like a blanket.',
  'Lumi and Dream walk {name} home through the moonlight and tuck the blanket in snugly. “Goodnight,” hoots Grandma Hoo softly from the old oak. “Sweet dreams, {name}.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In the hollow of the old oak tree, high above the forest floor, lives Grandma Hoo, a soft grey owl with a speckled chest and kind golden eyes. Every single night, she reads bedtime stories to all the forest babies.',
  'Tonight the baby rabbits, mice and squirrels are already waiting on the branches, wrapped in their little leaf blankets. But Grandma Hoo is fluttering about her hollow. “Oh dear, oh dear,” she hoots. “I’ve lost my reading glasses, and without them the words all wiggle.”',
  '“Don’t worry, Grandma Hoo. We’ll help you look,” says {name} gently. Lumi the fox and Dream the bunny nod at once, and Lumi’s tail begins to glow softly, like a lantern, lighting the way through the dark and quiet wood.',
  'First they peek into the mossy nook at the bottom of the tree, where the roots curl like fingers. It is soft and green and very quiet in there. But there is only a little snail inside, tucked into its shell, fast asleep.',
  'Next they look by the still, dark pond, where the reeds are whispering. Two round moons shine back from the water, side by side, looking just like a pair of glasses. But they are only the moon and its own reflection, rippling gently.',
  'Then they tiptoe over to a pile of crunchy autumn leaves, as quietly as they can. Shh. A tiny hedgehog is curled up in a prickly ball inside, snoring softly, with its little nose twitching. There are no glasses there either.',
  '{name} looks up at Grandma Hoo, who is still peering about in the branches, and starts to smile. There, perched right on top of her feathery head, are her little round reading glasses. They have been there all along!',
  'Grandma Hoo laughs a soft, hooting laugh and pops them onto her beak. “Silly old me,” she says. Everyone snuggles onto the branches, close together and warm, and she opens her big, soft, well-loved storybook.',
  'She reads in a slow, quiet voice, like a gentle breeze moving through the leaves. The baby rabbits yawn wide yawns. The mice curl up together in a knot of moss. The squirrels wrap their fluffy tails around themselves like scarves.',
  'The Moonmoths dim their glowing wings, one by one, like little lamps being turned down low in a sleepy house. The forest grows quiet and dark and cozy, and the only sound left is Grandma Hoo’s soft, slow voice.',
  'The very last story of the night is about a kind child named {name}, who helped a sleepy old owl find her glasses on a quiet, moonlit night. As Grandma Hoo reads it, {name}’s eyes feel heavy and warm, like a soft blanket.',
  'Lumi and Dream walk {name} home through the silver moonlight and tuck the blanket in snugly, right up to the chin. From far away in the old oak, Grandma Hoo hoots one last time, softly. “Goodnight, little helper. Sweet dreams, {name}.”',
];

export default {
  id: 'owl-who-read-bedtime-stories',
  title: 'The Owl Who Read Bedtime Stories',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'Every night Grandma Hoo the owl reads bedtime stories to the forest babies, but tonight she can’t find her reading glasses anywhere. You, Lumi and Dream go on a quiet, moonlit search.',
  lesson:
    'Staying calm and looking carefully helps us find what we need, and helping others feels cozy.',
  artStyle:
    'Soft, cozy bedtime picture-book art in gentle watercolor and colored pencil: a huge old oak tree at night with a warm glowing hollow, Grandma Hoo a round soft grey owl with a speckled chest, golden eyes and little round glasses, baby rabbits, mice and squirrels wrapped in leaf blankets on the branches, a mossy nook with a sleeping snail, a still pond reflecting the moon twice, a hedgehog asleep in autumn leaves, glowing Moonmoths dimming their wings. Deep blue, moss green, warm amber and silver. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Calm, hushed and snuggly.',
  scenes: [
    'A huge old oak at night with a glowing hollow; Grandma Hoo the grey owl with a big storybook.',
    'Forest babies waiting on branches in leaf blankets; Grandma Hoo fluttering, looking for her glasses.',
    'The child, Lumi the orange fox and Dream the white bunny offering to help, Lumi’s tail glowing.',
    'A mossy nook between tree roots with a little snail asleep inside.',
    'A still pond reflecting the moon twice, side by side like a pair of glasses.',
    'A tiny hedgehog curled up asleep in a pile of autumn leaves.',
    'The child smiling and pointing up: the glasses perched on top of Grandma Hoo’s head.',
    'Everyone snuggled on the branches as Grandma Hoo opens her big book, glasses on.',
    'Baby rabbits yawning, mice curled in moss, squirrels wrapped in their tails.',
    'Moonmoths dimming their glowing wings; the forest growing dark and cozy.',
    'Grandma Hoo reading the last story; the child’s eyes growing heavy.',
    'The child tucked into bed at home; the old oak glowing far away in the moonlight.',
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
      ask: 'What should {name} bring on the search: a cozy scarf, or a little jar of starlight?',
      options: [
        {
          icon: '🧣',
          label: 'A cozy scarf',
          line: '{name} wraps a cozy scarf around and around. The night air feels soft and warm now.',
        },
        {
          icon: '✨',
          label: 'A jar of starlight',
          line: '{name} carries a little jar of starlight. It glows like a nightlight in the dark wood.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} ask Grandma Hoo to read first: the sleepy sea, or the twinkly stars?',
      options: [
        {
          icon: '🌊',
          label: 'The sleepy sea',
          line: 'Grandma Hoo reads about the sea, where the waves rock the little boats to sleep. Swish, swish.',
        },
        {
          icon: '⭐',
          label: 'The twinkly stars',
          line: 'Grandma Hoo reads about the stars, who blink slowly, one by one, as they fall asleep.',
        },
      ],
    },
  ],
} satisfies StarterStory;
