import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moonbeam can’t sleep.',
  'No stars. So dark.',
  'Old Hoot is snoring.',
  'Shh. Let him sleep.',
  'Yawn! Twinkle! A star!',
  '“Yawn again!” says {name}.',
  'Yawn! Yawn! Stars!',
  'Everyone yawns!',
  'Hoot yawns. The moon!',
  'Soft and glowy.',
  'Snuggle in the hay.',
  'Goodnight, stars. Yawn.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s bedtime for Moonbeam, the baby unicorn. {name} and Dream are in the soft hay next to her.',
  '“I can’t sleep,” says Moonbeam. “It’s too dark. There are no stars tonight.”',
  'They go to see Old Hoot the owl. It’s his job to light the stars every night. But he is asleep! Snore, snore.',
  '“Shh,” says Dream. “Let’s not wake him. He’s tired.”',
  'Then Moonbeam yawns a big yawn. Her horn glows. Twinkle! A new star comes out in the sky!',
  '“Moonbeam!” says {name}. “When you yawn, you make a star!”',
  'So Moonbeam yawns again. Twinkle! Then {name} yawns, and Dream yawns. Twinkle, twinkle! Each yawn makes one more star.',
  'Yawns are catching! Soon the sheep yawn. The frogs yawn. The rabbits yawn. Now the sky is full of stars.',
  'Then Old Hoot yawns in his sleep. It’s the biggest yawn of all. And up comes the moon!',
  'Now it isn’t dark. Everything glows softly. Moonbeam’s eyes start to close.',
  'They walk slowly back to the hay. Moonbeam curls up with {name} and Dream.',
  '“Goodnight, stars,” says Moonbeam. If you yawn now, maybe you’ll make a star too. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Lullaby Meadow, the sun has gone down. Moonbeam the baby unicorn should be fast asleep, but she is wide awake. {name} and Dream are tucked into the soft hay beside her.',
  '“I can’t sleep,” whispers Moonbeam. “The sky is much too dark. The stars haven’t come out tonight.”',
  'So they tiptoe to the big old tree where Old Hoot the owl lives. Every night he lights the stars. But tonight he is snoring, with his lantern in his lap.',
  '“Shh,” whispers Dream. “Let’s not wake him up. He works so hard. He must be very tired.”',
  'Moonbeam opens her mouth and yawns a big, slow yawn. Her little horn glows, and twinkle! A star appears in the sky!',
  '{name} smiles a sleepy smile. “Moonbeam, did you see? When you yawn, a star lights up!”',
  'So Moonbeam yawns again. Twinkle! Then {name} yawns. Twinkle! Then Dream yawns a big bunny yawn. Twinkle, twinkle!',
  'Soon everyone in the meadow is yawning: the woolly sheep, the little frogs, the rabbits in their burrows. And the sky fills up with stars.',
  'Last of all, Old Hoot gives a great big yawn in his sleep, and up comes the moon, round and silver and soft.',
  'Now the whole meadow glows with gentle starlight. Moonbeam’s eyelids feel heavy, heavy, heavy.',
  'They walk slowly back to the hay. Moonbeam curls up in a cozy circle, with {name} and Dream snuggled close.',
  '“Goodnight, stars,” whispers Moonbeam. And if you yawn right now, maybe one more star will light up. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Lullaby Meadow, the sun has gone down behind the hills, and the grass is turning blue. Moonbeam the baby unicorn should be fast asleep, but she is wide, wide awake. {name} and Dream are tucked into the soft hay beside her.',
  '“I can’t sleep,” whispers Moonbeam, wiggling. “The sky is much too dark. Look. The stars haven’t come out tonight.”',
  'So they tiptoe across the meadow to the big old tree where Old Hoot the owl lives. Every night he lights the stars with his lantern. But tonight he is snoring softly, with the lantern resting in his lap.',
  '“Shh,” whispers Dream. “Let’s not wake him up. He works so hard every single night. He must be very, very tired.”',
  'Moonbeam opens her mouth and yawns a big, slow, sleepy yawn. Her little horn glows softly, and twinkle! A star appears, high up in the sky!',
  '{name} smiles a sleepy smile. “Moonbeam, did you see that? When you yawn, a star lights up!”',
  'So Moonbeam yawns again, even bigger. Twinkle! Then {name} yawns. Twinkle! Then Dream yawns a big bunny yawn that wiggles her ears. Twinkle, twinkle!',
  'Soon everyone in the meadow is yawning: the woolly sheep, the little green frogs, the rabbits in their burrows and the mice in the hedge. And the whole sky fills up with stars.',
  'Last of all, Old Hoot gives a great, big, feathery yawn in his sleep, and up over the hills comes the moon, round and silver and soft.',
  'Now the whole meadow glows with gentle starlight. The crickets sing quietly. Moonbeam’s eyelids feel heavy, heavy, heavy.',
  'They walk slowly, slowly back to the hay. Moonbeam curls up in a cozy circle, with her tail over her nose, and {name} and Dream snuggle in close.',
  '“Goodnight, stars,” whispers Moonbeam. And if you yawn right now, a big slow yawn, maybe one more star will light up. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Lullaby Meadow, the sun has gone down behind the hills, and the grass is turning soft and blue. Moonbeam the baby unicorn should be fast asleep, but she is wide, wide awake. {name} and Dream are tucked into the soft hay beside her.',
  '“I can’t sleep,” whispers Moonbeam, wiggling her hooves. “The sky is much too dark. Look. The stars haven’t come out tonight, not even one.”',
  'So they tiptoe across the meadow to the big old tree where Old Hoot the owl lives. Every night he lights the stars with his little lantern. But tonight he is snoring softly, with the lantern resting in his lap.',
  '“Shh,” whispers Dream. “Let’s not wake him up. He works so hard every single night. He must be very, very tired.”',
  'Moonbeam opens her mouth and yawns a big, slow, sleepy yawn. Her little horn glows softly, like a candle, and twinkle! A star appears, high up in the sky!',
  '{name} smiles a sleepy smile. “Moonbeam, did you see that? When you yawn, a star lights up!”',
  'So Moonbeam yawns again, even bigger. Twinkle! Then {name} yawns. Twinkle! Then Dream yawns a big bunny yawn that wiggles her ears. Twinkle, twinkle, twinkle!',
  'Soon everyone in the meadow is yawning: the woolly sheep, the little green frogs, the rabbits in their burrows and the mice in the hedge. And the whole sky fills up with stars, one after another.',
  'Last of all, Old Hoot gives a great, big, feathery yawn in his sleep, and up over the hills comes the moon, round and silver and soft as a pillow.',
  'Now the whole meadow glows with gentle starlight. The crickets sing quietly, and the breeze hums. Moonbeam’s eyelids feel heavy, heavy, heavy.',
  'They walk slowly, slowly back to the hay. Moonbeam curls up in a cozy circle, with her tail over her nose, and {name} and Dream snuggle in close and warm.',
  '“Goodnight, stars,” whispers Moonbeam. And if you yawn right now, a big, slow yawn, maybe one more star will light up, just for you. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'In Lullaby Meadow, the sun has gone down behind the hills, and the grass is turning soft and blue. Moonbeam the baby unicorn should be fast asleep, but she is wide, wide awake, blinking at the sky. {name} and Dream are tucked into the soft hay beside her.',
  '“I can’t sleep,” whispers Moonbeam, wiggling her hooves. “The sky is much too dark. Look. The stars haven’t come out tonight, not even one. How can I sleep without my stars?”',
  'So they tiptoe across the meadow to the big old tree where Old Hoot the owl lives. Every night he lights the stars with his little brass lantern. But tonight he is snoring softly, with the lantern resting in his lap.',
  '“Shh,” whispers Dream. “Let’s not wake him up. He works so hard every single night, while everyone else is asleep. He must be very, very tired.”',
  'Moonbeam opens her mouth and yawns a big, slow, sleepy yawn. Her little horn glows softly, like a candle in a window, and twinkle! A star appears, high up in the sky!',
  '{name} smiles a sleepy smile. “Moonbeam, did you see that? When you yawn, a star lights up! Your yawns are magic!”',
  'So Moonbeam yawns again, even bigger. Twinkle! Then {name} yawns. Twinkle! Then Dream yawns a big bunny yawn that wiggles her ears all the way to the tips. Twinkle, twinkle, twinkle!',
  'Soon everyone in the meadow is yawning: the woolly sheep, the little green frogs, the rabbits in their burrows and the mice in the hedge. And the whole sky fills up with stars, one after another, like someone sprinkling sugar.',
  'Last of all, Old Hoot gives a great, big, feathery yawn in his sleep, and up over the hills comes the moon, round and silver and soft as a pillow.',
  'Now the whole meadow glows with gentle starlight. The crickets sing quietly, the breeze hums through the grass, and Moonbeam’s eyelids feel heavy, heavy, heavy.',
  'They walk slowly, slowly back to the hay. Moonbeam curls up in a cozy circle, with her tail over her nose, and {name} and Dream snuggle in close and warm beside her.',
  '“Goodnight, stars,” whispers Moonbeam. And if you yawn right now, a big, slow, sleepy yawn, maybe one more star will light up, just for you. Goodnight, {name}.',
];

export default {
  id: 'sleepy-unicorn-lullaby',
  title: 'The Sleepy Unicorn’s Lullaby',
  mood: 'bedtime',
  genre: 'sparkle',
  blurb:
    'Moonbeam the baby unicorn can’t sleep, because the stars haven’t come out. Old Hoot the star-lighter is snoring! Then Moonbeam yawns, and {name} notices something magical.',
  lesson: 'Even the helpers need rest; and a quiet, sleepy yawn is a lovely way to say goodnight.',
  artStyle:
    'Dreamy, softly glowing picture-book art in gentle watercolor with a calm galaxy shimmer: a hushed meadow at dusk turning blue, a fluffy baby unicorn with a softly glowing little horn, a cozy bed of hay, a big old tree with a sleeping owl holding a brass lantern, stars appearing one by one in a deep indigo sky, woolly sheep, little frogs and rabbits yawning, a round silver moon rising over the hills, very calm, low-contrast, warm and sleepy. Dream is a white bunny with a pink nose.',
  scenes: [
    'Moonbeam the baby unicorn wide awake in the hay; the child and Dream tucked beside her.',
    'Moonbeam looking up at a dark, starless sky.',
    'Old Hoot the owl snoring in his tree with a lantern in his lap.',
    'Dream with a finger to her lips: “Shh.”',
    'Moonbeam yawning; her horn glowing; the first star appearing.',
    'The child smiling sleepily, pointing at the star.',
    'The child, Dream and Moonbeam yawning; more stars twinkling on.',
    'Sheep, frogs and rabbits yawning; the sky filling with stars.',
    'Old Hoot yawning in his sleep; the round silver moon rising.',
    'The meadow glowing with gentle starlight; heavy eyelids.',
    'Moonbeam curled in the hay with the child and Dream.',
    'A starry sky over the sleeping meadow; one more star twinkling.',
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
      ask: 'How should {name} help Moonbeam feel cozy in the dark: count the fireflies, or listen to the crickets?',
      options: [
        {
          icon: '✨',
          label: 'Count fireflies',
          line: '{name} counts fireflies: one, two, three… But Moonbeam still wants her stars.',
        },
        {
          icon: '🦗',
          label: 'Listen to crickets',
          line: '{name} listens to the crickets: chirp, chirp… But Moonbeam still wants her stars.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Who should {name} help yawn next: the woolly sheep, or the little frogs?',
      options: [
        {
          icon: '🐑',
          label: 'Woolly sheep',
          line: '{name} shows the sheep a big, slow yawn. “Baaa-yawn!” Twinkle!',
        },
        {
          icon: '🐸',
          label: 'Little frogs',
          line: '{name} shows the frogs a big, slow yawn. “Ribbit-yawn!” Twinkle!',
        },
      ],
    },
  ],
} satisfies StarterStory;
