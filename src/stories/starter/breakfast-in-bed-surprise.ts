import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh! A surprise!',
  '{name} mixes, mixes.',
  'POOF! Flour!',
  'Flip! Stuck!',
  'Squirt! Juice!',
  'Muddy flowers. A snail!',
  'Pop! Toast flies!',
  'Wobble, wobble.',
  'Mum’s awake!',
  'For you, Mum!',
  'Hugs! Yum!',
  'Pancake on the ceiling!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Mother’s Day! {name}, Lumi and Dream want to surprise Mum. They will make her breakfast in bed!',
  'Grandpa cooks at the stove. {name} mixes the pancakes. Stir, stir!',
  'POOF! The flour bag pops! Now everyone is white, like snowmen!',
  'Grandpa flips a pancake. It goes up, up, up. Splat! It sticks to the ceiling!',
  'Lumi squeezes an orange to make juice. Squirt! It goes in Dream’s ear!',
  'Dream picks some flowers for Mum. They are muddy, and there’s a snail on one!',
  'Pop! The toast jumps up and lands on the cat. The cat stays asleep!',
  'Now breakfast is ready. They carry it up the stairs. Wobble, wobble!',
  'Creak! The door opens. Mum is awake! She sees them all covered in flour.',
  '“Happy Mother’s Day!” says {name}. {name} gives Mum the food and a card.',
  'Mum laughs and hugs everyone. “This is the best breakfast ever!” They all eat in the big bed.',
  'But the pancake is still on the ceiling! Nobody can reach it.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Mother’s Day! {name}, Lumi and Dream tiptoe downstairs. “Let’s make Mum breakfast in bed!”',
  'Grandpa helps at the stove, and {name} mixes the pancake batter. Stir, stir, stir.',
  'Then the flour bag goes POOF! Now everyone is white from head to toe, like snowmen!',
  'Grandpa flips a pancake. It flies up, up, up… and sticks to the ceiling! Splat!',
  'Lumi squeezes oranges for juice. Squirt! It goes right into Dream’s ear.',
  'Dream picks flowers from the garden. They’re muddy, and there’s a snail on one!',
  'The toast pops up so high that it lands on the sleeping cat. The cat doesn’t even wake up.',
  'At last they carry the tray up the stairs. The juice sloshes. The pancakes wobble.',
  'Creak! The bedroom door opens. Mum is already awake! Everyone freezes, covered in flour.',
  '{name} holds out the tray and a card with a big drawing of Mum. “Happy Mother’s Day!”',
  'Mum laughs and hugs everyone, flour and all. “The best breakfast ever!” They all eat in the big bed.',
  'Later, they clean up together. But nobody can reach the pancake on the ceiling. It’s still there.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Mother’s Day! Very early, {name}, Lumi the fox and Dream the bunny tiptoe downstairs in their pajamas. “Shh,” whispers {name}. “Let’s make Mum breakfast in bed!”',
  'Grandpa comes to help with the hot stove, and {name} mixes the pancake batter in a big bowl. Eggs, milk, flour. Stir, stir, stir.',
  'Then Lumi pulls the flour bag a bit too hard, and it goes POOF! A great white cloud fills the kitchen. Now everyone is white from head to toe, like three snowmen!',
  'Grandpa flips the first pancake, high, to show off. It flies up, up, up… and sticks right to the ceiling! Splat! Everyone stares up at it.',
  'Next, Lumi squeezes oranges for fresh juice. Squeeze, squeeze, SQUIRT! A stream of juice shoots across the kitchen and goes right into Dream’s ear.',
  'Then Dream hops out to pick flowers from the garden. She comes back with a big, muddy bunch, roots and all, and there’s a little snail riding on one of the petals.',
  'The toaster goes POP! The toast jumps up so high that it sails across the room and lands right on top of the sleeping cat. The cat doesn’t even open one eye.',
  'At last, the tray is ready. Carefully, carefully, they carry it up the stairs. The juice sloshes. The pancakes wobble. The muddy flowers droop.',
  'Then, creak! The bedroom door opens before they get there. Mum is already awake! Everyone freezes on the stairs, covered in flour, holding the wobbly tray.',
  '{name} is worried for a moment. Then {name} holds out the tray, and a card with a big drawing of Mum and a giant heart. “Surprise! Happy Mother’s Day!”',
  'Mum laughs and laughs, and hugs everyone, flour and all. “This is the best breakfast I’ve ever had,” she says, holding the card. They all eat together in the big bed.',
  'Later, they clean up the kitchen together, laughing. But nobody, not even Grandpa, can reach the pancake on the ceiling. It’s still up there now.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Mother’s Day! Very early in the morning, {name}, Lumi the fox and Dream the bunny tiptoe downstairs in their pajamas, past Mum’s door. “Shh,” whispers {name}. “Let’s make Mum breakfast in bed!”',
  'Grandpa comes down in his slippers to help with the hot stove, and {name} mixes the pancake batter in the biggest bowl. Eggs, milk, flour. Stir, stir, stir, until it’s smooth.',
  'Then Lumi pulls the flour bag a little bit too hard, and it goes POOF! A great white cloud fills the whole kitchen. When it clears, everyone is white from head to toe, like three surprised snowmen!',
  'Grandpa flips the first pancake, very high, to show off. It flies up, up, up… and sticks right to the ceiling! Splat! Everyone stares up at it, waiting for it to fall. It doesn’t.',
  'Next, Lumi squeezes oranges for fresh juice. Squeeze, squeeze, SQUIRT! A long stream of juice shoots right across the kitchen and goes straight into Dream’s ear.',
  'Then Dream hops out to pick some flowers from the garden. She comes back with a big, muddy bunch, roots and all, and there’s a little snail riding on one of the petals, waving its feelers.',
  'The toaster goes POP! The toast jumps up so high that it sails right across the room and lands on top of the sleeping cat, like a little hat. The cat doesn’t even open one eye.',
  'At last, the tray is ready. Carefully, carefully, they carry it up the stairs, one step at a time. The juice sloshes. The stack of pancakes wobbles. The muddy flowers droop.',
  'Then, creak! The bedroom door opens before they even get to the top. Mum is already awake! Everyone freezes on the stairs, covered in flour, holding the wobbly tray.',
  '{name} feels worried for a moment. Then {name} holds out the tray, and a card with a big drawing of Mum and a giant red heart. “Surprise! Happy Mother’s Day!”',
  'Mum laughs and laughs until her eyes water, and hugs everyone, flour and all. “This is the best breakfast I’ve ever had,” she says, holding the card close. They all eat together in the big bed.',
  'Later, they clean up the kitchen together, laughing about everything. But nobody, not even Grandpa on a chair, can reach the pancake on the ceiling. It’s still up there now.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Mother’s Day! Very early in the morning, before the birds have even started singing, {name}, Lumi the fox and Dream the bunny tiptoe downstairs in their pajamas, right past Mum’s door. “Shh,” whispers {name}. “Let’s make Mum breakfast in bed!”',
  'Grandpa shuffles down in his slippers to help with the hot stove, and {name} mixes the pancake batter in the very biggest bowl. Eggs, milk, flour, a pinch of sugar. Stir, stir, stir, until it’s smooth and creamy.',
  'Then Lumi pulls the flour bag a little bit too hard, and it goes POOF! A great white cloud fills the whole kitchen. When it finally clears, everyone is white from head to toe, like three very surprised snowmen, and Grandpa’s eyebrows are white too.',
  'Grandpa flips the first pancake, very high, to show off his famous flipping. It flies up, up, up… and sticks right to the ceiling! Splat! Everyone stares up at it, waiting for it to drop. It doesn’t. It just stays there.',
  'Next, Lumi squeezes oranges for fresh juice, as hard as possible. Squeeze, squeeze, SQUIRT! A long, sticky stream of juice shoots right across the kitchen and goes straight into Dream’s long ear.',
  'Then Dream hops out to pick some flowers from the garden. She comes back proudly with a big, muddy bunch, roots and all, dripping on the floor, and there’s a little snail riding on one of the petals, waving its feelers hello.',
  'Then the toaster goes POP! The toast jumps up so high that it sails right across the room and lands on top of the sleeping cat, like a little crunchy hat. The cat doesn’t even open one eye.',
  'At last, the tray is ready: pancakes, juice, toast and flowers. Carefully, carefully, they carry it up the stairs, one slow step at a time. The juice sloshes. The stack of pancakes wobbles. The muddy flowers droop over the side.',
  'Then, creak! The bedroom door swings open before they even reach the top step. Mum is already awake, in her dressing gown! Everyone freezes on the stairs, covered in flour, holding the wobbly tray.',
  '{name} feels worried for a moment, looking at all the mess. Then {name} takes a breath and holds out the tray, and a card with a big drawing of Mum and a giant red heart. “Surprise! Happy Mother’s Day!”',
  'Mum laughs and laughs until her eyes water, and hugs everyone tight, flour and all. “This is the very best breakfast I have ever had,” she says, holding the card close to her heart. They all climb in and eat together in the big bed.',
  'Later, they clean up the kitchen together, laughing about everything that happened. But nobody, not even Grandpa standing on a chair with a broom, can reach the pancake on the ceiling. It’s still up there now.',
];

export default {
  id: 'breakfast-in-bed-surprise',
  title: 'The Breakfast in Bed Surprise',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Mother’s Day. Very early, you tiptoe downstairs to make Mum breakfast in bed. But the flour goes POOF, a pancake sticks to the ceiling and the juice squirts into Dream’s ear!',
  lesson:
    'The best presents come from love, and a little mess doesn’t matter when your heart is in it.',
  artStyle:
    'Bright, funny family picture-book art in warm watercolor and ink with exaggerated slapstick: a sunny kitchen at dawn, kids and animals in pajamas, a giant poof of white flour turning everyone into snowmen, a pancake stuck to the ceiling, an orange juice squirt arcing across the room into a bunny’s ear, a muddy bunch of flowers with a snail on a petal, toast landing on a sleeping cat like a hat, a wobbly breakfast tray on the stairs, a mum laughing in a dressing gown holding a hand-drawn card with a big heart. Sunny yellow, soft pink, flour white and juicy orange. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Warm, silly and loving.',
  scenes: [
    'Early morning: the child, Lumi the orange fox and Dream the white bunny tiptoeing downstairs in pajamas.',
    'Grandpa at the stove; the child mixing pancake batter in a big bowl.',
    'A huge poof of flour; everyone white from head to toe like snowmen.',
    'A pancake flying up and sticking to the ceiling; everyone staring up.',
    'Orange juice squirting across the kitchen into Dream’s ear.',
    'Dream holding a muddy bunch of flowers with a snail riding on a petal.',
    'Toast popping out of the toaster and landing on a sleeping cat like a hat.',
    'Carrying a wobbly breakfast tray up the stairs; juice sloshing, flowers drooping.',
    'Mum opening the bedroom door, awake; everyone frozen on the stairs.',
    'The child holding out the tray and a card with a big drawing of Mum and a heart.',
    'Mum laughing and hugging floury everyone; all eating together in the big bed.',
    'A clean kitchen, everyone looking up at the pancake still stuck to the ceiling.',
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
      ask: 'What should {name} add to the pancake batter: blueberries, or chocolate chips?',
      options: [
        {
          icon: '🫐',
          label: 'Blueberries',
          line: '{name} drops in a handful of blueberries. Plip, plop, plip.',
        },
        {
          icon: '🍫',
          label: 'Chocolate chips',
          line: '{name} drops in a handful of chocolate chips. Lumi sneaks just one.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} do with the little snail: carry it back to the garden, or let it ride on the tray?',
      options: [
        {
          icon: '🌿',
          label: 'Back to the garden',
          line: '{name} carries the snail gently back to the garden and sets it on a leaf.',
        },
        {
          icon: '🐌',
          label: 'Ride on the tray',
          line: '{name} lets the snail ride on the tray. It’s coming to say Happy Mother’s Day too!',
        },
      ],
    },
  ],
} satisfies StarterStory;
