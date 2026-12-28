import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'The library.',
  'An egg. Wobble!',
  'Crack! A dragon!',
  'Munch. Letters gone!',
  'More munching.',
  'Pip grows big.',
  'Hic! Letters fly!',
  'Pip looks sad.',
  '{name} writes.',
  'Pip hops home.',
  'Letters go back.',
  'LIBR RY! Ha!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}, Lumi and Dream are at the library. It has lots of old books.',
  'They open an old book. There’s a picture of an egg in it. The egg moves!',
  'Crack! A tiny dragon comes out of the egg, right off the page! His name is Pip.',
  'Pip is hungry. Munch, munch! He eats the letters off a page!',
  'He eats more and more words, from books and from signs!',
  'Each word makes Pip grow. Now he’s as big as a sofa!',
  'Hic! Pip gets the hiccups. Letters fly out of his mouth!',
  'Then Pip looks at his old book. The pages are empty. He looks so sad.',
  '{name} knows why! “Nobody wrote a story for Pip!” So {name} writes him one.',
  'In the story, Pip has a cozy cave and lots of cookies. Pip smiles. He gets small again and hops back in his book.',
  'The letters he ate fly back to their books.',
  'But the sign says LIBR RY. The A is gone! Pip kept it for a snack.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On a rainy day, {name}, Lumi and Dream explore the oldest shelf in the library.',
  'They find a dusty book. Inside is just one picture: a speckled egg. It wobbles!',
  'Crack! A tiny dragon, as small as a teacup, pops right out of the page. “Pip!” it squeaks.',
  'Pip is hungry. Munch, munch. Pip eats the letters off a page! Now it says “Once upon a.”',
  'Pip flutters about, munching. A cat book now says “The C t.” A poster just says “R AD!”',
  'With every word, Pip grows bigger. Soon Pip is as big as a dog, then a sofa!',
  '“Hic!” Pip hiccups, and letters fly everywhere, landing on heads and shelves. What a mess!',
  'Then {name} notices something. Pip keeps looking at the old book’s empty pages, and sighing.',
  '“Pip’s not naughty,” says {name}. “Pip’s story was never written!” So {name} writes one.',
  'It’s about a dragon named Pip, with a cozy cave and a mountain of alphabet cookies. Pip smiles, shrinks, and hops back in.',
  'Pip gives one big burp, and all the eaten letters zoom back to their books. Phew!',
  'Now Pip waves whenever {name} opens the book. But the sign still says “LIBR RY.” Pip kept the A for a snack.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On a rainy afternoon, {name}, Lumi the fox and Dream the bunny go exploring in the library, all the way to the oldest, dustiest shelf at the very back.',
  'There they find a little book with a cracked leather cover. Inside, there is only one picture: a speckled egg on a white page. And as they look at it, the egg wobbles!',
  'Crack, crack, CRACK! A tiny green dragon, as small as a teacup, pops right out of the page and flaps its little wings. “Pip!” it squeaks. That must be its name.',
  'Pip looks around and sniffs. Pip is hungry. Munch, munch, munch. Pip nibbles the letters right off a storybook page! Now it only says, “Once upon a.”',
  'Pip flutters about the library, munching happily. A book called “The Cat” now says “The C t.” A poster that said “READ!” now just says “R AD!”',
  'And with every word Pip eats, Pip grows bigger. As big as a cat. As big as a dog. As big as a sofa! The librarian’s glasses slide right down her nose.',
  '“HIC!” Pip hiccups, and a whole shower of letters bursts out, bouncing off the shelves, landing on heads and tangling in Lumi’s tail. The library is a jumble!',
  'Then {name} notices something small. Between munches, Pip keeps flying back to the old book, peeking at its empty pages, and giving a sad little sigh.',
  '“Pip isn’t being naughty,” says {name}. “Pip’s story was never written, so Pip has no home, and nothing to eat!” So {name} sits down and starts to write.',
  'It’s a story about a dragon named Pip, who has a cozy cave and a mountain of crunchy alphabet cookies. Pip reads it, smiles, shrinks, and hops back into the book.',
  'Snuggled in the new cave, Pip gives one great big BURP. And all the eaten letters come zooming out, flying back to their own books and posters. Phew!',
  'Now, whenever {name} opens the old book, Pip waves from the cozy cave. But the sign outside still says “LIBR RY.” Pip kept the A for a midnight snack.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On a rainy afternoon, {name}, Lumi the fox and Dream the bunny go exploring in the library, past the picture books and the big chairs, all the way to the oldest, dustiest shelf at the very back.',
  'There they find a little book with a cracked leather cover and no title. Inside, there is only one picture: a speckled egg on a plain white page. And as they look at it, the egg gives a wobble!',
  'Crack, crack, CRACK! A tiny green dragon, as small as a teacup, pops right out of the page and flaps its little leathery wings. “Pip!” it squeaks proudly. That must be its name.',
  'Pip looks around and sniffs the air. Pip is hungry. Munch, munch, munch. Pip nibbles the letters right off a storybook page like crumbs! Now the story only says, “Once upon a.”',
  'Pip flutters about the library, munching happily on everything. A book called “The Cat” now says “The C t.” A big poster that said “READ!” now just says “R AD!”',
  'And with every word Pip eats, Pip grows a little bigger. As big as a cat. As big as a dog. As big as a sofa! The librarian’s glasses slide right down to the end of her nose.',
  '“HIC!” Pip hiccups, and a whole shower of letters bursts out, bouncing off the shelves, landing on people’s heads, and tangling in Lumi’s tail. The whole library is one big jumble!',
  'Then {name} notices something small. In between munches, Pip keeps flying back to the old book, peeking sadly at its empty pages, and giving a long, lonely little sigh.',
  '“Pip isn’t being naughty,” says {name}. “Pip’s story was never written! So Pip has no home to go back to, and nothing to eat.” So {name} sits down at a table and starts to write.',
  'It’s a story about a dragon named Pip, who lives in a cozy cave with a mountain of crunchy alphabet cookies. Pip reads it, smiles a toothy smile, shrinks right down, and hops back into the book.',
  'Snuggled in the new cave, Pip gives one great big BURP. And all the eaten letters come zooming out, flying home to their own books and posters, clicking neatly into place. Phew!',
  'Now, whenever {name} opens the old book, Pip waves from the cozy cave. But the sign outside the door still says “LIBR RY.” Pip kept the A for a midnight snack.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On a rainy afternoon, when the windows are streaked with drops, {name}, Lumi the fox and Dream the bunny go exploring in the library, past the picture books and the squashy chairs, all the way to the oldest, dustiest shelf at the very back.',
  'There, wedged between two enormous atlases, they find a little book with a cracked leather cover and no title at all. Inside, there is only one picture: a speckled egg on a plain white page. And as they look at it, the egg gives a definite wobble!',
  'Crack, crack, CRACK! A tiny green dragon, no bigger than a teacup, pops right out of the page in a puff of paper dust and flaps its little leathery wings. “Pip!” it squeaks proudly, puffing out its chest. That must be its name.',
  'Pip looks around and sniffs the air with a twitchy nose. Pip is clearly hungry. Munch, munch, munch. Pip nibbles the letters right off a storybook page, as if they were crumbs! Now the story only says, “Once upon a.”',
  'Pip flutters about the library, munching happily on absolutely everything. A book called “The Cat” now says “The C t.” A big poster by the desk that said “READ!” now just says “R AD!” Someone’s shopping list disappears entirely.',
  'And with every word Pip eats, Pip grows a little bit bigger. As big as a cat. As big as a dog. As big as a sofa! Pip’s tail knocks a whole row of books over like dominoes, and the librarian’s glasses slide right down to the end of her nose.',
  '“HIC!” Pip hiccups, enormously, and a whole shower of letters bursts out of Pip’s mouth, bouncing off the shelves, landing on people’s heads, and tangling in Lumi’s tail like confetti. The whole library is one big, wordy jumble!',
  'Then, in the middle of all the chaos, {name} notices something small. In between munches, Pip keeps flying back to the old book, peeking sadly at its empty pages, and giving a long, lonely little sigh that puffs out a smoke ring.',
  '“Pip isn’t being naughty at all,” says {name}. “Pip’s story was never written! So Pip has no home to go back to, and nothing to eat except other people’s words.” So {name} sits down at a table and starts to write.',
  'It’s a story about a dragon named Pip, who lives in a cozy cave with a mountain of crunchy alphabet cookies, enough to last forever. Pip reads it over {name}’s shoulder, smiles a toothy smile, shrinks right down, and hops back into the book.',
  'Snuggled in the new cave, Pip gives one great big, rumbling BURP. And all the eaten letters come zooming out, flying home to their own books and posters and shopping lists, clicking neatly back into place. Phew!',
  'Now, whenever {name} opens the old book, Pip waves happily from the cozy cave, cookie in claw. But if you look at the sign outside the door, it still says “LIBR RY.” It turns out Pip kept the A for a midnight snack.',
];

export default {
  id: 'book-that-hatched-a-dragon',
  title: 'The Book That Hatched a Dragon',
  mood: 'daytime',
  genre: 'magic',
  blurb:
    'On the dustiest shelf in the library, you find an old book with just one picture: a speckled egg. It wobbles, it cracks, and out pops Pip, a teacup-sized dragon who is very, very hungry for words.',
  lesson:
    'When someone causes trouble, look closer: they might just need a home and a little kindness.',
  artStyle:
    'Whimsical, fever-dream magical picture-book art in bright watercolor and ink with exaggerated scale: a cozy old library with towering shelves, a cracked leather book with a speckled egg drawing, a tiny green dragon popping out of the page, letters being nibbled off pages and swirling in the air like confetti, the dragon growing huge and knocking books over like dominoes, a librarian’s glasses slipping, a cozy cave drawn on a page with a mountain of alphabet cookies, a sign reading “LIBR RY.” Warm wood browns, emerald green, cream paper and bright letter colors. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Playful, magical and clear.',
  scenes: [
    'A rainy day in a cozy old library; the child, Lumi the orange fox and Dream the white bunny at the dustiest back shelf.',
    'An old leather book open to a page with a speckled egg that is wobbling.',
    'A tiny teacup-sized green dragon cracking out of the page, squeaking “Pip!”',
    'Pip nibbling letters off a storybook page, leaving “Once upon a.”',
    'Pip fluttering around munching letters; a “The C t” book and an “R AD!” poster.',
    'Pip grown as big as a sofa, tail knocking books over; the librarian’s glasses slipping.',
    'Pip hiccuping a shower of letters that bounce everywhere and tangle in Lumi’s tail.',
    'The child noticing Pip sighing sadly over the old book’s empty pages.',
    'The child at a table, writing a story in the old book.',
    'Pip, small again, hopping back into a drawn cozy cave with a mountain of alphabet cookies.',
    'Pip burping and all the letters zooming back to their books and posters.',
    'Pip waving from the book; the library sign outside reading “LIBR RY.”',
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
      ask: 'How should {name} say hello to Pip: with a gentle wave, or a tiny bow?',
      options: [
        {
          icon: '👋',
          label: 'A gentle wave',
          line: '{name} gives Pip a gentle wave. Pip waves back with a tiny wing.',
        },
        {
          icon: '🙇',
          label: 'A tiny bow',
          line: '{name} gives Pip a tiny bow. Pip bows back, and nearly topples over.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} write Pip’s story with: a sparkly pen, or a fat green crayon?',
      options: [
        {
          icon: '🖊️',
          label: 'A sparkly pen',
          line: '{name} grabs a sparkly pen. Every word glitters a little on the page.',
        },
        {
          icon: '🖍️',
          label: 'A green crayon',
          line: '{name} grabs a fat green crayon, the exact color of Pip.',
        },
      ],
    },
  ],
} satisfies StarterStory;
