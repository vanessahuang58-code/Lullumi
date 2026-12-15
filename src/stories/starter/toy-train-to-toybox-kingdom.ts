import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Toot! A big train!',
  'All aboard!',
  'Crayon Station.',
  'Squeak! Duck Lake.',
  'Puzzle Mountain.',
  'Clack! Marbles.',
  'Stop! A gap!',
  'Too big. Too small.',
  '{name}’s puzzle piece!',
  'A party!',
  'A tiny crown.',
  'Home. Toot toot!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name}’s toy train toots and grows big!',
  'All aboard for the Toybox Kingdom!',
  'Crayon people color the sky at Crayon Station.',
  'They cross a bridge of squeaky ducks.',
  '{name} picks up a loose puzzle piece.',
  'Marbles clack in the Marble Tunnel.',
  'Stop! The block bridge has a gap!',
  'One block is too big. One is too small.',
  'The puzzle piece fits! Click!',
  'The Toybox Queen throws a party!',
  'She gives {name} a tiny crown.',
  'The train toots home. Now it’s small again.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} is playing with the toy train. Toot toot! It grows bigger and bigger, until it’s big enough to ride!',
  '“All aboard for the Toybox Kingdom!” calls Lumi in a driver’s hat. Dream punches the tickets.',
  'First stop: Crayon Station. The crayon people are coloring the sky in stripes.',
  'Next they cross Rubber Duck Lake on a bridge of ducks. Squeak, squeak, squeak!',
  'Then they chug up Puzzle Mountain. {name} picks up a loose puzzle piece and keeps it.',
  'They whoosh through the Marble Tunnel. Marbles roll and clack all around them.',
  'Screech! The train stops. The block bridge to the Toybox Kingdom has a gap in it!',
  'They try a block. Too big. They try another. Too small. The toys wait on the other side.',
  '{name} remembers the puzzle piece. It fits the gap perfectly. Click!',
  'The train chugs across. The Toybox Queen, a rag doll, throws a tea party for everyone!',
  'The Queen gives {name} a tiny golden crown. Then the train toots all the way home.',
  'Back in the bedroom, the train is small again. But {name}’s teddy is wearing the tiny crown!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '{name} is playing with the little wooden toy train on the bedroom floor. Toot toot! Suddenly, it grows bigger and bigger, until it’s big enough to ride!',
  '“All aboard for the Toybox Kingdom!” calls Lumi the fox, wearing a driver’s hat. Dream the bunny punches the tickets, click, click, and off they chug.',
  'The first stop is Crayon Station. The crayon people are busy coloring the sky in bright stripes: red, then yellow, then a lovely swirly blue.',
  'Next they cross Rubber Duck Lake on a bridge made of yellow rubber ducks. Every time the wheels roll over one, it goes squeak! Squeak, squeak, squeak!',
  'Then they chug slowly up Puzzle Mountain, which is made of giant jigsaw pieces. {name} spots a loose puzzle piece by the track and tucks it into a pocket.',
  'They whoosh down through the Marble Tunnel. All around them, shiny glass marbles roll along the walls, clicking and clacking like tiny drums.',
  'SCREECH! The train stops. Just ahead, the bridge of building blocks that leads to the Toybox Kingdom has a big gap in the middle!',
  'On the other side, the toys are waiting and waving. They try one block. Too big. They try another. Too small. Nothing fits the gap.',
  'Then {name} remembers the puzzle piece from Puzzle Mountain. {name} holds it up to the gap. It fits perfectly! Click!',
  'The train chugs safely across. The Toybox Queen, a rag doll with button eyes, is so happy that she throws a tea party for everyone, with tiny cakes.',
  'Before they leave, the Queen gives {name} a tiny golden crown. Then the train toots goodbye and chugs all the way home again.',
  'Back in the bedroom, the train is small again, sitting on the floor as if nothing happened. But {name}’s teddy bear is wearing a tiny golden crown!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '{name} is playing with the little wooden toy train on the bedroom floor. Toot toot! All of a sudden, it starts to grow bigger and bigger and bigger, until it’s big enough to ride!',
  '“All aboard for the Toybox Kingdom!” calls Lumi the fox, wearing a smart blue driver’s hat. Dream the bunny punches the tickets, click, click, and off they chug through the bedroom door.',
  'The first stop is Crayon Station. The crayon people are busy coloring in the sky in big, bright stripes: red, then yellow, then a lovely swirly blue, right to the edges.',
  'Next they cross Rubber Duck Lake on a bridge made of yellow rubber ducks, floating side by side. Every time the wheels roll over one, it goes squeak! Squeak, squeak, squeak!',
  'Then they chug slowly up Puzzle Mountain, which is made entirely of giant jigsaw pieces. {name} spots a loose puzzle piece lying by the track and tucks it safely into a pocket.',
  'They whoosh down through the Marble Tunnel. All around them, shiny glass marbles roll along the curving walls, clicking and clacking and sparkling like tiny drums.',
  'SCREECH! The train stops with a jolt. Just ahead, the bridge of building blocks that leads to the Toybox Kingdom has a big gap right in the middle of it!',
  'On the other side, the toys are waiting and waving. They try one block. Too big. They try another. Too small. They try a whole pile. Nothing fits the gap.',
  'Then {name} remembers the loose puzzle piece from Puzzle Mountain. {name} takes it out and holds it up to the gap. It fits absolutely perfectly! Click!',
  'The train chugs safely across. The Toybox Queen, a rag doll with button eyes and a patchwork dress, is so happy that she throws a tea party for everyone, with tiny cakes.',
  'Before they leave, the Queen gives {name} a tiny golden crown, to say thank you. Then the train toots goodbye and chugs all the way home again, past the ducks and the crayons.',
  'Back in the bedroom, the train is small again, sitting on the floor as if nothing has happened at all. But {name}’s teddy bear is wearing a tiny golden crown!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '{name} is playing with the little wooden toy train on the bedroom floor, pushing it round and round its track. Toot toot! All of a sudden, it starts to grow bigger and bigger and bigger, until it’s big enough to ride!',
  '“All aboard for the Toybox Kingdom!” calls Lumi the fox, wearing a smart blue driver’s hat and pulling the whistle cord. Dream the bunny punches the tickets, click, click, and off they chug, right through the bedroom door into a land of toys.',
  'The first stop is Crayon Station. The crayon people are busy coloring in the sky in big, bright, scribbly stripes: red, then yellow, then a lovely swirly blue, carefully staying inside the lines all the way to the edges.',
  'Next they cross Rubber Duck Lake on a bridge made of yellow rubber ducks, floating side by side. Every time the wheels roll over one, it goes squeak! Squeak, squeak, squeak, all the way across, like a very silly song.',
  'Then they chug slowly, puffing, up Puzzle Mountain, which is made entirely of giant jigsaw pieces fitted together. Near the top, {name} spots a loose puzzle piece lying by the track and tucks it safely into a pocket, just in case.',
  'They whoosh down the other side through the Marble Tunnel. All around them, shiny glass marbles roll along the curving walls, clicking and clacking and sparkling in every color, like tiny drums playing a tune.',
  'SCREECH! The train stops with a jolt that sends Dream’s ticket punch flying. Just ahead, the bridge of building blocks that leads to the Toybox Kingdom has a big gap right in the middle of it!',
  'On the far side, the toys are waiting and waving anxiously. They try one block. Too big. They try another. Too small. They try a whole pile of blocks, every shape and color. But nothing fits that gap.',
  'Then {name} remembers the loose puzzle piece from Puzzle Mountain. {name} takes it out of a pocket and holds it up to the gap, turning it this way and that. It fits absolutely perfectly! Click!',
  'The train chugs safely across. The Toybox Queen, a rag doll with button eyes and a patchwork dress, is so delighted that she throws a tea party for everyone, with tiny cakes, tiny cups and a wind-up band playing music.',
  'Before they leave, the Queen gives {name} a tiny golden crown, to say thank you for saving the bridge. Then the train toots goodbye and chugs all the way home again, past the marbles, the ducks and the crayons.',
  'Back in the bedroom, the train is small again, sitting on its track on the floor as if nothing has happened at all. But if you look closely, {name}’s teddy bear is wearing a tiny golden crown!',
];

export default {
  id: 'toy-train-to-toybox-kingdom',
  title: 'The Toy Train to Toybox Kingdom',
  mood: 'daytime',
  genre: 'adventure',
  blurb:
    'Toot toot! Your little wooden train grows big enough to ride, and Lumi in a driver’s hat calls, “All aboard!” Next stops: Crayon Station, Rubber Duck Lake, Puzzle Mountain and the Toybox Kingdom.',
  lesson: 'Small things we pick up along the way can turn out to be exactly what we need.',
  artStyle:
    'Bright, playful adventure picture-book art in toy-like watercolor and gouache with chunky shapes: a wooden toy train grown big enough to ride, a land made of toys, crayon people coloring the sky in stripes, a bridge of floating yellow rubber ducks, a mountain of giant jigsaw pieces, a tunnel of rolling glass marbles, a bridge of building blocks with a gap, a rag doll queen with button eyes and a patchwork dress, a tiny tea party, a teddy bear wearing a tiny golden crown. Primary red, sunny yellow, toy blue and wooden browns. Lumi is a small orange fox with a glowing tail in a driver’s hat, Dream a white bunny conductor. Cheerful, bouncy and clear.',
  scenes: [
    'The child on a bedroom floor as a wooden toy train grows big enough to ride.',
    'Lumi the orange fox in a driver’s hat and Dream the white bunny punching tickets; the train chugging off.',
    'Crayon Station: crayon people coloring the sky in bright stripes.',
    'The train crossing Rubber Duck Lake on a bridge of squeaky yellow ducks.',
    'Puzzle Mountain made of giant jigsaw pieces; the child pocketing a loose piece.',
    'The Marble Tunnel with shiny marbles rolling along the walls.',
    'The train screeching to a stop before a block bridge with a gap; toys waving on the far side.',
    'The friends trying blocks that are too big and too small.',
    'The child fitting the puzzle piece perfectly into the gap. Click!',
    'The Toybox Queen, a rag doll, hosting a tiny tea party in a castle of boxes.',
    'The Queen giving the child a tiny golden crown; the train tooting goodbye.',
    'Back in the bedroom: the small train on its track and a teddy wearing a tiny crown.',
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
      ask: 'Where should {name} sit on the train: up front by the whistle, or in the very last car?',
      options: [
        {
          icon: '🚂',
          label: 'Up front',
          line: '{name} sits up front and gets to pull the whistle. TOOT TOOT!',
        },
        {
          icon: '🚃',
          label: 'The last car',
          line: '{name} sits in the very last car and waves at everything they pass.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} have at the tea party: a tiny pink cake, or a tiny cup of cocoa?',
      options: [
        {
          icon: '🧁',
          label: 'A tiny pink cake',
          line: '{name} nibbles a tiny pink cake. It’s gone in one bite, but it’s delicious!',
        },
        {
          icon: '☕',
          label: 'Tiny cocoa',
          line: '{name} sips a tiny cup of cocoa, with a pinky finger up, like a royal.',
        },
      ],
    },
  ],
} satisfies StarterStory;
