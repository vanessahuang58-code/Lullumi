import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, Tadwick! Wiggle!',
  'Monday: “Am I a fish?”',
  'Tuesday: back legs! Kick!',
  'Wednesday: gulp! Air!',
  'Thursday: front legs! Pop!',
  'Friday: tail shrinks. Oh no!',
  '{name} says, “You’re okay.”',
  'Saturday: tiny tail.',
  'Up on a lily pad.',
  'Sunday: look! A FROG!',
  'Jump! Plop!',
  'Ribbit! Ribbit!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} looks in the pond and finds a tiny tadpole. He is just a dot with a tail! “I’m Tadwick,” he says. “I feel funny. I think I’m changing!”',
  'On Monday, Tadwick breathes under the water, just like a fish. “Am I turning into a fish?” he asks. “No,” says {name}. “You’re not a fish.”',
  'On Tuesday, he grows two back legs! “Am I turning into a kangaroo?” “No,” says {name}. “You’re not a kangaroo.”',
  'On Wednesday, he swims up to the top and gulps some air. Now he can breathe air too! “Am I turning into a balloon?” “No!” says {name}.',
  'On Thursday, two front legs pop out! Now he has four legs. “Am I turning into a table?” “No!” laughs {name}.',
  'On Friday, his tail gets shorter and shorter. “Oh no!” says Tadwick. “Where is my tail going? Will all of me go away?”',
  '“No,” says {name}. “You’re not going away. You’re growing up! Your body uses up your tail to help you grow.”',
  'On Saturday, his tail is very, very small. Tadwick isn’t scared now.',
  'That night, Tadwick climbs out of the water for the very first time. He sits on a lily pad and breathes the cool air.',
  'On Sunday, Tadwick looks down at the water and sees himself. He has big eyes and long legs. He is green. “I’m a FROG!”',
  'Frogs have strong back legs. So Tadwick does a giant jump! Boing! Plop!',
  'Then he sings his very first song, just for {name}. Ribbit! “Will I change again?” he asks. “No,” says {name}. “Now you just get bigger!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'At the pond at the end of Mill Lane, {name} finds a tiny tadpole, just a dot with a tail. “I’m Tadwick,” he says. “And I’m worried.”',
  'On Monday, Tadwick nibbles green slime and breathes through gills, like a fish. “Am I turning into a fish?” “Not quite,” says {name}.',
  'On Tuesday, two bumps grow into back legs! “Help! Am I turning into a kangaroo?” “No,” says {name}. “Back legs always come first.”',
  'On Wednesday, Tadwick swims up and gulps a bubble of air. Why? Inside, he’s growing lungs! “Am I turning into a balloon?”',
  'On Thursday, pop, pop! Two front legs push out. “Four legs!” cries Tadwick. “Am I turning into a table?”',
  'On Friday, his long tail starts to get shorter and shorter. “Oh no,” Tadwick whispers. “Am I disappearing?”',
  '“You’re not disappearing,” says {name} gently. “Your body is using up your tail, like a packed lunch. Every change is taking you somewhere good.”',
  'On Saturday, Tadwick’s tail is just a tiny stub, and his mouth is growing wide. He isn’t worried now. He feels brave.',
  'That night, Tadwick climbs out of the water onto a lily pad for the very first time and breathes the cool air.',
  'On Sunday morning, Tadwick peeks at his reflection. Big eyes. Long legs. Green and spotty. “I’m a FROG!”',
  'Frogs have strong back legs for jumping. Tadwick bends his and does a giant jump. Boing! Plop! Right back into the pond.',
  'Then he puffs up his throat and sings his very first song, just for {name}. Ribbit! Ribbit! “Will I change again?” “Nope,” says {name}. “Now you just grow.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'At the pond at the end of Mill Lane, {name} finds a tiny tadpole, just a dot with a tail. “I’m Tadwick,” he says. “And I’m worried.” Real tadpoles change for weeks and weeks. Tadwick does it in one big week!',
  'On Monday, Tadwick nibbles green slime off a stone and breathes through gills, just like a fish. “Am I turning into a fish?” he asks. “Not quite,” says {name}.',
  'On Tuesday, two little bumps grow into two back legs! “Help!” cries Tadwick. “Am I turning into a kangaroo?” “No,” says {name}, smiling. “Back legs always come first.”',
  'On Wednesday, Tadwick swims up and gulps a bubble of air at the top. Why? Inside his body, he’s growing lungs to breathe air! “Am I turning into a balloon?”',
  'On Thursday, pop, pop! Two front legs push out from under his skin. “One, two, three, four legs!” Tadwick counts. “Am I turning into a table?” {name} tries not to laugh.',
  'On Friday, Tadwick’s long swishy tail starts to get shorter and shorter. He stops swimming and sinks to the mud. “Oh no,” he whispers. “Am I disappearing?”',
  '“You’re not disappearing,” says {name} gently. “Your body is using up your tail for food, like a packed lunch. Every change is taking you somewhere good. You’re not disappearing. You’re arriving.”',
  'On Saturday, Tadwick’s tail is just a tiny stub, and his mouth is growing wide from one side to the other. He doesn’t feel worried now. He feels nearly ready.',
  'That night, Tadwick climbs out of the water onto a lily pad for the very first time. He breathes the cool night air with his brand-new lungs. In, out. In, out.',
  'On Sunday morning, Tadwick peeks over the edge of the lily pad at his reflection. Big round eyes. Long strong legs. Green and spotty all over. “I’m a FROG!”',
  'Tadwick bends his long back legs, the ones that came first, and does a giant jump. Boing! He flies over two lily pads and a sleepy duck. Plop!',
  'Then he puffs up his throat like a bubble and sings his very first song, just for {name}. Ribbit! Ribbit! “Will I change again?” asks Tadwick. “Nope,” says {name}. “Now you just grow.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'At the pond at the end of Mill Lane, {name} finds a tiny tadpole, just a dot with a tail. “I’m Tadwick,” he says. “And I’m worried about everything.” Real tadpoles change for weeks and weeks. Tadwick does it all in one big week!',
  'On Monday, Tadwick nibbles green slime off a stone and breathes through gills, little flaps that take air from the water, just like a fish. “Am I turning into a fish?” he asks. “Not quite,” says {name}.',
  'On Tuesday, two little bumps at his back end grow into two back legs! “Help!” cries Tadwick, kicking in circles. “Am I turning into a kangaroo?” “No,” says {name}, smiling. “Back legs always come first.”',
  'On Wednesday, Tadwick swims up to the top and gulps a bubble of air. Why does he do that? Inside his body, he’s growing lungs, so one day he can breathe air! “Am I turning into a balloon?”',
  'On Thursday, pop, pop! Two front legs push out from under his skin, where they’ve been growing all along. “One, two, three, four legs!” Tadwick counts. “Am I turning into a table?” {name} tries very hard not to laugh.',
  'On Friday, Tadwick’s long, swishy tail starts to get shorter and shorter. He stops swimming and sinks down to the soft mud. “Oh no,” he whispers, so quietly. “Am I disappearing?”',
  '“You’re not disappearing,” says {name} gently. “Your body is using up your tail for food, like a packed lunch for a big trip. Every change is taking you somewhere good. You’re not disappearing, Tadwick. You’re arriving.”',
  'On Saturday, Tadwick’s tail is just a tiny stub, and his mouth is growing wide from one side of his face to the other. He doesn’t feel worried anymore. He feels something new: nearly ready.',
  'That night, Tadwick climbs out of the water onto a lily pad for the very first time. He breathes the cool night air with his brand-new lungs. In, out. In, out. The stars look different from up here.',
  'On Sunday morning, Tadwick peeks over the edge of the lily pad at his reflection in the water. Big round eyes. Long strong legs. Green and spotty all over. He blinks. “{name}! I’m a FROG!”',
  'Tadwick bends his long back legs, the very ones that came first, and does a giant jump. Boing! He flies over two lily pads, a floating feather and a sleepy duck. Plop! Perfect landing.',
  'Then he puffs up his throat like a bubble and sings his very first song, just for {name}. Ribbit! Ribbit! “Will I have to change again?” asks Tadwick. “Nope,” says {name}. “Now you just get to grow.”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'At the pond at the end of Mill Lane, {name} finds a tiny tadpole, just a dot with a tail, wriggling out of a blob of clear egg jelly. “I’m Tadwick,” he says. “And I’m worried about everything.” Real tadpoles change for weeks and weeks. Tadwick squeezes it all into one big week!',
  'On Monday, Tadwick nibbles green slime off a smooth stone and breathes through gills, little flaps that take air out of the water, just like a fish does. “Am I turning into a fish?” he asks nervously. “Not quite,” says {name}.',
  'On Tuesday, two little bumps at his back end grow into two back legs! “Help!” cries Tadwick, kicking around in circles. “Am I turning into a kangaroo? I can’t live in a desert!” “No,” says {name}, smiling. “Back legs always come first.”',
  'On Wednesday, Tadwick swims up to the top and gulps a bubble of air. Why does he do that? Inside his body, he’s growing lungs, so that one day soon he can breathe air like {name} does. “Am I turning into a balloon?” he asks.',
  'On Thursday, pop, pop! Two front legs push out from under his skin, where they’ve secretly been growing all along. “One, two, three, four legs!” Tadwick counts. “Am I turning into a table?” {name} tries very, very hard not to laugh.',
  'On Friday, Tadwick’s long, swishy tail starts to get shorter and shorter, a little more every hour. He stops swimming and sinks down to the soft mud at the bottom. “Oh no,” he whispers, so quietly. “Am I disappearing?”',
  '“You’re not disappearing,” says {name} gently, leaning close to the water. “Your body is using up your tail for food, like a packed lunch for a big trip. Every change is taking you somewhere good. You’re not disappearing, Tadwick. You’re arriving.”',
  'On Saturday, Tadwick’s tail is just a tiny stub, and his mouth is growing wide from one side of his face to the other. Did you know a froglet doesn’t even eat while its tail shrinks? And Tadwick doesn’t feel worried now. He feels nearly ready.',
  'That night, Tadwick climbs out of the water onto a lily pad for the very first time. He breathes the cool night air with his brand-new lungs. In, out. In, out. The stars look so different from up here, bigger and much closer.',
  'On Sunday morning, Tadwick peeks over the edge of the lily pad at his reflection in the still water. Big round eyes. Long strong legs. Green and spotty all over, with a pale yellow tummy. He blinks twice. “{name}! I’m a FROG!”',
  'Tadwick bends his long back legs, the very ones that came first and scared him so much, and does a giant jump. Boing! He flies over two lily pads, a floating feather and a sleepy duck. Plop! A perfect landing.',
  'Then he puffs up his throat like a bubble and sings his very first song, just for {name}. Ribbit! Ribbit! “Will I have to change again?” asks Tadwick. “Nope,” says {name}. “Now you just get to grow.” Tadwick sings louder. That’s the best news all week.',
];

export default {
  id: 'tadpoles-big-week',
  title: 'The Tadpole’s Big Week',
  mood: 'daytime',
  genre: 'learn',
  voice: 'counting-days',
  touches: ['ask-why', 'counting-along'],
  blurb:
    'Tadwick the tadpole is growing legs, gulping air and losing his tail, and he’s sure he’s turning into a kangaroo, a balloon or a table! {name} is there every day of his big week to tell him why, and that every change is taking him somewhere good.',
  lesson: 'Changing can feel scary, but every change is taking you somewhere good.',
  artStyle:
    'Fresh, clear ink-and-watercolor nature-journal art, like a lovely field notebook come to life: fine brown ink lines, loose green and amber washes, and a cut-away view of the pond showing above and below the waterline on every page. Each day of the week is hand-lettered in a little label at the top corner, with a small numbered drawing of Tadwick’s body so far, like a growth chart. Tadwick is a round, wide-eyed olive-brown tadpole with expressive worried eyebrows who becomes a bright green, spotty frog with a pale yellow tummy. The pond has reeds, a smooth grey stone, lily pads, a floating feather and a sleepy white duck. Calm, curious and funny, with Tadwick’s worries drawn as tiny thought-bubble doodles (a kangaroo, a balloon, a table).',
  scenes: [
    '{name} kneeling by the pond on Mill Lane, a tiny tadpole in the water.',
    'Monday: Tadwick nibbling green slime, thinking of a fish.',
    'Tuesday: two little back legs, a kangaroo thought-bubble.',
    'Wednesday: Tadwick gulping a bubble at the surface, a balloon thought-bubble.',
    'Thursday: four legs, a table thought-bubble, {name} trying not to laugh.',
    'Friday: Tadwick on the mud, tail shorter, looking scared.',
    '{name} leaning close to the water, talking gently.',
    'Saturday: a froglet with a stub of a tail and a wide mouth.',
    'Night: Tadwick on a lily pad under the stars, breathing air.',
    'Sunday: Tadwick seeing his frog reflection in the water.',
    'A giant jump over lily pads, a feather and a sleepy duck.',
    'Tadwick singing with a puffed-up throat, {name} cheering.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'Where should {name} sit to watch Tadwick all week: on the mossy log, or the little wooden dock?',
      options: [
        {
          icon: '🪵',
          label: 'The mossy log',
          line: '{name} sits on the mossy log, close to the water.',
        },
        {
          icon: '🛶',
          label: 'The wooden dock',
          line: '{name} sits on the little wooden dock, feet dangling.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'How should {name} help worried Tadwick: count his legs together, or point to a big frog nearby?',
      options: [
        {
          icon: '🔢',
          label: 'Count his legs',
          line: '{name} counts Tadwick’s legs with him: one, two, three, four.',
        },
        {
          icon: '🐸',
          label: 'Point to a frog',
          line: '{name} points to a big green frog sunning on a stone.',
        },
      ],
    },
  ],
} satisfies StarterStory;
