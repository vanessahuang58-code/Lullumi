import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh, {name}!',
  'Rumble! Hee!',
  'A giggle! Boing!',
  'Shh! Boing, boing!',
  'More giggles!',
  'Hee hee hee!',
  'Books shake!',
  'Go outside!',
  'Ha ha ha!',
  'Hoot-hee!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream go to the library for story time. Mrs. Owl reads the story. Everyone has to be quiet.',
  'Then Dream’s tummy goes RUMBLE! It’s so funny that {name} giggles. Hee!',
  'The giggle pops out of {name}’s mouth like a pink ball. Boing! It bounces around the room!',
  '{name} tries to keep the giggles in. But that makes even more pop out! Boing, boing!',
  'The giggles bounce off the books. If one bumps you, you giggle too!',
  'Now Lumi giggles. Dream giggles. All the kids giggle!',
  'Even the books giggle! The letters jump off the pages and dance! The whole library shakes!',
  '“The giggles grow when you hold them in,” says Mrs. Owl. “Let’s go outside and let them out!”',
  'In the garden, everyone laughs as loud as they can. Ha ha ha! Then the giggles are all gone.',
  'They go back in for the story. It’s quiet now. Then Mrs. Owl giggles! “Hoot-hee!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny sit on cushions for quiet story time at the library. “Shh,” says Mrs. Owl.',
  'Then Dream’s tummy goes RUMBLE, like a little tractor. {name} tries not to laugh, but a giggle comes out. “Hee!”',
  'The giggle pops out like a pink bouncy ball. BOING! It bounces off the ceiling and lands on Mrs. Owl’s book.',
  '{name}’s cheeks go hot and red. {name} squeezes lips tight to hold the giggles in. But that makes more pop out! Boing, boing!',
  'The giggles bounce off the bookshelves, the globe and the fish tank. Every time one bumps someone, they giggle too!',
  'Soon Lumi is giggling, Dream is giggling, and a whole row of kids is rolling on the floor. Hee hee hee!',
  'Now the books are giggling, the shelves are shaking and the letters are jiggling off the pages! “Oh my!” hoots Mrs. Owl.',
  'Mrs. Owl notices the giggles get bigger when everyone squeezes them in. “Let’s let them out,” she says, “outside!”',
  'In the garden, everyone giggles as loud as they like for one whole minute. Ha ha ha! Then they feel calm and quiet.',
  'Back inside, story time begins again. Then Mrs. Owl turns a page and lets out a tiny giggle. “Hoot-hee!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny sit on soft cushions for quiet story time at the library. Mrs. Owl the librarian opens a big book. “Shhh,” she says. “Ears open, mouths closed.”',
  'Then, in the quietest part, Dream’s tummy goes RRRUMBLE, like a little tractor. {name} tries very hard not to laugh. But a giggle squeaks out anyway. “Hee!”',
  'The giggle pops out like a pink bouncy ball with a smiley face. BOING! It bounces off the ceiling, off a lamp, and lands right in the middle of Mrs. Owl’s book.',
  '{name}’s cheeks go hot and red. Everyone is looking! {name} squeezes lips tight to keep the giggles in. But that just makes them squirt out faster. Boing! Boing! Boing!',
  'The giggles bounce off the bookshelves, the spinning globe and the fish tank. And every time a giggle bumps into somebody, that somebody starts giggling too!',
  'Soon Lumi is giggling, Dream is giggling, and a whole row of kids is rolling on the carpet, holding their tummies. Hee hee hee! Ha ha ha!',
  'Now even the books are giggling. The shelves are shaking, and the letters are jiggling right off the pages! “Oh my, oh my!” hoots Mrs. Owl, her feathers fluffed up.',
  'Mrs. Owl watches carefully. The giggles grow bigger every time someone tries to squash them in. “I know,” she says. “Let’s not squash them. Let’s let them out, outside!”',
  'Everyone hurries into the library garden. For one whole minute, they giggle as loudly as they like. Ha ha ha! Then they flop on the grass, feeling calm, quiet and happy.',
  'Back inside, story time starts again, and it’s perfectly quiet. {name}’s cheeks feel normal. Then Mrs. Owl turns a page and a tiny giggle escapes from her beak. “Hoot-hee!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny sit on soft cushions for quiet story time at the library. Mrs. Owl the librarian opens a big book and peers over her glasses. “Shhh,” she says. “Ears open, mouths closed.”',
  'Then, in the very quietest part of the story, Dream’s tummy goes RRRUMBLE, like a little tractor starting up. {name} tries very, very hard not to laugh. But a giggle squeaks out anyway. “Hee!”',
  'The giggle pops out like a pink bouncy ball with a smiley face. BOING! It bounces off the ceiling, ricochets off a lamp and lands right in the middle of Mrs. Owl’s open book.',
  '{name}’s cheeks go hot and red. Everyone is looking! {name} squeezes lips tight to keep the giggles in. But that just makes them squirt out faster, like toothpaste. Boing! Boing! Boing!',
  'The giggles bounce off the bookshelves, the spinning globe and the goldfish tank. And every time a giggle bumps into somebody, that somebody starts giggling too, as if giggles are catching!',
  'Soon Lumi is giggling, Dream is giggling, and a whole row of kids is rolling on the carpet, holding their tummies. Hee hee hee! Ha ha ha! Even the goldfish is blowing giggly bubbles.',
  'Now even the books are giggling. The shelves are shaking, and the letters are jiggling right off the pages and dancing on the carpet! “Oh my, oh my!” hoots Mrs. Owl, her feathers fluffed up like a pillow.',
  'Mrs. Owl watches carefully. The giggles grow bigger every single time someone tries to squash them in. “I know,” she says. “Let’s stop squashing them. Let’s let them out properly, outside!”',
  'Everyone hurries out into the library garden. For one whole minute, they giggle as loudly as they possibly can. Ha ha ha! Then they flop down on the grass, feeling calm, quiet and happy inside.',
  'Back inside, story time starts again, and it’s perfectly, wonderfully quiet. {name}’s cheeks feel cool again. Then Mrs. Owl turns a page, and a tiny giggle escapes from her own beak. “Hoot-hee!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name}, Lumi the fox and Dream the bunny sit on soft velvet cushions for quiet story time at the library. Mrs. Owl the librarian opens an enormous book and peers over her half-moon glasses. “Shhh,” she says. “Ears open, mouths closed, imaginations ready.”',
  'Then, in the very quietest, most serious part of the story, Dream’s tummy goes RRRUMBLE, like a little tractor starting up on a cold morning. {name} tries very, very hard not to laugh. But a giggle squeaks out anyway. “Hee!”',
  'The giggle pops out like a pink bouncy ball with a smiley face. BOING! It bounces off the ceiling, ricochets off a reading lamp and lands right in the middle of Mrs. Owl’s open book, wiggling happily.',
  '{name}’s cheeks go hot and red. Everyone is looking! {name} squeezes lips tight to keep the giggles locked in. But that just makes them squirt out faster, like toothpaste from a squeezed tube. Boing! Boing! Boing!',
  'The giggles bounce off the tall bookshelves, the spinning globe and the goldfish tank. And every time a giggle bumps into somebody, that somebody starts giggling too, as if giggles are the most catching thing in the world!',
  'Soon Lumi is giggling, Dream is giggling, and a whole row of kids is rolling on the carpet, holding their tummies and kicking their feet. Hee hee hee! Ha ha ha! Even the goldfish is blowing giggly little bubbles.',
  'Now even the books are giggling. The shelves are shaking, and the letters are jiggling right off the pages and dancing across the carpet in wiggly lines! “Oh my, oh my!” hoots Mrs. Owl, her feathers fluffed up like a pillow.',
  'Mrs. Owl watches carefully through her glasses. The giggles grow bigger every single time someone tries to squash them in. “I know what’s happening,” she says. “Giggles hate being squashed. Let’s let them out properly, outside!”',
  'Everyone hurries out into the library garden, past the roses. For one whole minute, they giggle as loudly as they possibly can, at the sky and the clouds and each other. Ha ha ha! Then they flop down on the grass, feeling calm, quiet and happy inside.',
  'Back inside, story time starts again, and it’s perfectly, wonderfully quiet. The letters have climbed back onto their pages, and {name}’s cheeks feel cool again. Then Mrs. Owl turns a page, and a tiny giggle escapes from her own beak. “Hoot-hee!”',
];

export default {
  id: 'giggle-that-wouldnt-stop',
  title: 'The Giggle That Wouldn’t Stop',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'At quiet story time, Dream’s tummy rumbles and {name} lets out one tiny giggle. BOING! It bounces off the ceiling, and soon giggles are bouncing all over the library!',
  lesson:
    'Feeling embarrassed happens to everyone, and sometimes the best thing is to let a feeling out in the right place.',
  artStyle:
    'Cheerful, bouncy picture-book art in bright watercolor and ink with exaggerated motion: a cozy old library with towering shelves, a spinning globe and a goldfish tank, kids on velvet cushions, a kind owl librarian with half-moon glasses, giggles drawn as little pink bouncy balls with smiley faces ricocheting everywhere with motion lines, books shaking with laughter, letters jiggling off pages and dancing across the carpet, a sunny library garden full of kids laughing on the grass. Warm wood browns, soft pinks and sunny greens. Lumi is a small orange fox with a softly glowing tail, Dream a white bunny. Joyful, funny and clear.',
  scenes: [
    'Quiet story time in a cozy library; the child, Lumi the orange fox and Dream the white bunny on cushions; an owl librarian with glasses.',
    'Dream’s tummy rumbling; the child holding back a giggle.',
    'A pink bouncy giggle with a smiley face bouncing off the ceiling onto the owl’s book.',
    'The child with red cheeks and pressed lips as more giggles squirt out.',
    'Giggles bouncing off shelves, a globe and a goldfish tank, making others giggle.',
    'Kids rolling on the carpet laughing; Lumi and Dream giggling; the goldfish blowing bubbles.',
    'Books shaking with laughter and letters dancing off the pages; the owl’s feathers fluffed.',
    'Mrs. Owl raising a wing with an idea.',
    'Everyone laughing loudly on the grass in the sunny library garden.',
    'Quiet story time again; Mrs. Owl letting out a tiny “hoot-hee” giggle.',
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
      ask: 'How should {name} try to stop the giggles: cover up with a cushion, or think of something very boring?',
      options: [
        {
          icon: '🛋️',
          label: 'Hide behind a cushion',
          line: '{name} hides behind a cushion. But a giggle wiggles out the side!',
        },
        {
          icon: '🧦',
          label: 'Think of boring socks',
          line: '{name} thinks very hard about boring gray socks. It doesn’t work at all!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What should {name} try to catch: the bouncing giggles, or the dancing letters?',
      options: [
        {
          icon: '🩷',
          label: 'The giggles',
          line: '{name} grabs at a giggle. It squeaks and boings away. Hee!',
        },
        {
          icon: '🔤',
          label: 'The letters',
          line: '{name} catches a wiggly letter A. It tickles {name}’s hand!',
        },
      ],
    },
  ],
} satisfies StarterStory;
