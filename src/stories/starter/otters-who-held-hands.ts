import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The sea, {name}.',
  'Hello, Pebble.',
  'Drift away?',
  'Hold paws.',
  'Kelp blanket.',
  'Rock, rock.',
  'Stars come out.',
  'Hush, waves.',
  'Paws together.',
  'Goodnight, otters.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'The sun is going down. {name}, Lumi and Dream float on a little raft in the quiet sea.',
  'A baby otter swims up to them. She floats on her back. “Hello! I’m Pebble,” she says.',
  'Pebble is worried. Otters sleep on top of the water. “What if I float away from Mama when I’m asleep?” she asks.',
  '“We hold paws when we sleep,” says Mama otter. “Then nobody can float away.”',
  'Next, the otters wrap long, green seaweed around them. It grows up from the bottom of the sea, so it holds them in one place. It’s like a cozy blanket.',
  'The waves rock them gently. Up and down. Up and down.',
  'It gets dark. One by one, the stars come out.',
  'The sea says, “Hush, hush.” Pebble holds Mama’s paw. She isn’t worried now. Her eyes start to close.',
  '{name} holds Lumi’s paw, and Lumi holds Dream’s paw, just like the otters. Now nobody will float away.',
  'They all float together under the moon, fast asleep. Goodnight, Pebble. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At sunset, {name}, Lumi the fox and Dream the bunny float on a little raft in a quiet, golden bay.',
  'A baby sea otter pops up beside them. “Hello! I’m Pebble,” she says, floating on her back.',
  'But Pebble looks worried. “I don’t want to fall asleep. What if I drift away from Mama in the night?”',
  'Mama otter floats over. “Sea otters hold paws when they sleep,” she says softly, “so nobody drifts away.”',
  'Then the otters wrap themselves in strands of soft green kelp, like a cozy blanket tied to the sea floor.',
  'The waves rock them, slow and gentle. Up and down. Up and down. The water goes from gold to pink to blue.',
  'One by one, the stars come out. A seal on a rock sings a low, sleepy song.',
  'The sea whispers, “Hush, hush.” Pebble’s eyes get heavy. She holds Mama’s paw tight.',
  '{name} holds Lumi’s paw, and Lumi holds Dream’s. Now nobody will drift away.',
  'The otters and the friends float together under the moon, paws held, fast asleep. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At sunset, {name}, Lumi the fox and Dream the bunny float on a little wooden raft in a quiet bay, where tall green kelp sways under the water like an underwater forest.',
  'A baby sea otter pops up beside the raft, whiskers dripping. “Hello! I’m Pebble,” she says, floating on her back with her paws on her fluffy tummy.',
  'But Pebble looks worried. “I don’t want to fall asleep,” she says. “What if the waves carry me far away from Mama while I’m dreaming?”',
  'Mama otter floats over slowly. “Don’t worry, little one,” she says softly. “Sea otters hold paws when they sleep, so nobody drifts away. We’ve always done it.”',
  'Then the otters roll themselves up in long strands of soft green kelp, which is rooted to the sea floor, like a cozy blanket that stays in one place.',
  'The waves rock them, slow and gentle. Up and down. Up and down. The water changes from gold to pink to deep, soft blue, as the sun slips away.',
  'One by one, the stars come out above the bay, and the moon rises like a silver boat. On a rock nearby, an old seal sings a low, sleepy song.',
  'The sea whispers, “Hush, hush, hush,” against the raft. Pebble’s eyes get heavier and heavier. She holds Mama’s paw tight, and her worried face goes smooth and calm.',
  '{name} reaches out and holds Lumi’s paw, and Lumi holds Dream’s. “Just like the otters,” whispers {name}. Now nobody will drift away, not tonight.',
  'The otters and the friends float together under the moon, paws held, rocking on the gentle sea, fast asleep. Goodnight, Pebble. Goodnight, sea. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At sunset, {name}, Lumi the fox and Dream the bunny float on a little wooden raft in a quiet bay, where tall green kelp sways beneath the water like an underwater forest, and the air smells of salt.',
  'A baby sea otter pops up beside the raft, whiskers dripping and eyes shining. “Hello! I’m Pebble,” she says, floating on her back with her little paws folded on her fluffy tummy.',
  'But Pebble looks worried, and her whiskers droop. “I don’t want to fall asleep,” she says. “What if the waves carry me far, far away from Mama while I’m dreaming?”',
  'Mama otter floats over slowly. “Don’t worry, little one,” she says softly. “Sea otters hold paws when they sleep, so nobody drifts away. Otters have always done it, for as long as there have been otters.”',
  'Then the otters roll themselves up in long strands of soft green kelp, which is rooted deep down on the sea floor. It’s like wrapping up in a cozy blanket that won’t float off.',
  'The waves rock them, slow and gentle. Up and down. Up and down. The water changes from gold to pink to a deep, soft blue, as the sun slips quietly below the edge of the sea.',
  'One by one, the stars come out above the bay, and the moon rises like a little silver boat. On a rock nearby, an old gray seal sings a low, rumbly, sleepy song.',
  'The sea whispers, “Hush, hush, hush,” against the sides of the raft. Pebble’s eyes get heavier and heavier. She holds Mama’s paw tight, and her worried little face goes smooth and calm.',
  '{name} reaches out and holds Lumi’s warm paw, and Lumi holds Dream’s soft one. “Just like the otters,” whispers {name}. Now nobody will drift away. Not tonight.',
  'The otters and the friends float together under the moon, paws held, rocking gently on the quiet sea, fast asleep. Goodnight, Pebble. Goodnight, Mama otter. Goodnight, sea. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'At sunset, {name}, Lumi the fox and Dream the bunny float on a little wooden raft in a quiet bay, where tall green kelp sways beneath the water like a secret underwater forest, and the warm air smells of salt and seaweed.',
  'A baby sea otter pops up beside the raft, whiskers dripping and dark eyes shining. “Hello! I’m Pebble,” she says, floating on her back with her little paws folded neatly on her fluffy round tummy.',
  'But Pebble looks worried, and her whiskers droop. “I don’t want to fall asleep,” she says in a small voice. “What if the waves carry me far, far away from Mama while I’m dreaming, and I wake up all alone?”',
  'Mama otter floats over slowly, smiling. “Don’t worry, little one,” she says softly. “Sea otters hold paws when they sleep, so nobody drifts away. Otters have always done it, for as long as there have been otters and oceans.”',
  'Then the otters roll themselves up in long, ribbony strands of soft green kelp, which is rooted deep down on the sea floor. It’s like wrapping up in a cozy blanket that is tied safely in place and won’t float off.',
  'The waves rock them, slow and gentle. Up and down. Up and down. The water changes from gold to pink to a deep, soft blue, as the sun slips quietly below the edge of the sea and the first cool breeze arrives.',
  'One by one, the stars come out above the bay, and the moon rises like a little silver boat. On a smooth rock nearby, an old gray seal lifts her nose and sings a low, rumbly, sleepy song to the sky.',
  'The sea whispers, “Hush, hush, hush,” against the wooden sides of the raft. Pebble’s eyes get heavier and heavier. She holds Mama’s paw tight, and her worried little face goes smooth and calm and still.',
  '{name} reaches out and holds Lumi’s warm paw, and Lumi holds Dream’s soft one, so the three of them make a little chain. “Just like the otters,” whispers {name}. Now nobody will drift away. Not tonight.',
  'The otters and the friends float together under the moon, paws held, rocking gently on the quiet, silvery sea, fast asleep and dreaming. Goodnight, Pebble. Goodnight, Mama otter. Goodnight, sea. Goodnight.',
];

export default {
  id: 'otters-who-held-hands',
  title: 'The Otters Who Held Hands',
  mood: 'bedtime',
  genre: 'sleepy',
  blurb:
    'At sunset in a quiet bay, a baby otter named Pebble is scared to fall asleep in case she drifts away. Mama otter shares a gentle secret: sea otters hold paws when they sleep.',
  lesson:
    'Holding on to the ones we love helps us feel safe enough to rest. (True fact: sea otters really do hold paws while they sleep.)',
  artStyle:
    'Soft, glowing bedtime picture-book art in gentle watercolor with calm, flowing lines: a quiet bay at sunset turning gold, pink and deep blue, a small wooden raft, an underwater kelp forest swaying below, a fluffy baby sea otter floating on her back beside her mother, otters wrapped in ribbons of green kelp, a silver crescent moon like a boat, stars appearing one by one, an old gray seal singing on a smooth rock, friends holding paws in a chain on the raft. Sunset golds and pinks melting into soft navy and moonlit silver. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Peaceful, cozy and slow.',
  scenes: [
    'A quiet golden bay at sunset; the child, Lumi the orange fox and Dream the white bunny on a small wooden raft; kelp swaying below.',
    'A fluffy baby sea otter popping up beside the raft, floating on her back.',
    'Pebble looking worried, whiskers drooping.',
    'Mama otter floating over and gently taking Pebble’s paw.',
    'The otters wrapping themselves in ribbons of green kelp.',
    'Gentle waves rocking the raft as the sky turns pink and blue.',
    'Stars appearing and a moon like a silver boat; a seal singing on a rock.',
    'Pebble’s eyes closing, holding Mama’s paw.',
    'The child holding Lumi’s paw and Lumi holding Dream’s, a little chain.',
    'Otters and friends floating asleep together under the moon.',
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
      ask: 'What should {name} say to worried Pebble: “We’ll stay close,” or “Let’s ask your mama”?',
      options: [
        {
          icon: '🤍',
          label: 'We’ll stay close',
          line: '“We’ll stay close by,” whispers {name}. Pebble smiles a little.',
        },
        {
          icon: '🦦',
          label: 'Ask your mama',
          line: '“Let’s ask your mama,” says {name} softly. Pebble nods.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} watch as the sky gets dark: the first star, or the moon rising?',
      options: [
        {
          icon: '⭐',
          label: 'The first star',
          line: '{name} spots the very first star and makes a quiet, sleepy wish.',
        },
        {
          icon: '🌙',
          label: 'The moon rising',
          line: '{name} watches the moon rise slowly over the water, silver and calm.',
        },
      ],
    },
  ],
} satisfies StarterStory;
