import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Waffles love squares.',
  'Square pockets!',
  'Square windows!',
  'This is Wilbur.',
  'Never a round plate!',
  'Grandpa needs a plate.',
  'Round! Wobble… ROLL!',
  'Roll, roll, roll!',
  'The duck pond!',
  '{name} has a square!',
  'Flop. Phew.',
  'Square glasses!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Do you know about waffles? Here’s the first rule. Waffles LOVE squares!',
  'A waffle is full of little square pockets. It likes to keep square things in them, like a stamp or a button.',
  'Waffles love square windows. They love square tiles on the floor. They love anything that’s square!',
  'This is Wilbur. He’s a waffle, and he lives at {name}’s house. All his pockets are full but one. He wants one more square!',
  'Here’s the most important rule. NEVER put a waffle on a round plate! Round plates make waffles roll away!',
  'It’s time for breakfast. Grandpa can’t find his glasses, so he can’t see very well. “Please give me a plate,” he says.',
  'Grandpa puts Wilbur on the round plate. Uh-oh! Wilbur wobbles. Then he tips up like a wheel. And he ROLLS away!',
  'Wilbur rolls out of the kitchen. He rolls out of the dog’s little door. He rolls all the way down the street!',
  'He rolls through the park and past the swings. Oh no! He’s going to roll right into the duck pond!',
  'Then {name} remembers the first rule. Waffles love squares! {name} has a napkin from breakfast. And a napkin is a square!',
  '{name} puts the napkin down on the grass. Wilbur sees the square and stops rolling. Flop! He lies down on it. Phew! He’s safe.',
  'Then Grandpa finds his glasses. They were on his head! And look, the glasses are square. Wilbur can’t stop looking at them. Uh-oh!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about waffles. Rule number one: waffles LOVE squares. Love them. More than syrup.',
  'Every waffle has sixteen little square pockets. That’s where it keeps its square treasures: a stamp, a sugar cube, a button.',
  'Waffles love square windows, square floor tiles and checkerboards. (Some waffles are round. Do not bring this up.)',
  'This is Wilbur. Wilbur lives at {name}’s house. Fifteen of his pockets are full. One is empty, waiting for the perfect square.',
  'Now the most important rule. NEVER put a waffle on a round plate. Round plates make waffles roll. Nobody knows why.',
  'Saturday breakfast. The square plates are in the dishwasher, and Grandpa can’t find his glasses. “Pass me a plate,” he says, squinting.',
  'Grandpa pops Wilbur on it. Wilbur wobbles. Wilbur tips up onto his edge like a wheel. And Wilbur ROLLS! Off the table and across the kitchen!',
  'Down the hall. Out the dog flap. Down Crumpet Lane, with his treasures jingling in his pockets. Clink, clink, clink.',
  'Through the park, past the swings, past a very surprised man on a skateboard, straight toward the duck pond!',
  'Then {name} remembers rule number one. Squares! The napkin from breakfast is still tucked in {name}’s collar. And it’s checkered!',
  '{name} lays the napkin flat on the grass. Wilbur sees all those squares, swerves, and flops right down on it. Sigh. Phew!',
  'Grandpa finally finds his glasses. They were on his head the whole time. They are square. Wilbur has not stopped staring at them.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about waffles. Rule number one: waffles LOVE squares. They love squares more than syrup, more than butter, more than a lazy Saturday morning.',
  'Every waffle has sixteen little square pockets. That’s where it keeps its square treasures: a postage stamp, a sugar cube, a square button, a tiny square of sticky note.',
  'Waffles love square windows, square floor tiles and checkerboards. Show a waffle a checkerboard and it will stare at it all day. (Some waffles are round. Do not bring this up.)',
  'This is Wilbur. Wilbur lives at {name}’s house, on the top shelf, next to the toaster. Fifteen of his pockets are full. One is empty, waiting for the perfect square.',
  'Now, the most important rule of all. NEVER put a waffle on a round plate. Round plates make waffles roll. Nobody knows why. They just do. Never, ever, ever.',
  'So, of course. Saturday breakfast. The square plates are all in the dishwasher, and Grandpa can’t find his glasses again. “Pass me a plate, would you?” he says, squinting at the cupboard.',
  'Without looking, Grandpa pops Wilbur on it. Wilbur wobbles. Wilbur tips up onto his edge like a wheel. And Wilbur ROLLS! Off the plate, off the table, across the kitchen floor!',
  'Down the hall, past the cat. Out the dog flap. Down Crumpet Lane, faster and faster, with his treasures jingling in his pockets. Clink, clink, clink.',
  'Through the park, past the swings, past a very surprised man on a skateboard, and straight toward the duck pond! The ducks look worried. Waffles do not float well.',
  'Then {name} remembers rule number one. Squares! The napkin from breakfast is still tucked into {name}’s collar. It’s a red and white checkered one. Full of squares!',
  '{name} lays the napkin flat on the grass, right in front of the pond. Wilbur sees all those lovely squares, swerves, and flops right down on it with a happy sigh. Phew!',
  'Grandpa finally finds his glasses. They were on his head the whole time. They are square. Wilbur has not stopped staring at them since. New rule: hide Grandpa’s glasses.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about waffles. Rule number one: waffles LOVE squares. They love squares more than syrup, more than butter, more than a long and lazy Saturday morning.',
  'Every waffle has sixteen little square pockets. That’s where it keeps its square treasures: a postage stamp, a sugar cube, a square button, a tiny square of sticky note with nothing on it.',
  'Waffles love square windows, square floor tiles and checkerboards. Show a waffle a checkerboard and it will stare at it happily all day long. (Some waffles are round. Do not bring this up. Ever.)',
  'This is Wilbur. Wilbur lives at {name}’s house, on the top shelf, next to the toaster. Fifteen of his pockets are full. One is still empty, waiting for the perfect square.',
  'Now, the most important rule of all. NEVER put a waffle on a round plate. Round plates make waffles roll. Nobody knows why. Scientists have tried to find out. They just do. Never, ever, ever.',
  'So, of course. Saturday breakfast. The square plates are all in the dishwasher, and Grandpa can’t find his glasses again. “Pass me a plate, would you?” he says, squinting at the blurry cupboard.',
  'Without looking, Grandpa pops Wilbur on it. Wilbur wobbles. Wilbur tips up onto his edge like a wheel. And Wilbur ROLLS! Off the plate, off the table and across the kitchen floor, leaving a trail of syrup!',
  'Down the hall, past the sleeping cat. Out the dog flap. Down Crumpet Lane, faster and faster, with his square treasures jingling in his pockets. Clink, clink, clink, clink.',
  'Through the park, past the swings, past a very surprised man on a skateboard, and straight toward the duck pond! The ducks look worried. Waffles do not float well, and everyone knows it.',
  'Then {name} remembers rule number one. Squares! The napkin from breakfast is still tucked into {name}’s collar, flapping like a cape. It’s a red and white checkered one. Full of squares!',
  '{name} lays the napkin flat on the grass, right at the edge of the pond. Wilbur sees all those lovely squares, swerves, and flops right down on it with a long, happy sigh. Phew!',
  'Grandpa finally finds his glasses. They were on his head the whole time. They are square. Wilbur has not stopped staring at them since. New rule: always hide Grandpa’s glasses.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Here is everything you need to know about waffles. Rule number one: waffles LOVE squares. They love squares more than syrup, more than butter, more than a long and lazy Saturday morning with cartoons and nowhere to be.',
  'Every waffle has sixteen little square pockets. That’s where it keeps its square treasures: a postage stamp, a sugar cube, a square button, a tiny square of sticky note with absolutely nothing written on it.',
  'Waffles love square windows, square floor tiles, square crackers and checkerboards. Show a waffle a checkerboard and it will stare at it happily all day long. (Some waffles are round. Do not bring this up. Ever.)',
  'This is Wilbur. Wilbur lives at {name}’s house, on the top shelf, next to the toaster, who he does not trust. Fifteen of his pockets are full. One is still empty, waiting for the perfect square.',
  'Now, the most important rule of all. NEVER put a waffle on a round plate. Round plates make waffles roll. Nobody knows why. Scientists have tried very hard to find out. They just do. Never, ever, ever.',
  'So, of course. Saturday breakfast. The square plates are all in the dishwasher, and Grandpa can’t find his glasses again. He pats every pocket. “Pass me a plate, would you?” he says, squinting at the blurry cupboard.',
  'Without looking, Grandpa pops Wilbur on it. Wilbur wobbles. Wilbur tips up onto his edge like a wheel. And Wilbur ROLLS! Off the plate, off the table and right across the kitchen floor, leaving a long, sticky trail of syrup!',
  'Down the hall, past the sleeping cat, who opens one eye. Out the dog flap. Down Crumpet Lane, faster and faster, with his square treasures jingling in his pockets. Clink, clink, clink, clink.',
  'Through the park, past the swings, past a very surprised man on a skateboard, and straight toward the duck pond! The ducks look worried. Waffles do not float well, and every duck in the world knows it.',
  'Then {name} remembers rule number one. Squares! The napkin from breakfast is still tucked into {name}’s collar, flapping behind like a superhero’s cape. It’s a red and white checkered one. Absolutely full of squares!',
  '{name} lays the napkin flat on the grass, right at the edge of the pond. Wilbur sees all those lovely squares, swerves, wobbles, and flops right down on it with a long, happy, syrupy sigh. Phew!',
  'Grandpa finally finds his glasses. They were on his head the whole time. They are square. Wilbur has not stopped staring at them since, and his empty pocket looks very hopeful. New rule: always hide Grandpa’s glasses.',
];

export default {
  id: 'waffle-who-wanted-squares',
  title: 'The Waffle Who Collected Squares',
  mood: 'daytime',
  genre: 'funny',
  voice: 'silly-rules',
  touches: ['silly-food', 'collect-them'],
  blurb:
    'Everything you need to know about waffles: they collect squares, and they must NEVER go on a round plate. So of course Grandpa grabs a round one, and {name} has to catch a rolling waffle before it reaches the duck pond.',
  lesson: 'When you know what someone loves, you can help them in just the right way.',
  artStyle:
    'Crisp, playful mid-century picture-book art in flat shapes and screen-print textures, with lots of grids, checks and tiles everywhere for the waffle to love, and diagram-style labels on the rule pages. Wilbur is a golden square waffle with sixteen deep pockets, each holding a tiny treasure (a stamp, a sugar cube, a button, a sticky note), with big round eyes and a small proud smile; when he rolls he becomes a blur of gold. Grandpa is tall and lanky in a cardigan, with square glasses always pushed up on his head. A yellow kitchen with checkered floor tiles, a suspicious-looking toaster, a dog flap, a curvy street of row houses called Crumpet Lane, a green park and a duck pond with worried ducks. The child wears a red and white checkered napkin tucked in like a bib. Palette: waffle gold, tomato red, mint and cream. Funny and bright.',
  scenes: [
    'Wilbur gazing lovingly at a square, with a little chart labeled “Rule 1.”',
    'Close-up of Wilbur’s sixteen pockets, each with a tiny square treasure.',
    'Wilbur staring dreamily at a checkerboard; a round waffle hiding in the corner.',
    'Wilbur on the shelf by a suspicious toaster; one empty pocket glowing.',
    'A big red “NEVER” sign over a round plate.',
    'Grandpa squinting, glasses on his head, asking for a plate.',
    'Wilbur on a round plate, up on his edge, rolling off the table like a wheel.',
    'Wilbur zooming through the dog flap and down Crumpet Lane, treasures jingling.',
    'Wilbur racing past swings and a startled skateboarder toward worried ducks.',
    'The child pulling the checkered napkin from the collar like a cape.',
    'Wilbur flopped happily on the checkered napkin at the pond’s edge.',
    'Grandpa discovering his square glasses on his head; Wilbur staring at them.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Grandpa needs a plate. Which one should {name} hand him?',
      options: [
        {
          icon: '🔵',
          label: 'The blue plate',
          line: '{name} hands over the blue plate. Oh no. It’s round.',
        },
        {
          icon: '🟡',
          label: 'The yellow plate',
          line: '{name} hands over the yellow plate. Oh no. It’s round.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Wilbur is rolling to the pond! How should {name} try to stop him?',
      options: [
        {
          icon: '📣',
          label: 'Shout “Stop!”',
          line: '“STOP, WILBUR!” shouts {name}. Rolling waffles never listen.',
        },
        {
          icon: '🏃',
          label: 'Run faster',
          line: '{name} runs faster. Rolling waffles are faster still.',
        },
      ],
    },
  ],
} satisfies StarterStory;
