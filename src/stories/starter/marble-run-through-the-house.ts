import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'One marble. Big idea!',
  'Too steep! Banjo grabs it!',
  'Test two: too slow.',
  'Test three: bounce! Ting!',
  'Tape it. Tuck it.',
  'Tubes! Books! Funnel!',
  'Down the stairs?',
  'Ready, {name}?',
  'Here, Banjo. Ready? Go!',
  'Clack, clack, clack!',
  'DING! Dinner!',
  'Again! Banjo waits.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi have a marble. That’s a little glass ball. They want it to roll all the way from the attic to the kitchen!',
  'Test one! They let it roll straight down. That’s too fast! The marble flies away. And Banjo the cat takes it! He loves round things.',
  'Test two! They make the path almost flat. That’s too slow! The marble rolls a little. Then it stops.',
  'Test three! This path is too bumpy! The marble hops out and hits a glass. Ting! What a pretty sound!',
  '“The marble keeps falling out,” says {name}. “Let’s make it roll in tubes, like a slide!” They push the end of each tube into the next one.',
  'They use tubes and books and a ruler. The path gets longer and longer! It goes all the way down the hall.',
  'Now the marble has to go down the stairs. They cut a pool noodle in half. The marble can roll down the middle of it!',
  'But the kitchen door is shut! {name} sees the little door for the cat. They hold it open, so the marble can go in.',
  'Banjo wants the marble again! So {name} gives him a ping-pong ball to play with. Now it’s time for the last test. Go, marble, go!',
  'It goes down the tubes! It goes down the stairs! It goes through the cat’s little door!',
  'And then, DING! It hits the dinner bell in the kitchen! It rolled all the way!',
  'That bell means it’s time to eat. Dinner! Now they use the marble to ring the bell every night. And Banjo waits for it by his little door.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Rainy Saturday. {name} and Lumi have one blue marble and a big idea: a marble run from the attic to the kitchen!',
  'Test one: straight down the ladder. Too steep! The marble shoots out, and Banjo the cat, who collects round things, carries it off to his basket.',
  'Test two: a ramp that is almost flat. Too slow! The marble rolls, slows… and stops in the hall.',
  'Test three: too bouncy! The marble hops at a bump, flies out and hits a glass. Ting! Everyone stops.',
  '“Oops,” says {name}. “But wow, what a sound!” The marble keeps falling out. So {name} tucks each tube inside the next one, like a long slide.',
  'The marble run gets longer and longer: tubes, books, a ruler, a cereal box, a funnel. It goes all the way along the hall.',
  'Next come the stairs. {name} lays down a long pool noodle, cut in half to make a groove. The marble zips down it, all the way to the bottom.',
  'Last problem: the kitchen door is shut. {name} props the little cat flap open with a clothes peg. Now the marble can roll right through.',
  'Final test. Banjo watches, tail twitching. So {name} rolls Banjo a ping-pong ball, just for Banjo. Then {name} lets go at the top.',
  'Clack, clack, clack! Down the tubes, along the books, down the bendy noodle on the stairs, and through the cat flap…',
  '…along the ruler, around the funnel, and DING! It hits the dinner bell! The “ting” idea worked!',
  '“Dinner’s ready!” calls Uncle Teo. Every night now, a marble rings the bell. And on Sundays, they find the lost ones in Banjo’s basket.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a rainy Saturday. {name} and Lumi have one blue marble, a box of cardboard tubes and a very big idea: a marble run from the attic all the way to the kitchen!',
  'Engineers have a rule: build, test, fix, repeat. Test one: straight down the attic ladder. Too steep! The marble shoots out, and Banjo the cat, who collects anything round, trots off with it.',
  'Test two: a ramp that is almost flat. Too slow! The marble rolls, slows down… and stops in the middle of the hall. A slope needs enough tilt to keep it going.',
  'Test three: too bouncy! The marble hits a bump where two tubes meet, hops out, and smacks a glass on the shelf. Ting! Everyone freezes.',
  '“Oops,” says {name}. “But wow, what a sound!” Then {name} fixes the bump: each tube tucks inside the next one, high end into low end, like a slide.',
  'The run piles up: tubes, then books, then a ruler, then a cereal box, then a funnel from the kitchen drawer. It winds all the way along the hall.',
  'Down the stairs goes a long pool noodle, cut in half to make a groove. The marble zips down it, bump-free, a little faster on every step.',
  'Last problem: the kitchen door is shut. {name} props the cat flap open with a clothes peg. Now there’s a marble-sized way through.',
  'Final test. Uncle Teo is watching. Banjo is watching too, tail twitching. So {name} rolls Banjo a ping-pong ball of Banjo’s very own. Then {name} lets the marble go.',
  'Clack, clack, clack! Down the tubes, along the books, through the cereal box, down the stairs, through the cat flap…',
  '…along the ruler, around and around the funnel, and DING! It hits the old dinner bell! The “ting” from the oops was the best idea of all.',
  '“Dinner’s ready!” calls Uncle Teo, laughing. Now every night a marble rings the bell. And every Sunday, they find the week’s lost marbles in Banjo’s basket, with two grapes and a button.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a rainy Saturday. {name} and Lumi have one blue marble, a box of cardboard tubes, a roll of tape and a very big idea: a marble run from the attic all the way down to the kitchen!',
  'Engineers have a rule: build, test, fix, repeat. Test one: a tube straight down the attic ladder. Result: too steep! The marble shoots out, and Banjo the cat, who collects anything round, trots off with it.',
  'Test two: a ramp that is almost flat. Result: too slow! The marble rolls, slows down… and stops in the middle of the hall. Rubbing against the cardboard steals its speed. A slope needs enough tilt.',
  'Test three: too bouncy! The marble hits a bump where two tubes meet, hops right out, and smacks a glass on the shelf. Ting! Everyone freezes and listens.',
  '“Oops,” says {name}. “But wow, what a sound!” Then {name} fixes the bump: each tube tucks inside the next one, high end into low end, like the pieces of a playground slide.',
  'The run piles up: tubes, then books, then a ruler, then a cereal box, then a funnel from the kitchen drawer. It winds all the way along the hall, past the coats and the boots.',
  'Down the stairs goes a long pool noodle, cut in half to make a groove. The marble zips down it, smooth and bump-free, going a little faster on every single step.',
  'Last problem: the kitchen door is shut. Nobody can reach the handle from inside a tube. So {name} props the cat flap open with a clothes peg. Now there’s a marble-sized way through.',
  'Final test. Uncle Teo is watching. Banjo is watching from the stairs, tail twitching, eyes on the marble. So {name} rolls Banjo a ping-pong ball of Banjo’s very own. Then {name} lets the marble go.',
  'Clack, clack, clack! Down the tubes, along the books, rattling through the cereal box, swooping down the stairs, and straight through the cat flap…',
  '…along the ruler, around and around and around the funnel, and DING! It hits the old brass dinner bell! The “ting” from the oops was the best idea of the whole day.',
  '“Dinner’s ready!” calls Uncle Teo, laughing. Now every night a marble rings the bell for dinner. And every Sunday, they find the week’s lost marbles in Banjo’s basket, along with two grapes, a button and a pea.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s a rainy Saturday with nothing to do. {name} and Lumi have one blue swirly marble, a box of cardboard tubes, a roll of tape and a very big idea: a marble run from the attic all the way down to the kitchen!',
  'Engineers have a rule: build, test, fix, repeat. Test one: a tube straight down the attic ladder. Result: much too steep! The marble shoots out like a rocket, and Banjo the cat, who collects anything round, trots off with it, very pleased.',
  'Test two: a ramp that is almost flat. Result: too slow! The marble rolls, slows down… and stops in the middle of the hall. Rubbing against the cardboard, called friction, steals its speed. A slope needs enough tilt.',
  'Test three: too bouncy! The marble hits a bump where two tubes meet, hops right out, and smacks a glass on the bookshelf. Ting! The note rings out, clear and bright. Everyone freezes and listens.',
  '“Oops,” says {name}. “But wow, what a sound!” Then {name} fixes the bump: each tube tucks inside the next one, high end into low end, like the pieces of a playground slide. No more edges to hit.',
  'The run piles up: tubes, then books, then a ruler, then a cereal box, then a funnel borrowed from the kitchen drawer. It winds all the way along the hall, past the coats and the muddy boots.',
  'Down the stairs goes a long pool noodle, cut in half to make a groove. The marble zips down it, smooth and bump-free, going a little faster on every single step, because it keeps dropping lower.',
  'Last problem: the kitchen door is shut tight. Nobody can reach a handle from inside a tube. So {name} props the cat flap open with a clothes peg. Now there’s a perfect, marble-sized way through.',
  'Final test. Uncle Teo is watching from the kitchen. Banjo is watching from the stairs, tail twitching, eyes locked on the marble. So {name} rolls Banjo a ping-pong ball of Banjo’s very own. Then, with a breath, {name} lets the marble go.',
  'Clack, clack, clack! Down the tubes, along the books, rattling through the cereal box, swooping down the stairs, faster and faster, and straight through the open cat flap…',
  '…along the ruler, around and around and around the funnel, and DING! It drops onto the old brass dinner bell! The “ting” from the oops turned out to be the best idea of the whole day.',
  '“Dinner’s ready!” calls Uncle Teo, laughing so hard he has to sit down. Now every night a marble rings the bell for dinner. And every Sunday, they find the week’s lost marbles in Banjo’s basket, along with two grapes, a button and one very surprised pea.',
];

export default {
  id: 'marble-run-through-the-house',
  title: 'The Marble Run Through the Whole House',
  mood: 'daytime',
  genre: 'robots',
  voice: 'curious-why',
  touches: ['oops-to-wow', 'pile-up'],
  blurb:
    '{name} and Lumi build a marble run from the attic to the kitchen. It’s too steep, then too slow, then too bouncy, until one lucky oops gives them the best idea of all.',
  lesson: 'Build, test, fix, repeat: every fail teaches you something.',
  artStyle:
    'Lively ink-and-watercolor cutaway art, like a dollhouse sliced open so you can see every floor at once: a dusty attic with a round window, a long hallway with coats and muddy boots, a carpeted staircase, and a warm yellow kitchen with an old brass dinner bell on a hook. The marble run is drawn with scrappy charm: brown cardboard tubes with masking-tape joints, stacked books, a cereal box, a blue pool noodle cut in half, a red funnel. A dotted line traces the marble’s path, with little test labels in a notebook hand. Uncle Teo has a striped apron; Banjo is a plump gray tabby with a white bib and a basket of stolen round treasures (marbles, grapes, buttons). Lumi is a small orange fox with a white-tipped tail. Palette: cardboard brown, sky blue, tomato red, buttery yellow.',
  scenes: [
    '{name} and Lumi in the attic with a blue marble and a box of tubes.',
    'The marble shooting out of a steep tube; Banjo the cat trotting off with it.',
    'The marble stopped halfway along a flat ramp in the hall.',
    'The marble flying out at a bump and hitting a glass: ting!',
    '{name} taping tubes so each tucks into the next, like a slide.',
    'The run piling up along the hall: tubes, books, ruler, cereal box, funnel.',
    'A blue pool noodle groove running down the stairs.',
    '{name} propping the cat flap open with a clothes peg.',
    'Everyone watching as {name} lets go of the marble at the top.',
    'A cutaway of the whole house with the marble’s dotted path.',
    'The marble spinning in the funnel and dropping onto the brass bell.',
    'Everyone at dinner; Banjo the cat waiting by the flap.',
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
      ask: 'What should {name} try for test two: a ramp of books or a ramp of rulers?',
      options: [
        {
          icon: '📚',
          label: 'Books',
          line: '{name} lays a long, low ramp across a row of books.',
        },
        {
          icon: '📏',
          label: 'Rulers',
          line: '{name} lays a long, low ramp of rulers taped together.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should everyone wait for the final test, {name}: fingers crossed or holding breath?',
      options: [
        {
          icon: '🤞',
          label: 'Fingers crossed',
          line: 'Everyone crosses their fingers. Lumi crosses two paws.',
        },
        {
          icon: '😮',
          label: 'Hold your breath',
          line: 'Everyone holds their breath. Lumi’s cheeks puff right out.',
        },
      ],
    },
  ],
} satisfies StarterStory;
