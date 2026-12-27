import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Psst! Hey, you!',
  'My turn? Please?',
  'Sticky snack deal?',
  'I’ll be SO good!',
  'FLOP. The end.',
  '{name} has a timer!',
  'Sand, go faster!',
  'Breathe. Count. Ten!',
  'Waiting tricks! Ta-da!',
  'MY TURN! Wheee!',
  'Oh. Tuppy flops.',
  'You go next, Tuppy!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Psst. Hey. You! Yes, you. I’m Fig. I’m a gecko, a little lizard. See that tire swing? I want to swing on it.',
  'But Dotty the duckling is on it now. She swings so slowly. Can I have a turn? Now?',
  'Hmm. How about a deal? If I get a turn, I’ll give you my sticky mango snack!',
  'No? Then I’ll be good forever! I’ll even wash my tail! Please?',
  'Nobody ever lets a gecko swing. EVER. Flop. I’m lying down on the grass. This is my big sad flop.',
  'Oh! What’s that in your hand, {name}? A sand timer? For ME? Lick. I’m licking my eyes to see it better. (Geckos do that.)',
  'The sand falls down, bit by bit. When it is all at the bottom, it’s my turn? That will take FOREVER!',
  'Okay. I can wait. Big breath in, slow breath out. Let’s count to ten. It helps!',
  'Look at the tricks I can do while I wait! Dotty is laughing. Waiting is… kind of fun?',
  'All the sand is at the bottom! That means it’s MY TURN! Wheeeee!',
  'Oh. Who is that? Tuppy the kiwi bird wants a turn too. Tuppy is doing a big sad flop. That’s MY flop!',
  'Tuppy, you can go next. Here is the timer. I’ll show you how to wait. I’m good at waiting now, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Psst. Hey. You! Yes, you, with the book. I’m Fig. See that tire swing over there? I want it.',
  'Dotty the duckling is swinging on it right now. Slowly. So slowly. Can I have a turn? Right now? Please?',
  'Hmm. Okay. How about a deal? I will give you my sticky mango snack. It’s only been licked once.',
  'Or I’ll be good forever! I’ll tidy my rock! I’ll wash behind my tail! Just one tiny swing!',
  'Nobody EVER lets a gecko have a turn. Not in the whole history of swings. FLOP. This is my best sad flop.',
  'Oh! What’s that in your hand, {name}? A sand timer? For ME? Lick. Sorry. Geckos clean their eyes with their tongues. It’s normal.',
  'So when all the sand runs to the bottom, it’s my turn? But that will take FOREVER! Go faster, sand!',
  'Okay. Okay. Breathe in like smelling a flower. Breathe out like cooling soup. Count with me! One… two… all the way to ten!',
  'Look at my waiting tricks! And my sad-flop face at the sand! Dotty is laughing so hard. Waiting is kind of… funny?',
  'The sand is all at the bottom! IT’S MY TURN! Wheeeee! Higher! Higher! Look at me, {name}!',
  'Oh. Who’s that? It’s Tuppy the kiwi, flat on the grass by the tree. A big, sad flop. I know that flop. It’s mine!',
  '“Tuppy, you can go next. Here, hold the timer.” Me? Wait again? Easy. I’m a waiting expert now.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Psst. Hey. You! Yes, you, holding the book. I’m Fig. I’m a gecko. I have sticky toes and a very big wish. See that tire swing over there? I want it.',
  'Dotty the duckling is swinging on it right now. Back and forth. Slowly. So, so slowly. Can I have a turn? Right now? This minute? Please, please, please?',
  'Hmm. Okay. How about a deal? I will give you my sticky mango snack. It’s only a tiny bit squashed, and it’s only been licked once. Twice. Okay, three times.',
  'Or I’ll be good forever! I’ll tidy my rock! I’ll wash behind my tail! I’ll eat all my beetles! Just one tiny, teeny swing! Nobody will even notice!',
  'Nobody EVER lets a gecko have a turn. Not once in the whole history of swings. This is the worst day of my life. FLOP. That is my best sad flop. I practice it.',
  'What’s that, {name}? A sand timer, with sand that trickles down the middle? For ME? Lick. Sorry. Geckos clean their eyes with their tongues. It’s normal. Stop looking.',
  'So when all the sand runs to the bottom, it’s my turn? But that will take FOREVER! Look, it’s barely moving! Go faster, sand! Faster! Please?',
  'Okay. Okay. Breathe in like I’m smelling a flower. Breathe out like I’m cooling soup. That helps. Now count with me, nice and slow. One… two… three… all the way to ten!',
  'Look at me, doing tricks while I wait! And I can do my sad flop at the sand. The sand doesn’t laugh, but Dotty does, all the way up and down. Waiting is kind of… funny?',
  'The sand is all at the bottom! IT’S MY TURN! Wheeeee! Higher! Higher! My tail is flying! My tummy is tickly! Look at me, {name}! Look at me!',
  'Oh. Who’s that? It’s Tuppy the kiwi, lying flat on the grass by the tree, staring at the swing. A big, sad, floppy flop. I know that flop. It’s MY flop. Tuppy learned it from me.',
  '“Tuppy, you can go next. Here, hold the timer. It helps.” Me? Wait for another turn? Easy. Thanks to you, {name}, I’m a waiting expert now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Psst. Hey. You! Yes, you, holding the book. I’m Fig. I’m a gecko. I have sticky toes, a curly tail and one very big wish. See that tire swing over there, under the tree? I want it.',
  'Dotty the duckling is swinging on it right now. Back and forth. Back and forth. Slowly. So, so slowly. Can I have a turn? Right now? This minute? This second? Please, please, please?',
  'Hmm. Okay. How about a deal? I will give you my sticky mango snack. It’s only a tiny bit squashed, and it’s only been licked once. Twice. Okay, three times. It’s still delicious.',
  'Or I’ll be good forever! I’ll tidy my rock! I’ll wash behind my tail! I’ll eat all my beetles, even the crunchy ones! Just one tiny, teeny swing! Nobody will even notice!',
  'Nobody EVER lets a gecko have a turn. Not once in the whole long history of swings. This is the worst day of my entire life. FLOP. That is my best sad flop. I practice it every morning.',
  'What’s that, {name}? A sand timer, with little grains of sand that trickle down the skinny middle? For ME? Lick. Sorry. Geckos clean their eyes with their tongues. It’s totally normal. Stop looking.',
  'So when all the sand runs to the bottom, it’s my turn? But that will take FOREVER! Look, it’s barely moving! It’s the slowest sand in the world! Go faster, sand! Faster! Please?',
  'Okay. Okay. Breathe in like I’m smelling a flower. Breathe out like I’m cooling hot soup. Oh. That helps. Now count with me, nice and slow, so the sand can hear us. One… two… three… all the way to ten!',
  'Look at me, doing tricks while I wait! And I can do my best sad flop at the sand. The sand doesn’t laugh, but Dotty does, all the way up and all the way down. Waiting is kind of… funny?',
  'The sand is all at the bottom! IT’S MY TURN! Wheeeee! Higher! Higher! My tail is flying! My tummy is tickly! I can see over the fence! Look at me, {name}! Look at me!',
  'Oh. Who’s that? It’s Tuppy the kiwi, lying flat on the grass by the tree, staring at the swing. A big, sad, floppy flop. I know that flop. It’s MY flop. Tuppy must have been watching me practice.',
  '“Tuppy, you can go next. Here, hold the timer, and breathe like soup. It helps, I promise.” Me? Wait for another turn? Easy peasy. Thanks to you, {name}, I’m a waiting expert now.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Psst. Hey. You! Yes, you, holding the book. I’m Fig. I’m a gecko. I have sticky toes, a curly tail, very big eyes and one very big wish. See that tire swing over there, under the shady tree? I want it.',
  'Dotty the duckling is swinging on it right now. Back and forth. Back and forth. Slowly. So, so slowly, like a leaf that can’t decide where to land. Can I have a turn? Right now? This minute? Please, please, please?',
  'Hmm. Okay. How about a deal? I will give you my sticky mango snack. It’s only a tiny bit squashed from my pocket, and it’s only been licked once. Twice. Okay, three times. It’s still very delicious.',
  'Or I’ll be good forever! I’ll tidy my rock every morning! I’ll wash behind my tail! I’ll eat all my beetles, even the extra-crunchy ones! Just one tiny, teeny swing! Nobody will even notice! Probably!',
  'Nobody EVER lets a gecko have a turn. Not once in the whole long history of swings, and swings are very old. This is the worst day of my entire life. FLOP. That is my best sad flop. I practice it every single morning.',
  'What’s that, {name}? A sand timer, with little grains of golden sand that trickle down the skinny middle? For ME? To hold? Lick. Sorry. Geckos clean their eyes with their tongues. It’s totally normal. Please stop looking.',
  'So when all the sand runs to the bottom, it’s my turn? But that will take FOREVER! Look, it’s barely moving! It’s the slowest sand in the whole world! Go faster, sand! Faster! I’m asking nicely!',
  'Okay. Okay. Breathe in like I’m smelling a flower. Breathe out like I’m cooling a bowl of hot soup. Oh. That actually helps. Now count with me, nice and slow, so the sand can hear us. One… two… three… all the way to ten!',
  'Look at me, doing tricks while I wait! And I can do my best sad flop at the sand. The sand doesn’t laugh, but Dotty does, all the way up and all the way down. I forgot I was waiting. Waiting is kind of… funny?',
  'The sand is all at the bottom! IT’S MY TURN! Wheeeee! Higher! Higher! My tail is flying! My tummy is tickly! I can see over the fence and all the way to the pond! Look at me, {name}! Look at me!',
  'Oh. Who’s that? It’s Tuppy the kiwi, lying flat on the grass by the tree, staring at the swing. A big, sad, floppy flop, with one leg in the air. I know that flop. It’s MY flop. Tuppy must have been watching me practice.',
  '“Tuppy, you can go next. Here, hold the timer, and breathe like soup. It helps, I promise.” Me? Wait for another turn? Easy peasy. Thanks to you, {name}, I’m a waiting expert now. And Tuppy’s flop needs work.',
];

export default {
  id: 'gecko-wants-a-turn',
  title: 'Gecko Wants a Turn',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'feelings-strategy'],
  blurb:
    'Fig the gecko wants the tire swing RIGHT NOW, and begs, bargains and does a very dramatic flop to get it. Then {name} brings out a little sand timer, and waiting turns into the funny part.',
  lesson: 'Waiting is easier with a slow breath, a count and something fun to do.',
  artStyle:
    'Loose, lively brush-pen line with bright, juicy gouache on plain warm-white backgrounds, so Fig can talk right out of the page: a small lime-green gecko with enormous amber eyes, sticky round toe pads, a curly tail and very dramatic poses (pleading, bargaining, flopped flat with one leg in the air, licking an eyeball). A black rubber tire swing hanging from a big shady fig tree, a fluffy yellow duckling swinging slowly, a round brown kiwi bird with a long beak, a squashed orange mango snack, and a glass sand timer with golden sand. Big expressive faces, playful and warm.',
  scenes: [
    'Fig the gecko leaning close to the reader, pointing at a tire swing.',
    'Dotty the duckling swinging slowly; Fig pressing hands together, pleading.',
    'Fig holding out a squashed, sticky mango snack.',
    'Fig with a toothbrush and a broom, promising, eyes huge.',
    'Fig flopped flat on the ground, one leg in the air.',
    'The child holding out a sand timer; Fig licking an eyeball.',
    'Fig glaring at the sand timer, nose pressed to the glass.',
    'Fig breathing in with eyes closed, counting on sticky fingers.',
    'Fig doing a waiting trick while Dotty laughs on the swing.',
    'Fig swinging high on the tire swing, tail flying.',
    'Tuppy the kiwi flopped flat by the tree, one leg up.',
    'Fig handing Tuppy the sand timer, both smiling.',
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
      ask: 'What should {name} tell Fig: “Not yet” or “Let’s see”?',
      options: [
        {
          icon: '✋',
          label: 'Not yet',
          line: '“Not yet,” says {name}. Fig’s eyes go very, very wide.',
        },
        {
          icon: '🤔',
          label: 'Let’s see',
          line: '“Let’s see,” says {name}. Fig’s eyes go very, very wide.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What trick should {name} teach Fig for waiting: hang upside down or balance a pebble?',
      options: [
        {
          icon: '🙃',
          label: 'Hang upside down',
          line: 'Fig sticks to a branch and hangs upside down. Ta-da!',
        },
        {
          icon: '🪨',
          label: 'Balance a pebble',
          line: 'Fig balances a pebble on the tip of that nose. Ta-da!',
        },
      ],
    },
  ],
} satisfies StarterStory;
