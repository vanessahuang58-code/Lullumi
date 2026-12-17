import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A tall tower. No door!',
  'Let down your hair!',
  'Rapunzel wants friends.',
  'Hello, {name}! Hello, Lumi!',
  'Prince Aldo says hi.',
  'A ribbon ladder!',
  'Oh no! Moonwick is scared.',
  'A big, kind hug.',
  'Hold hands. Down we go.',
  'Real flowers! Sniff!',
  'Now the tower has a door.',
  'Goodnight, Rapunzel!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A tall tower sits on a comet. It has no door, just one window.',
  '“Rapunzel, let down your hair!” Mother Moonwick climbs up.',
  'Rapunzel’s long hair glows. But she wants friends and flowers.',
  '{name} and Lumi float up in a balloon. “Hello!” says Rapunzel.',
  'Prince Aldo calls, “Let down your hair!” and climbs up to play.',
  'They make a ladder of ribbons, one ribbon at a time.',
  'Mother Moonwick sees the ladder. “The world is too big!” she cries.',
  'Rapunzel hugs her. “I love you. I will always come home.”',
  '{name} says, “Come with us!” Everyone holds her hands.',
  'Down, down, down. Rapunzel smells real flowers at last!',
  'Mother Moonwick smiles. They build a door in the tower.',
  'Now everyone can come and go. Goodnight, Rapunzel!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a tiny comet stands a very tall tower. It has no stairs and no door, just one window at the very top.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick. Down falls long, glowing hair, and up she climbs.',
  'Mother Moonwick loves Rapunzel, but she is scared of the big world. Rapunzel wishes for friends and real flowers.',
  'One day, {name} and Lumi the fox float by in a balloon. “Hello up there!” Rapunzel laughs. “Visitors!”',
  'Then Prince Aldo, who loves stars, calls out, “Rapunzel, let down your hair!” He climbs up to play too.',
  'The friends have a plan. Every visit, they bring a ribbon, and Rapunzel ties them into a long ladder.',
  'But Mother Moonwick finds the ladder. “No! The world is too big. You might get hurt, or forget me!”',
  'Rapunzel holds her hands. “I love you. I will always come home. But I need to see the world.”',
  '{name} has an idea. “Come with us! We’ll hold your hands the whole way.” Mother Moonwick nods slowly.',
  'Down the ribbon ladder they go, together. Rapunzel sniffs a real flower. Mother Moonwick smiles. “It’s lovely.”',
  'Everyone helps build a big, round door in the tower, with a bell and a welcome mat.',
  'Now friends can come and go, and nobody has to shout about hair. Goodnight, Rapunzel!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a tiny comet that sails slowly through the stars, there stands a very tall tower. It has no stairs and no door, just one little window at the very top.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick every morning. Down tumbles long, golden hair that glows like a comet’s tail, and up she climbs with a basket of bread.',
  'Mother Moonwick loves Rapunzel very much, but she is scared of the big world. So Rapunzel stays in the tower, wishing she could smell real flowers and have friends to play with.',
  'One day, {name} and Lumi the fox float past in a little balloon and land on the windowsill. “Hello up there!” Rapunzel laughs and claps. “Real visitors! Come in, come in!”',
  'Later, a young prince called Aldo walks by with his telescope, looking at the stars. He has heard the rhyme, so he calls, “Rapunzel, Rapunzel, let down your hair!” and climbs up to say hello.',
  'Soon the friends have a plan. Every time they visit, they bring one long ribbon, and Rapunzel ties them together, knot by knot, into a ribbon ladder.',
  'But one morning, Mother Moonwick finds the ribbon ladder under the bed. “No!” she cries. “The world is too big. You might get hurt. You might forget all about me!”',
  'Rapunzel takes her hands gently. “I love you, Mother Moonwick. I will always come home to you. But I need to see the world, just a little bit.”',
  '{name} has an idea. “Why don’t you come with us? We’ll hold your hands the whole way down.” Mother Moonwick takes a big breath, and nods.',
  'So down the ribbon ladder they all go, slowly and together. At the bottom, Rapunzel sniffs her very first real flower. Mother Moonwick looks around and smiles. “Oh. It’s lovely.”',
  'Then everybody helps to build a big, round door at the bottom of the tower, with a jingly bell and a welcome mat that says COME IN.',
  'Now friends can come and go whenever they like, and nobody ever has to shout about hair again. Rapunzel and Mother Moonwick wave from their new door. Goodnight!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a tiny comet that sails slowly through the stars, there stands a very tall tower made of moonstone. It has no stairs and no door, just one little window at the very top.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick every morning. Down tumbles long, golden hair that glows like a comet’s tail, and up she climbs with a basket of warm bread and honey.',
  'Mother Moonwick loves Rapunzel very much, but she is scared of the big world and all its bumps and bruises. So Rapunzel stays in the tower, wishing she could smell real flowers and have friends to play with.',
  'One day, {name} and Lumi the fox float past in a little striped balloon and land on the windowsill. “Hello up there!” Rapunzel laughs and claps. “Real visitors! Come in, come in!”',
  'Later, a young prince called Aldo walks by with his telescope, looking at the stars. He has heard the rhyme, so he calls, “Rapunzel, Rapunzel, let down your hair!” and climbs up, a little out of breath, to say hello.',
  'Soon the friends have a plan. Every time they visit, they bring one long ribbon, and Rapunzel ties them together, knot by careful knot, into a rainbow ribbon ladder.',
  'But one morning, Mother Moonwick finds the ribbon ladder hidden under the bed. “No!” she cries. “The world is too big. You might get hurt. You might forget all about me!”',
  'Rapunzel takes her hands gently. “I love you, Mother Moonwick, and I always will. I will always come home to you. But I need to see the world, just a little bit.”',
  '{name} has an idea. “Why don’t you come with us? Then you can see it too. We’ll hold your hands the whole way down.” Mother Moonwick takes a big, wobbly breath, and nods.',
  'So down the ribbon ladder they all go, slowly and together, one step at a time. At the bottom, Rapunzel sniffs her very first real flower. Mother Moonwick looks around and smiles. “Oh. It’s lovely.”',
  'Then everybody helps to build a big, round door at the bottom of the tower, with a jingly bell, a little round window and a welcome mat that says COME IN.',
  'Now friends can come and go whenever they like, and nobody ever has to shout about hair again. Rapunzel and Mother Moonwick wave from their new door as the comet sails on. Goodnight!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a tiny comet that sails slowly through the stars, there stands a very tall tower made of moonstone. It has no stairs and no door, just one little window at the very top, with a flowerpot that has never grown a flower.',
  '“Rapunzel, Rapunzel, let down your hair!” calls Mother Moonwick every morning. Down tumbles long, golden hair that glows like a comet’s tail, and up she climbs with a basket of warm bread and honey.',
  'Mother Moonwick loves Rapunzel very much, but she is scared of the big world and all its bumps and bruises and strangers. So Rapunzel stays in the tower, wishing she could smell real flowers and have friends to play with.',
  'One day, {name} and Lumi the fox float past in a little striped balloon and bump gently onto the windowsill. “Hello up there!” Rapunzel laughs and claps. “Real visitors! Come in, come in!”',
  'Later, a young prince called Aldo walks by with his telescope, looking at the stars. He has heard the rhyme, so he calls, “Rapunzel, Rapunzel, let down your hair!” and climbs up, a little out of breath, to say hello.',
  'Soon the friends have a plan. Every time they visit, they bring one long ribbon, and Rapunzel ties them together, knot by careful knot, into a rainbow ribbon ladder that grows a little longer every day.',
  'But one morning, Mother Moonwick finds the ribbon ladder hidden under the bed. “No!” she cries, her hands shaking. “The world is too big. You might get hurt. You might forget all about me!”',
  'Rapunzel takes her hands gently. “I love you, Mother Moonwick, and I always will. I will always come home to you. But I need to see the world, just a little bit, with my own eyes.”',
  '{name} has an idea. “Why don’t you come with us? Then you can see it too, and you won’t have to worry. We’ll hold your hands the whole way down.” Mother Moonwick takes a big, wobbly breath, and nods.',
  'So down the ribbon ladder they all go, slowly and together, one step at a time. At the bottom, Rapunzel sniffs her very first real flower and sneezes with joy. Mother Moonwick looks around and smiles. “Oh. It’s lovely.”',
  'Then everybody helps to build a big, round door at the bottom of the tower, with a jingly bell, a little round window and a welcome mat that says COME IN, in Rapunzel’s best curly writing.',
  'Now friends can come and go whenever they like, and nobody ever has to shout about hair again. Rapunzel and Mother Moonwick wave from their new door as the comet sails gently on through the stars. Goodnight!',
];

export default {
  id: 'rapunzel-and-the-comet-tower',
  title: 'Rapunzel and the Comet Tower',
  mood: 'bedtime',
  genre: 'fairytales',
  source: { tale: 'Rapunzel', origin: 'The Brothers Grimm, Germany, 1812' },
  blurb:
    'Rapunzel lives at the top of a doorless tower on a comet, and {name} and Lumi help her build a ribbon ladder and a brave plan to see the world.',
  lesson:
    'Loving someone means helping them grow, and big worries feel smaller when you face them holding hands.',
  artStyle:
    'Soft painterly storybook art with a gentle galaxy glow: deep indigo and violet skies, a pale moonstone tower on a small sailing comet, warm golden light from Rapunzel’s glowing hair, rainbow ribbons, rounded friendly shapes and a calm, cozy mood. Lumi is a small orange fox with a softly glowing tail. Mother Moonwick is a round, worried, kindly old woman, never a witch.',
  scenes: [
    'A tall moonstone tower with no door on a tiny comet sailing through the stars; one window at the top.',
    'Mother Moonwick at the bottom calling up; long glowing golden hair tumbling down from the window.',
    'Rapunzel at the window, gazing out wistfully at the stars and an empty flowerpot.',
    'The child and Lumi in a little striped balloon, landing on the windowsill; Rapunzel clapping.',
    'Prince Aldo with a telescope, climbing up the glowing hair.',
    'Rapunzel tying rainbow ribbons into a ladder while the child and Lumi hand her more.',
    'Mother Moonwick holding up the ribbon ladder, looking frightened.',
    'Rapunzel gently holding Mother Moonwick’s hands.',
    'Everyone climbing down the ribbon ladder together, the child and Rapunzel holding Mother Moonwick’s hands.',
    'Rapunzel sniffing a real flower in a starry meadow; Mother Moonwick smiling.',
    'Everyone building a round door with a bell and a COME IN welcome mat.',
    'Rapunzel and Mother Moonwick waving from the new door as the comet sails on; the child yawning.',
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
      ask: 'What should {name} and Rapunzel do first: braid her long glowing hair, or play hide-and-seek in the tower?',
      options: [
        {
          icon: '💇',
          label: 'Braid her hair',
          line: '{name} helps braid Rapunzel’s long glowing hair. It takes ages, and they giggle the whole time.',
        },
        {
          icon: '🙈',
          label: 'Hide-and-seek',
          line: '{name} hides under Rapunzel’s hair. It’s the best hiding place ever, until Lumi’s tail pokes out.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What ribbon should {name} bring for the ladder: a sparkly gold one, or a sky blue one?',
      options: [
        {
          icon: '✨',
          label: 'Sparkly gold',
          line: '{name} brings a sparkly gold ribbon, and Rapunzel ties it on with a big bow.',
        },
        {
          icon: '🎀',
          label: 'Sky blue',
          line: '{name} brings a ribbon as blue as the sky, and Rapunzel ties it on with a big bow.',
        },
      ],
    },
  ],
} satisfies StarterStory;
