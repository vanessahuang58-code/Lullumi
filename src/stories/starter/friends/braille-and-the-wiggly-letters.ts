import type { PageTexts, StarterStory } from '../types';

// A shout-along refrain book: every time a letter wiggles away, the reader
// gets to call out “Try again!”

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Braille. She smiles!',
  'Braille will make a sign.',
  '{name} helps. A letter!',
  'Wiggle! It’s gone. Try again!',
  'Splash! Gone. Try again!',
  'A fish eats it! Try again!',
  'Braille’s smile droops. Oh.',
  'Braille grows back. Try again!',
  'Mimi says, “Water… wiggles.”',
  '{name} says, “Stones!”',
  'Homer brings stones. Fast!',
  'W-E-L-C-O-M-E!',
  'L is wiggly. Braille has an L too!',
  'Party time! Welcome!',
  'Wiggle! Try again! Ha ha!',
  'See you tomorrow, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Braille. She lives at the bottom of a lake. She’s an axolotl. That’s a little pink animal that swims. She always looks like she’s smiling!',
  'Tomorrow there’s a big party in the lake. Braille wants to make a sign that says WELCOME. But she doesn’t know how to write yet!',
  '{name} swims down to help her. Braille can write in the sand with her tail. “Let’s start with one letter,” says {name}.',
  'Braille writes the letter in the sand. But the water moves, and it washes the letter away! What do we say? “Try again!”',
  'So Braille tries again. Then Homer the otter swims by, very fast. Splash! He messes up the sand. The letter is gone! “Try again!”',
  'Braille tries again. A little fish looks at her letter. He thinks it’s a worm, and he tries to eat it! “Try again!”',
  'Now Braille is a little bit sad. “My letters won’t stay still,” she says.',
  '“If an axolotl loses a leg, it can grow a new one,” says Braille. “So if I lose my letter, I can make a new one too!” She won’t give up!',
  'Mimi the turtle talks very slowly. “The water… always… moves,” he says. That’s why the letters go away. The sand moves with the water!',
  'Homer is playing with a stone. {name} sees it. “Stones are heavy!” says {name}. “The water can’t wash them away! Let’s use stones!”',
  'Homer gets lots of little stones, fast, fast, fast. Mimi brings the big ones on his back, slow, slow, slow.',
  'They put the stones down to make letters. W, E, L, C, O, M, E! The water moves, but the letters stay right there!',
  'But they run out of stones for the L! So Braille draws an L in the sand with her tail. It’s all wiggly. “That one is mine,” she says. “There’s an L in Braille, too!”',
  'Now it’s time for the party! Everyone can read the sign. WELCOME! The wiggly L looks like it’s waving hello.',
  'Braille writes her name in the sand for all her friends. It washes away every time. “Try again!” they all shout, and they laugh. Now it’s a game!',
  'Tomorrow, Braille will learn a new word. What if it washes away? You know what to say! “Try again!” See you tomorrow, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Down in Glimmer Lake lives Braille the axolotl. She is pink, with frilly gills like a little crown, and she is always smiling. Axolotl faces just grow that way.',
  'Tomorrow is the Splash Party, and Braille has a big job: make the WELCOME sign. “Can you write?” asks Homer the otter. “Not yet,” says Braille, smiling. “But I will!”',
  'She draws in the soft sand at the bottom of the lake, using the tip of her tail. Her gills turn extra pink when she thinks hard. {name} swims down beside her. “Let’s start with one letter.”',
  'Braille copies it with her tail, very carefully. Then the water wiggles. Swish! The letter wobbles away into squiggles. “Oh!” says Braille. And everybody shouts: “Try again!”',
  'So Braille tries again. But Homer zooms past, spinning and flipping, because otters cannot sit still. Splash! Squiggles everywhere. “Try again!”',
  'Braille tries again. This time a little fish swims over, stares at a squiggle, thinks it’s a worm, and gobbles it up. “Hey! That was my E!” “Try again!”',
  'Braille looks at the sand. Her smile droops, just a tiny bit (it always comes back). “My letters won’t stay still,” she says quietly.',
  '“Did you know,” Braille says to {name}, “if an axolotl loses a leg, it grows a new one?” “Really?” “Really. We grow things back. So I can grow back a try.”',
  'Mimi the turtle paddles over, very slowly. “The water…” he says. Everyone waits. “…always…” Everyone waits some more. “…wiggles.” It is a very good point.',
  'Homer is juggling his favorite stone, the one he keeps in his armpit pocket. {name} watches it. Then {name} has an idea. “Stones don’t wiggle!”',
  'Homer dives to his secret stone pile. He has hundreds! He brings them up, fast, fast, fast. Mimi carries the heavy ones on his shell, slow, slow, slow.',
  'Stone by stone, they make the letters: W, E, L, C, O, M, E. The water wiggles and swishes. The stones stay right where they are.',
  'But they’re one L short. Braille looks at the empty spot. Then she draws an L in the sand with her tail, wiggly as can be. “That one is mine. There’s an L in Braille, too.”',
  'At the Splash Party, every guest reads the sign: WELCOME! The wiggly L wiggles hello to each of them. The little fish comes too. It does not eat anything. Mostly.',
  'Braille writes her name in the sand for every guest. Every time, it wiggles away, and everyone shouts, “Try again!” and laughs. It’s the best game of the party.',
  'Tomorrow, Braille will try a brand-new word. And if it wiggles away? You know what to say. “Try again!” See you tomorrow, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Down in Glimmer Lake, among the reeds and the shimmering pebbles, lives Braille the axolotl. She is pink, with frilly gills like a little crown, and she is always smiling. Axolotl faces just grow that way.',
  'Tomorrow is the Splash Party, and Braille has a very big job: make the WELCOME sign for the guests. “Can you write?” asks Homer the otter. “Not yet,” says Braille, smiling. “But I will!”',
  'She draws in the soft sand at the bottom of the lake, using the tip of her tail like a pencil. Her gills turn extra pink whenever she thinks hard. {name} swims down beside her. “Let’s start with just one letter.”',
  'Braille copies it with her tail, very, very carefully. Then the water wiggles. Swish! The letter wobbles and wobbles away into squiggles. “Oh!” says Braille. And everybody shouts: “Try again!”',
  'So Braille tries again. But Homer zooms past, spinning and flipping and twirling, because otters really cannot sit still. Splash! Squiggles everywhere. “Sorry!” says Homer. “Try again!”',
  'Braille tries again. This time a little striped fish swims over, stares at a squiggle, decides it’s a worm, and gobbles it right up. “Hey! That was my E!” says Braille. “Try again!”',
  'Braille looks at the empty sand. Her smile droops, just a tiny bit (don’t worry, it always comes back). “My letters just won’t stay still,” she says quietly.',
  '“Did you know,” Braille says to {name}, “if an axolotl loses a leg, it grows a brand-new one?” “Really?” says {name}. “Really. Axolotls grow things back. So I can grow back a try.”',
  'Mimi the turtle paddles over, very slowly. “The water…” he says. Everyone waits. “…always…” Everyone waits a little longer. “…wiggles.” It takes him a while, but it is a very good point.',
  'Homer is juggling his favorite stone, the smooth gray one he keeps tucked in his armpit pocket. {name} watches it go up and down. Then {name} has an idea. “Stones don’t wiggle!”',
  'Homer dives to his secret stone pile. He has hundreds of them! He brings them up, fast, fast, fast. Mimi carries the heaviest ones on his back, slow, slow, slow.',
  'Stone by stone, they make the letters together: W, E, L, C, O, M, E. The water wiggles and swishes all around. But the stones stay right where they are.',
  'But they’re one L short. Braille looks at the empty spot. Then she smiles and draws an L in the sand with her tail, as wiggly as can be. “That one is mine. There’s an L in Braille, too.”',
  'At the Splash Party, every guest reads the sign: WELCOME! The wiggly L wiggles hello to each one of them. The little striped fish comes too. It does not eat anything this time. Mostly.',
  'Braille writes her name in the sand for every single guest. Every time, it wiggles away, and everyone shouts, “Try again!” and laughs and laughs. It’s the best game of the whole party.',
  'Tomorrow, Braille will try a brand-new word. And if it wiggles away? You know exactly what to say. All together now: “Try again!” See you tomorrow, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Down in Glimmer Lake, among the swaying reeds and the shimmering pebbles, lives Braille the axolotl. She is pink, with frilly gills that stick out like a little crown, and she is always smiling. Axolotl faces just grow that way, even on a bad day.',
  'Tomorrow is the Splash Party, the biggest party of the summer, and Braille has a very important job: make the WELCOME sign for all the guests. “Can you write?” asks Homer the otter. “Not yet,” says Braille, smiling. “But I will!”',
  'She draws in the soft sand at the bottom of the lake, using the tip of her tail like a pencil. Her frilly gills turn extra pink whenever she thinks hard. {name} swims down beside her. “Let’s start with just one letter, nice and big.”',
  'Braille copies it with her tail, very, very carefully, tongue poking out. Then the water wiggles. Swish! The letter wobbles and wobbles and wobbles away into squiggles. “Oh!” says Braille. And everybody shouts: “Try again!”',
  'So Braille tries again. But Homer zooms past, spinning and flipping and twirling, because otters really, truly cannot sit still. Splash! Squiggles everywhere, all over the sand. “Sorry!” calls Homer, already somewhere else. “Try again!”',
  'Braille tries again. This time a little striped fish swims over, stares at a squiggle for a long time, decides it must be a worm, and gobbles it right up. “Hey! That was my E!” says Braille. “Try again!”',
  'Braille looks at the empty sand where her letters used to be. Her smile droops, just a tiny bit (don’t worry, it always comes back). “My letters just won’t stay still,” she says quietly. “Not even one.”',
  '“Did you know,” Braille says to {name}, “if an axolotl loses a leg, it grows a brand-new one?” “Really?” says {name}. “Really. Axolotls grow things back. So I can grow back a try. As many as I need.”',
  'Mimi the turtle paddles over, very slowly. “The water…” he says. Everyone waits. “…always…” Everyone waits a little longer, and Homer does three somersaults. “…wiggles.” It takes him a while, but it is a very good point.',
  'Homer is juggling his favorite stone, the smooth gray one he always keeps tucked in the little pocket of skin under his arm. {name} watches it go up and down, up and down. Then {name} has an idea. “Stones don’t wiggle!”',
  'Homer dives to his secret stone pile behind the reeds. He has hundreds of them! He brings them up one by one, fast, fast, fast. Mimi carries the heaviest ones on his back, slow, slow, slow. Both ways work.',
  'Stone by stone, they make the letters together: W, E, L, C, O, M, E. The water wiggles and swishes and swirls all around. But the stones stay exactly where they are, steady as anything.',
  'But they’re one L short, and there are no stones left. Braille looks at the empty spot. Then she smiles and draws an L in the sand with her tail, as wiggly as can possibly be. “That one is mine. There’s an L in Braille, too.”',
  'At the Splash Party, every guest reads the sign: WELCOME! And the wiggly L wiggles hello to each one of them. The little striped fish comes to the party too. It does not eat anything this time. Mostly.',
  'Braille writes her name in the sand for every single guest. Every time, the water wiggles it away, and everyone shouts, “Try again!” and laughs and laughs. It turns out to be the best game of the whole party.',
  'Tomorrow, Braille will try a brand-new word, maybe even a long one. And if it wiggles away? You know exactly what to say. All together now: “Try again!” See you tomorrow, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Down in Glimmer Lake, among the swaying reeds and the shimmering pebbles, lives Braille the axolotl. She is pink, with frilly gills that stick out like a little crown, and she is always smiling. Axolotl faces just grow that way, even on a bad day, even on a Monday.',
  'Tomorrow is the Splash Party, the biggest party of the whole summer, and Braille has a very important job: make the WELCOME sign for all the guests. “Can you write?” asks Homer the otter. “Not yet,” says Braille, smiling her biggest smile. “But I will!”',
  'She draws in the soft sand at the bottom of the lake, using the tip of her tail like a pencil. Her frilly gills turn extra pink whenever she thinks hard, and right now they are very pink. {name} swims down beside her. “Let’s start with just one letter, nice and big.”',
  'Braille copies it with her tail, very, very carefully, with her tongue poking out of the corner of her mouth. Then the water wiggles. Swish! The letter wobbles and wobbles and wobbles away into squiggles. “Oh!” says Braille. And everybody shouts: “Try again!”',
  'So Braille tries again. But Homer zooms past, spinning and flipping and twirling, because otters really, truly, absolutely cannot sit still. Splash! Squiggles everywhere, all over the sand. “Sorry!” calls Homer, who is already somewhere else entirely. “Try again!”',
  'Braille tries again. This time a little striped fish swims over, stares at a squiggle for a long, long time, decides it must be a worm, and gobbles it right up. “Hey! That was my E!” says Braille. The fish looks guilty. “Try again!”',
  'Braille looks at the empty sand where all her letters used to be. Her smile droops, just a tiny bit (don’t worry, it always comes back). “My letters just won’t stay still,” she says quietly. “Not even one of them.”',
  '“Did you know,” Braille says to {name}, “if an axolotl loses a leg, it grows a brand-new one, good as new?” “Really?” says {name}. “Really. Axolotls grow things back. So I can grow back a try. As many tries as I need.”',
  'Mimi the turtle paddles over, very slowly. “The water…” he says. Everyone waits. “…always…” Everyone waits a little longer, and Homer does three somersaults and a backflip. “…wiggles.” It takes him a while, but it is a very, very good point.',
  'Homer is juggling his favorite stone, the smooth gray one he always keeps tucked in the little pocket of skin under his arm, the way real otters do. {name} watches it go up and down, up and down. Then {name} has an idea. “Stones don’t wiggle!”',
  'Homer dives to his secret stone pile behind the reeds. He has hundreds and hundreds of them! He brings them up one by one, fast, fast, fast. Mimi carries the heaviest ones on his back, slow, slow, slow. Both ways work just fine.',
  'Stone by stone, they make the letters together: W, E, L, C, O, M, E. The water wiggles and swishes and swirls all around them. But the stones stay exactly where they are, steady as anything, not wiggling one bit.',
  'But they’re one L short, and there are no stones left anywhere. Braille looks at the empty spot for a long moment. Then she smiles and draws an L in the sand with her tail, as wiggly as can possibly be. “That one is mine. There’s an L in Braille, too.”',
  'At the Splash Party, every single guest reads the sign: WELCOME! And the wiggly L wiggles hello to each one of them. The little striped fish comes to the party too. It does not eat anything this time. Mostly. Almost nothing.',
  'Braille writes her name in the sand for every guest, one by one. Every time, the water wiggles it away, and everyone shouts, “Try again!” and laughs and laughs until bubbles come out of their noses. It turns out to be the best game of the whole party.',
  'Tomorrow, Braille will try a brand-new word, maybe even a long one with lots of letters. And if it wiggles away? You know exactly what to say. Take a big breath. All together now: “Try again!” See you tomorrow, {name}!',
];

export default {
  id: 'braille-and-the-wiggly-letters',
  title: 'Braille and the Wiggly Letters',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Braille the axolotl is making the WELCOME sign for the Splash Party, but her letters keep wiggling away in the water. Shout “Try again!” as {name} helps her find letters that stay put.',
  lesson: 'Trying again is how we learn, and our own wiggly way can be special.',
  artStyle:
    'Bright, bubbly underwater lake art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), playful and sunny. Braille is a small pink axolotl with six frilly gills like a crown that turn brighter pink when she concentrates, and a permanent sweet smile. Homer is a sleek brown otter, always mid-spin, with a smooth gray stone tucked under his arm. Mimi is an old green turtle with moss on his shell. Golden sand on the lakebed, reeds, sunbeams through the water, letters drawn in sand that wobble into squiggles (shown with motion lines), a little striped fish. “Try again!” appears in big, bouncy hand-lettering each time.',
  scenes: [
    'Braille smiling among reeds and pebbles at the bottom of Glimmer Lake.',
    'Braille and Homer talking about the WELCOME sign for the Splash Party.',
    'Braille drawing in the sand with her tail, gills glowing pink; the child swimming down.',
    'A sand letter wobbling into squiggles; big lettering “Try again!”',
    'Homer zooming past in a spin, splashing the sand.',
    'A striped fish gobbling a squiggle; Braille protesting.',
    'Braille looking at the empty sand, smile drooping a little.',
    'Braille telling the child about growing back.',
    'Mimi speaking very slowly while Homer somersaults.',
    'Homer juggling his favorite stone; the child’s idea.',
    'Homer racing up with stones, Mimi carrying big ones slowly.',
    'The stone letters WELCOME on the lakebed, water swirling around them.',
    'Braille drawing a wiggly L in the sand to finish the sign.',
    'The Splash Party: guests arriving, the wiggly L waving hello.',
    'Everyone laughing and shouting “Try again!” as Braille’s name wiggles away.',
    'Braille waving goodbye, a new word ready to try.',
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
      ask: 'Which letter should {name} show Braille first: the pointy W, or the round O?',
      options: [
        {
          icon: '〰️',
          label: 'The pointy W',
          line: '{name} draws a big pointy W in the sand: down, up, down, up.',
        },
        {
          icon: '⭕',
          label: 'The round O',
          line: '{name} draws a big round O in the sand, all the way around.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which stones should {name} and the friends use for the sign: shiny white ones, or speckled brown ones?',
      options: [
        {
          icon: '⚪',
          label: 'Shiny white',
          line: '“Shiny white ones!” says {name}. “So everyone can see them.”',
        },
        {
          icon: '🟤',
          label: 'Speckled brown',
          line: '“Speckled brown ones!” says {name}. “Like freckles.”',
        },
      ],
    },
  ],
} satisfies StarterStory;
