import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A big box! A clubhouse!',
  'Ready, Dad? Lift off!',
  'Boing! Bouncy cloud!',
  'Pitter-pat. Umbrella up!',
  'Wheee! Rainbow slide!',
  'Balloons! Hi, Nova!',
  'Uh-oh. Too far!',
  '{name} sees the umbrella.',
  'A sail! Steer home!',
  'Bump. Home!',
  'Why is the rug wet?',
  'You never know!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} has a big box. “Dad, this is our clubhouse!” Dad gets in with his umbrella. “We’re inside,” says {name}. “You never know,” says Dad.',
  '“Let’s pretend it can fly!” says {name}. “Are you ready, Captain Dad?” “Ready!” And the clubhouse floats up, up, out the window!',
  'In the sky, the clubhouse has lots of rooms. Each room is a cloud! One cloud is very bouncy. Boing, boing!',
  'It rains in the next room. The rain is nice and warm. Dad opens his umbrella. “See?” he says. “You never know!”',
  'Then they go down a rainbow slide! Wheee! They land on a cloud that’s full of snacks.',
  'Here comes a balloon! Nova the cat and Dream the bunny are in it. They came to visit!',
  'Then the wind blows hard. It pushes the clubhouse far, far away. Now their street looks tiny! “Dad, we’ve gone too far!”',
  '{name} looks at Dad’s umbrella. The wind pulls on it, like it pulls on a kite! That gives {name} an idea.',
  'They hold the umbrella out the window. The wind pushes it, and the clubhouse turns around! Now it’s going home!',
  'Down, down, down they go. They go in the window and land on the rug. Bump!',
  'Mum walks in. “Why is the rug wet?” she asks. {name} and Dad just smile.',
  '“Next time, I’ll bring TWO umbrellas,” says Dad. “Inside?” asks {name}. “You never know!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Dad, this box is a clubhouse,” says {name}. “Obviously,” says Dad. He brings his umbrella, like always. “Indoors?” “You never know.”',
  '“Clubhouse to Captain Dad. Ready for take-off?” “Seatbelts on. Snacks on board. Ready!” And the clubhouse floats out the window. Up!',
  'Up in the sky, every room is a cloud. The first room is the bouncy room. Boing! Boing! Dad bounces and loses a slipper.',
  'The next room is the rain room, with soft, warm rain. Pitter-pat. Dad opens his umbrella. “See?” he says. “You never know.”',
  'Then down the rainbow slide, red, orange, yellow, all the way to the snack cloud. Wheee! “Again!” says Dad.',
  'Then visitors, by balloon! Nova the cat and Dream the bunny float over. Nova brings fish sandwiches. She does not share them.',
  'Then the wind blows harder, and the clubhouse drifts. Our street looks as tiny as a stamp. “Dad, we’re going too far!” “Er,” says Dad.',
  'Then {name} notices something small. Dad’s umbrella is tugging in the wind, pulling like a kite. “Dad! It’s a sail!”',
  'They hold the umbrella out the window, and the wind fills it. “Lean left!” “Lean right!” The clubhouse turns for home.',
  'Down, down, past the birds, through the open window, and onto the living room rug. Bump!',
  'Mum walks in. “Why is the rug wet? And why is there a slipper on the roof?” Dad and {name} just smile.',
  '“Next time,” says Dad, “I’m bringing two umbrellas.” “Indoors?” asks {name}. Dad winks. “You never know.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'The new fridge came in a box as big as a cupboard. “Dad, this box is a clubhouse,” says {name}. “Obviously,” says Dad. He brings his lemon umbrella, like always. “Indoors?” “You never know.”',
  '{name} finishes the drawing. Dad cuts the door. “Clubhouse to Captain Dad. Ready for take-off?” “Seatbelts on. Snacks on board. Ready!” And the clubhouse floats right out the window. Up!',
  'Up in the sky, every room is a cloud. The first room is the bouncy room. Boing! Boing! BOING! Dad bounces so high he loses a slipper, and nobody sees where it goes.',
  'The next room is the rain room, full of soft, warm rain, perfect for splashing. Pitter-pat, pitter-pat. Dad opens his umbrella. “See?” he says, very pleased. “You never know.”',
  'Then down the rainbow slide, red, orange, yellow, green, blue, all the way to the snack cloud. Wheee! “Again!” says Dad, already climbing back up. “Dad, it’s my turn.”',
  'Then visitors, by balloon! Nova the cat and Dream the bunny float over, holding bunches of balloons. Dream brings a cake. Nova brings fish sandwiches. She does not share them.',
  'Then the wind blows harder, and the clubhouse starts to drift. Far below, our street looks as tiny as a stamp. “Dad, we’re going too far!” “Er,” says Dad. “What do you think we should do?”',
  'Then {name} notices something small. Dad’s lemon umbrella, sticking out the window, is tugging in the wind, pulling hard, just like a kite. “Dad! It’s not an umbrella. It’s a sail!”',
  'They hold the umbrella out the window together, and the wind fills it up. “Lean left!” “Lean right!” Slowly, slowly, the clubhouse turns around and heads for home.',
  'Down, down, past the birds, past the chimneys, through the open window, and onto the living room rug. Bump! A little puff of cloud floats up and disappears.',
  'Mum walks in. “Why is the rug wet? And why is your slipper on the roof?” Dad and {name} look at each other and just smile. Some things are hard to explain.',
  '“Next time,” says Dad, shaking out his lemon umbrella, “I’m bringing two umbrellas.” “Indoors?” asks {name}. Dad winks. “You never know.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'The new fridge came in a box as big as a cupboard. “Dad, this box is a clubhouse,” says {name}. “Obviously,” says Dad, and fetches his lemon-print umbrella, like he always does. “Indoors?” “You never know.”',
  '{name} finishes the drawing with a fat marker. Dad cuts the door. “Clubhouse to Captain Dad. Ready for take-off?” “Seatbelts on. Snacks on board. Ready!” And the clubhouse floats right out the window. Up!',
  'Up in the sky, every room is a cloud, soft and white. The first room is the bouncy room. Boing! Boing! BOING! Dad bounces so high he loses a slipper, and nobody sees where it lands.',
  'The next room is the rain room, full of soft, warm rain, perfect for splashing in bare feet. Pitter-pat, pitter-pat. Dad opens his umbrella. “See?” he says, very pleased with himself. “You never know.”',
  'Then down the rainbow slide, red, orange, yellow, green, blue, purple, all the way to the snack cloud. Wheee! “Again!” says Dad, already climbing back up the ladder. “Dad, it’s my turn.”',
  'Then visitors, by balloon! Nova the cat and Dream the bunny float over, each holding a bunch of balloons. Dream brings a carrot cake to share. Nova brings fish sandwiches. She does not share them.',
  'Then the wind blows harder, and the clubhouse starts to drift. Far below, our street looks as tiny as a stamp. “Dad, we’re going too far!” “Er,” says Dad. “Good point. What do you think we should do, Captain?”',
  'Then {name} notices something small. Dad’s lemon umbrella, still sticking out the window, is tugging in the wind, pulling hard, just like a kite on a string. “Dad! It’s not an umbrella anymore. It’s a sail!”',
  'They hold the umbrella out the window together, and the wind fills it up with a pop. “Lean left!” “Lean right!” Slowly, slowly, the clubhouse swings around and sails back toward home.',
  'Down, down, past the birds, past the chimneys, past Mrs. Ottley’s washing line, through the open window, and onto the living room rug. Bump! A little puff of cloud floats up and disappears.',
  'Mum walks in. “Why is the rug wet? And why, exactly, is your slipper on the roof?” Dad and {name} look at each other and just smile. Some things are very hard to explain.',
  '“Next time,” says Dad, shaking out his lemon umbrella, “I’m bringing two umbrellas.” “Indoors?” asks {name}. Dad winks. “You never know.” And Mum, very quietly, goes to find hers.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'The new fridge came in a box as big as a cupboard. “Dad, this box is a clubhouse,” says {name}. “Obviously,” says Dad, and fetches his lemon-print umbrella, like he always does, rain or shine. “Indoors?” asks {name}. “You never know.”',
  '{name} finishes the drawing with a fat green marker. Dad cuts the door and adds a cardboard steering wheel. “Clubhouse to Captain Dad. Ready for take-off?” “Seatbelts on. Snacks on board. Ready!” And the clubhouse floats right out the window. Up!',
  'Up in the sky, every room is a cloud, soft and white and squishy. The first room is the bouncy room. Boing! Boing! BOING! Dad bounces so high that he loses a slipper, and nobody sees where it lands.',
  'The next room is the rain room, full of soft, warm rain, perfect for splashing in bare feet and catching drops on your tongue. Pitter-pat, pitter-pat. Dad opens his umbrella. “See?” he says, very pleased with himself. “You never know.”',
  'Then down the rainbow slide, red, orange, yellow, green, blue, purple, all the way to the snack cloud, which tastes a bit like marshmallow. Wheee! “Again!” says Dad, already climbing back up the ladder. “Dad, it’s my turn.”',
  'Then visitors, by balloon! Nova the cat and Dream the bunny float over the clouds, each holding a bunch of balloons. Dream brings a carrot cake to share with everyone. Nova brings fish sandwiches. She does not share them, not even one.',
  'Then the wind blows harder, and the clubhouse starts to drift, faster and farther. Far below, our street looks as tiny as a stamp on a letter. “Dad, we’re going too far!” “Er,” says Dad. “Good point. What do you think we should do, Captain?”',
  'Then {name} notices something small. Dad’s lemon umbrella, still sticking out the window from the rain room, is tugging in the wind, pulling hard, just like a kite on a string. “Dad! It’s not an umbrella anymore. It’s a sail!”',
  'They hold the umbrella out the window together, and the wind fills it up with a pop. “Lean left!” “Lean right!” “Bit more left!” Slowly, slowly, the clubhouse swings around and sails back toward home, with the balloons bobbing behind.',
  'Down, down, past the birds, past the chimneys, past Mrs. Ottley’s washing line full of socks, through the open window, and onto the living room rug. Bump! A little puff of cloud floats up to the ceiling and disappears.',
  'Mum walks in with a cup of tea. “Why is the rug wet? And why, exactly, is your slipper on the roof?” Dad and {name} look at each other and just smile. Some things are very, very hard to explain.',
  '“Next time,” says Dad, shaking out his lemon umbrella, “I’m bringing two umbrellas.” “Indoors?” asks {name}. Dad winks. “You never know.” And Mum, very quietly, goes to the hall cupboard to find hers.',
];

export default {
  id: 'clubhouse-in-the-clouds',
  title: 'The Clubhouse in the Clouds',
  mood: 'daytime',
  genre: 'magic',
  voice: 'family-talk',
  touches: ['tiny-world', 'pretend-turns-real'],
  blurb:
    '{name} and Dad turn a big cardboard box into a clubhouse, and it floats up into the clouds. When it drifts too far, Dad’s silly habit of carrying an umbrella everywhere saves the day.',
  lesson: 'A grown-up’s funny little habit can turn out to be just what you need.',
  artStyle:
    'Soft, cozy colored-pencil and watercolor art with visible pencil strokes and lots of white cloud space: a big brown cardboard box clubhouse with marker-drawn windows, a cut-out door and a cardboard steering wheel, floating among puffy white cloud rooms (a bouncy room, a rain room with warm sprinkles, a rainbow slide down to a marshmallowy snack cloud), and a tiny town far below with chimneys and a washing line. Dad is tall and lanky with a cardigan, one slipper and a yellow umbrella printed with lemons; {name} wears a paper captain’s hat. Nova is a sleek grey cat with a smug look and a lunchbox of fish sandwiches; Dream is a soft white bunny with a carrot cake. Bunches of bright balloons. Palette of sky blue, cloud white, lemon yellow and cardboard brown; warm and funny.',
  scenes: [
    'A huge fridge box in the living room; Dad holding his lemon umbrella indoors.',
    'The cardboard clubhouse floating out the window into the sky.',
    'Dad bouncing high in the bouncy cloud room, losing a slipper.',
    'Warm rain in the rain room; Dad smugly under his umbrella.',
    '{name} and Dad zooming down a rainbow slide.',
    'Nova and Dream floating over on balloons; Nova guarding her sandwiches.',
    'The clubhouse drifting high above a tiny town; Dad saying “Er.”',
    'The lemon umbrella tugging out the window like a kite.',
    '{name} and Dad steering the clubhouse home with the umbrella sail.',
    'The clubhouse landing on the living room rug with a puff of cloud.',
    'Mum with a cup of tea, staring at the wet rug.',
    'Dad shaking out the umbrella; Mum quietly fetching her own.',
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
      ask: 'What should {name} draw on the clubhouse: a big round window, or a flag?',
      options: [
        {
          icon: '🪟',
          label: 'A round window',
          line: '{name} draws a big round window, just right for waving.',
        },
        {
          icon: '🚩',
          label: 'A flag',
          line: '{name} draws a flag on top. It flaps, just a little.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} offer the visitors: a ride on the slide, or cloud lemonade?',
      options: [
        {
          icon: '🌈',
          label: 'A slide ride',
          line: 'Everyone takes a turn on the rainbow slide. Even Nova.',
        },
        {
          icon: '🍋',
          label: 'Cloud lemonade',
          line: '{name} pours cloud lemonade for everyone. Even Nova.',
        },
      ],
    },
  ],
} satisfies StarterStory;
