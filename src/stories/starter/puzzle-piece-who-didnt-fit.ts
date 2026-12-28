import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Puzzle time, {name}!',
  'Hi, Pip!',
  'Here? No.',
  'Squeeze! No.',
  'Paint Pip blue?',
  'Roll away!',
  'Under the sofa!',
  'A seashell!',
  'Click! Home!',
  'Silly cat!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s a rainy night. {name}, Grandpa, Lumi and Dream make a big puzzle of a farm.',
  'There is one piece left. It’s a little piece named Pip. “Where do I go?” he asks.',
  'Pip tries to go in the sky. He doesn’t fit. He’s the wrong shape.',
  'He tries to go in the barn. He pushes so hard that he bends. Ouch!',
  'Lumi paints Pip blue, like the sky. He still doesn’t fit!',
  '“I don’t fit anywhere,” says Pip. He is sad. He rolls away.',
  '{name} looks and looks. There’s Pip! He’s under the sofa.',
  '{name} wipes the paint off Pip and looks closely. Pip has a tiny seashell on him! There are no seashells on a farm.',
  '“You come from the beach puzzle!” says {name}. The beach puzzle has one hole in it. Click! Pip fits!',
  'But where is the last piece of the farm puzzle? The cat was sitting on it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a rainy night, {name}, Grandpa, Lumi the fox and Dream the bunny do a giant farm puzzle.',
  'At last, one piece is left over. It’s a small, wiggly piece named Pip. “Where do I go?” he asks.',
  'Pip tries to fit into the sky. But he’s the wrong shape, and the wrong color too.',
  'He tries the barn, the pig and the duck pond. He squeezes so hard that his corners get bent. Ouch!',
  'Lumi paints Pip blue to match the sky. Dream gives him a duck sticker. He still doesn’t fit!',
  '“I don’t fit anywhere,” Pip sniffs. He jumps off the table and rolls away.',
  '{name} searches everywhere and finds Pip under the sofa, with a lost sock and a crayon.',
  '{name} wipes off the paint and looks closely. Pip has a tiny seashell and a blue wave on him!',
  '“You’re from the beach puzzle!” {name} gets it from the cupboard. It has one hole. Pip fits. CLICK!',
  'Now the farm puzzle has a hole. Where’s its last piece? The cat was sitting on it all along!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a rainy night, {name}, Grandpa, Lumi the fox and Dream the bunny tip a giant farm puzzle onto the table. It has a red barn, a pig, a duck pond and lots and lots of sky.',
  'By bedtime, the farm is nearly finished. One piece is left over. It’s a small, wiggly piece named Pip. “Where do I go?” he asks in a tiny voice.',
  'Pip tries to fit into the sky. Wiggle, wiggle. But his bumps point the wrong way, and he’s the wrong color too. The sky pieces shuffle aside politely.',
  'He tries the barn, the pig and the duck pond. He squeezes so hard that one corner gets bent. “Ouch!” he says. The pig piece gives him a worried look.',
  'Lumi paints Pip blue to match the sky. Dream gives him a duck sticker to match the pond. Grandpa tries trimming a bump. But it’s no good. He still doesn’t fit!',
  '“I don’t fit anywhere,” Pip sniffs. “Maybe I’m just a wrong piece.” He jumps off the table, rolls across the floor and disappears.',
  '{name} searches everywhere with a flashlight. At last, {name} finds Pip under the sofa, hiding with a lost sock, a crayon and a very old raisin.',
  '{name} gently wipes off the paint and the sticker and looks closely at Pip. There, on his front, is a tiny pink seashell and the curl of a blue wave.',
  '“Pip, you’re not a wrong piece. You’re from the beach puzzle!” {name} pulls the beach puzzle from the cupboard. It has one hole, right by the shore. Pip slides in. CLICK! Perfect.',
  'Everyone cheers. But wait. Now the farm puzzle still has a hole in it. Where’s its last piece? They look and look. The cat stands up and stretches. She was sitting on it all along!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a rainy night, {name}, Grandpa, Lumi the fox and Dream the bunny tip a giant farm puzzle out onto the kitchen table. It has a red barn, a muddy pig, a duck pond and lots and lots of sky.',
  'By bedtime, the farm is nearly finished. Only one piece is left over. It’s a small, wiggly piece named Pip. He looks up at the big puzzle. “Where do I go?” he asks in a tiny voice.',
  'Pip tries to fit into the sky. Wiggle, wiggle, push. But his bumps point the wrong way, and he’s the wrong color too. The sky pieces shuffle aside politely, but there’s no room for him.',
  'He tries the barn, the pig and the duck pond. He squeezes so hard that one of his corners gets bent. “Ouch!” he says. The pig piece gives him a very worried look.',
  'Lumi paints Pip blue to match the sky. Dream gives him a duck sticker to match the pond. Grandpa even tries trimming one of his bumps with scissors. But it’s no good. He still doesn’t fit!',
  '“I don’t fit anywhere,” Pip sniffs. “Maybe I’m just a wrong piece.” He jumps off the edge of the table, rolls across the floor like a little wheel and disappears.',
  '{name} searches everywhere with a flashlight: under the rug, behind the curtains, inside a slipper. At last, {name} finds Pip under the sofa, hiding with a lost sock, a crayon and a very old raisin.',
  '{name} gently wipes off the blue paint and peels off the duck sticker, then looks closely at Pip. There, on his front, is a tiny pink seashell and the white curl of a blue wave.',
  '“Pip, you’re not a wrong piece at all. You’re from the beach puzzle!” {name} pulls the old beach puzzle from the cupboard. It has exactly one hole, right by the shore. Pip slides in. CLICK! Perfect.',
  'Everyone cheers, and Pip glows with happiness. But wait. Now the farm puzzle still has a hole in it. Where’s its real last piece? They look and look. Then the cat stands up and stretches. She was sitting on it all along!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a rainy night, with the rain drumming on the windows, {name}, Grandpa, Lumi the fox and Dream the bunny tip a giant farm puzzle out onto the kitchen table. It has a red barn, a muddy pig, a duck pond, a tractor and lots and lots of sky.',
  'By bedtime, the farm is nearly finished, and only one piece is left over. It’s a small, wiggly piece named Pip. He looks up at the enormous puzzle, which seems very finished without him. “Where do I go?” he asks in a tiny voice.',
  'Pip tries to fit into the sky. Wiggle, wiggle, push. But his bumps point the wrong way, and he’s completely the wrong color too. The sky pieces shuffle aside politely, but there just isn’t room for him.',
  'He tries the barn, the pig and the duck pond. He squeezes so hard that one of his corners gets bent. “Ouch!” he says. The pig piece gives him a very worried look, and the tractor piece pretends not to notice.',
  'Lumi paints Pip blue to match the sky. Dream gives him a duck sticker to match the pond. Grandpa even tries carefully trimming one of his bumps with scissors. But it’s no good at all. He still doesn’t fit!',
  '“I don’t fit anywhere,” Pip sniffs. “Maybe I’m just a wrong piece, and nobody needs me.” He jumps off the edge of the table, rolls across the floor like a little wheel and disappears into the shadows.',
  '{name} searches everywhere with a flashlight: under the rug, behind the curtains, inside a slipper and in the toy box. At last, {name} finds Pip under the sofa, hiding with a lost sock, a crayon and a very old raisin.',
  '{name} gently wipes off the blue paint, carefully peels off the duck sticker, then looks closely at Pip in the flashlight beam. There, on his front, is a tiny pink seashell and the white, foamy curl of a blue wave.',
  '“Pip, you’re not a wrong piece at all. You’re just from a different puzzle. You’re from the beach!” {name} pulls the old beach puzzle from the cupboard. It has exactly one hole, right by the shore. Pip slides in. CLICK! Perfect.',
  'Everyone cheers, and Pip glows with happiness at the edge of the sea. But wait. Now the farm puzzle still has a hole in it. Where’s its real last piece? They look and look. Then the cat stands up and stretches. She was sitting on it all along!',
];

export default {
  id: 'puzzle-piece-who-didnt-fit',
  title: 'The Puzzle Piece Who Didn’t Fit',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'When the big farm puzzle is nearly done, one little piece named Pip is left over. He tries the sky, the barn and the pig, but he doesn’t fit anywhere, until {name} looks closely.',
  lesson: 'Feeling left out doesn’t mean you’re wrong; you just haven’t found your place yet.',
  artStyle:
    'Cozy, playful picture-book art in warm watercolor and pencil with exaggerated scale from a puzzle piece’s view: a rainy-night kitchen table covered in a giant farm jigsaw (red barn, muddy pig, duck pond, tractor, big sky), a small wiggly puzzle piece with a sweet face, painted blue and wearing a duck sticker, rolling across the floor like a wheel, a flashlight beam under a sofa with a lost sock, crayon and raisin, a beach jigsaw with one hole by the shore, a cat sitting on the missing farm piece. Warm lamplight, barn red, sky blue and sandy beach tones. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Tender, funny and clear.',
  scenes: [
    'A rainy-night kitchen: the child, Grandpa, Lumi the orange fox and Dream the white bunny starting a giant farm puzzle.',
    'The nearly finished farm puzzle and one small leftover piece with a sweet face asking where it goes.',
    'Pip trying to wiggle into the sky; sky pieces shuffling aside.',
    'Pip squeezing into the barn and pig, a corner bent; the pig piece worried.',
    'Pip painted blue with a duck sticker; Grandpa with little scissors; still not fitting.',
    'Pip rolling off the table like a little wheel into the shadows.',
    'The child with a flashlight finding Pip under the sofa beside a sock, crayon and raisin.',
    'The child wiping Pip clean, revealing a tiny seashell and a wave.',
    'The beach puzzle with one hole by the shore; Pip clicking into place.',
    'Everyone cheering; the cat stretching to reveal the farm puzzle’s missing piece.',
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
      ask: 'Where should {name} help Pip try next: the muddy pig, or the duck pond?',
      options: [
        {
          icon: '🐷',
          label: 'The muddy pig',
          line: '{name} helps Pip try the muddy pig. Oink! Not there.',
        },
        {
          icon: '🦆',
          label: 'The duck pond',
          line: '{name} helps Pip try the duck pond. Quack! Not there.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'Where should {name} look for Pip first: under the rug, or inside a slipper?',
      options: [
        {
          icon: '🧶',
          label: 'Under the rug',
          line: '{name} lifts the rug. Just dust bunnies! So {name} keeps looking.',
        },
        {
          icon: '🥿',
          label: 'Inside a slipper',
          line: '{name} peeks in a slipper. Just a warm, cozy spot! So {name} keeps looking.',
        },
      ],
    },
  ],
} satisfies StarterStory;
