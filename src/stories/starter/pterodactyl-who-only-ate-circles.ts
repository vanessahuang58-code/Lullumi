import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Pepper eats circles.',
  'One, two, three, four!',
  'Squares? No, thank you.',
  'Hide the round things!',
  'Dong! Rumble!',
  'Swoop! Snap! Clock!',
  'Late, late, late!',
  'Up the hill, {name}!',
  'Triangle? Crunch! Yum!',
  'Squares! Stars! Yum!',
  'Clock back! Dong!',
  'On time! Rumble.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Pepper. She is a flying dinosaur. And she only eats things that are round, like a circle.',
  'She eats pizza. She eats pancakes. She eats oranges and doughnuts. They’re all round!',
  'Does she eat squares? No, thank you! And every day at noon, she gets hungry. Rumble!',
  'She will eat ANYTHING round! So everyone in town hides their round things. They hide balls and plates and even watches!',
  'But they can’t hide the big round clock on the tower. Dong! It’s noon! Rumble!',
  'Swoop! Snap! Pepper grabs the clock and flies away with it!',
  'Now there’s no clock in town. Nobody knows what time it is. Everyone is late!',
  '{name} has to get the clock back. So {name} climbs up the hill to see Pepper. {name} has a lunchbox with a sandwich in it. The sandwich is cut into triangles.',
  'Pepper sniffs one of the triangles. It isn’t round. But she’s so hungry! Crunch! “It’s pointy! Yum!”',
  'Then she tries squares. Then she tries stars. Now Pepper eats every shape!',
  'She is full now, so she doesn’t need the clock. She flies it back to the tower. Dong!',
  'Now everyone is on time. And so is Pepper’s tummy. It’s noon! Rumble!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Pepper. Pepper is a pterodactyl, with big wings and a long beak. Here’s the thing about Pepper: she only eats circles.',
  'Round things only. One pizza. Two pancakes. Three oranges. Four doughnuts. She eats the holes too. Holes are round.',
  'Squares? No, thank you. Triangles? Beak up. And every day at noon, exactly, Pepper’s tummy goes RUMBLE.',
  'So the town of Pebbleton has one rule: hide everything round. Balls, plates, buttons. Even the watches, because watches are round!',
  'That leaves one round thing in town: the big clock on the tower. At noon it goes DONG. And Pepper’s tummy goes RUMBLE.',
  'Swoop! Snap! Pepper flies off with the clock to her nest on Gull Hill. She tries a nibble. Too tick-y. She keeps it for later.',
  'No clock. No watches. Everybody is late! One late baker. Two late buses. Three late goats. Pepper’s tummy rumbles at all the wrong times.',
  '{name} climbs up Gull Hill with a lunchbox. Pepper is sitting on the clock like an egg, hungry and grumpy.',
  'Inside the lunchbox: a sandwich cut in triangles. Pepper sniffs one. Crunch. Her eyes go wide. “Pointy,” she says. “Delicious!”',
  'Then {name} offers squares. One, two, three square crackers. Then stars. Four, five, six star cookies. Pepper eats every shape!',
  'Full and happy, Pepper flies the clock back to the tower and hooks it on. DONG! Everybody in Pebbleton is on time.',
  'Now Pepper eats all the shapes, but on Sundays she has one round pancake. And at noon, her tummy still rumbles. Right on time.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Pepper. Pepper is a pterodactyl, with big leathery wings, a long beak and a crest like a party hat. Here’s the thing you need to know about Pepper: she only eats circles.',
  'Round things only. One pizza. Two pancakes. Three oranges. Four doughnuts. She eats the holes too, because holes are round. Count them with me: one, two, three, four!',
  'Squares? No, thank you. Triangles? Pepper turns her beak up. She says circles taste like a hug. And every day at noon, exactly, Pepper’s tummy goes RUMBLE.',
  'So the town of Pebbleton has one very important rule: hide everything round when Pepper is about. Balls, plates, buttons, wheels of cheese. Even the watches, because watches are round!',
  'That leaves just one round thing in all of Pebbleton: the big clock on the tower in Thimble Square. At noon it goes DONG. And up on the hill, Pepper’s tummy goes RUMBLE.',
  'Swoop! Snap! Pepper flies off with the clock face to her nest on Gull Hill. She tries a nibble. Crunchy on the outside, tick-y on the inside. She decides to keep it for later.',
  'With no clock and no watches, everybody is late! One late baker. Two late buses. Three late goats. Four late weddings. And Pepper’s tummy rumbles at all the wrong times.',
  '{name} climbs up Gull Hill with a lunchbox. At the top, Pepper is sitting on the clock like an egg, ticking softly, hungry and very grumpy. “Circles,” she mutters. “Need circles.”',
  '{name} opens the lunchbox: a sandwich, cut into triangles. Pepper sniffs one triangle. Then, crunch. Her eyes go wide. Her crest stands up. “Pointy,” she says. “Pointy is delicious!”',
  'So {name} offers squares next. One, two, three square crackers. Crunch, crunch, crunch! Then stars. Four, five, six star cookies. Pepper eats every single shape, and asks for more.',
  'Full and happy, Pepper picks up the clock, flies it back to the tower and hooks it on, carefully. DONG! Everybody in Pebbleton gets where they’re going, on time at last.',
  'Now Pepper eats every shape there is, but on Sundays she still has one round pancake, for old times’ sake. And at noon, her tummy rumbles. Right on time. The town checks its watches by it.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Pepper. Pepper is a pterodactyl, with big leathery wings, a long, thin beak and a crest like a party hat. Here’s the thing you need to know about Pepper: she only eats circles. Nothing else. Ever.',
  'Round things only. One pizza. Two pancakes. Three oranges. Four doughnuts. She eats the holes too, because holes are round, obviously. Count them with me: one, two, three, four!',
  'Squares? No, thank you. Triangles? Pepper turns her beak up and looks at the sky. She says circles taste like a hug. And every day at noon, exactly, Pepper’s tummy goes RUMBLE.',
  'So the town of Pebbleton has one very important rule: hide everything round when Pepper is about. Balls, plates, buttons, wheels of cheese, the lids of jars. Even the watches, because watches are round!',
  'That leaves just one round thing in all of Pebbleton: the big clock on the tower in Thimble Square, shining like a giant biscuit. At noon it goes DONG. And up on the hill, Pepper’s tummy goes RUMBLE.',
  'Swoop! Snap! Pepper flies off with the clock face to her nest on Gull Hill. She tries a nibble. Crunchy on the outside, very tick-y on the inside. She decides to keep it for later, just in case.',
  'With no clock and all the watches hidden, everybody is late! One late baker. Two late buses. Three late goats. Four late weddings. Five late birthday parties. And Pepper’s tummy rumbles at all the wrong times.',
  '{name} climbs up Gull Hill with a lunchbox. At the top, Pepper is sitting on the clock like an egg, ticking softly, hungry and very grumpy. “Circles,” she mutters into her feathers. “Need circles.”',
  '{name} opens the lunchbox: a sandwich, cut into triangles. Pepper sniffs one triangle, very suspiciously. Then, crunch. Her eyes go wide. Her crest stands straight up. “Pointy,” she says. “Pointy is delicious!”',
  'So {name} offers squares next. One, two, three square crackers. Crunch, crunch, crunch! Then stars. Four, five, six star cookies, with sugar on the points. Pepper eats every single shape, and asks for seconds.',
  'Full and happy, Pepper picks up the clock in her beak, flies it back to the tower and hooks it on, very carefully, the right way up. DONG! Everybody in Pebbleton gets where they’re going, on time at last.',
  'Now Pepper eats every shape there is, but on Sundays she still has one round pancake, for old times’ sake. And at noon, her tummy rumbles. Right on time. The whole town checks its watches by it.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Pepper. Pepper is a pterodactyl, with big leathery wings, a long, thin beak and a crest that looks a bit like a party hat. Here’s the thing you need to know about Pepper: she only eats circles. Nothing else. Ever. She has been very clear about this.',
  'Round things only. One pizza. Two pancakes. Three oranges. Four doughnuts. She eats the holes too, because holes are round, obviously, and it would be rude to leave them. Count them with me: one, two, three, four!',
  'Squares? No, thank you. Triangles? Pepper turns her beak up and looks at the sky. She says circles taste like a hug and corners taste like homework. And every day at noon, exactly, Pepper’s tummy goes RUMBLE.',
  'So the town of Pebbleton has one very important rule: hide everything round when Pepper is about. Balls, plates, buttons, wheels of cheese, the lids of jars. Even the watches, because watches are round! Nobody thought about that part.',
  'That leaves just one round thing in all of Pebbleton: the big clock on the tower in Thimble Square, shining in the sun like a giant biscuit. At noon it goes DONG. And up on the hill, right on cue, Pepper’s tummy goes RUMBLE.',
  'Swoop! Snap! Pepper flies off with the clock face to her twiggy nest on Gull Hill. She tries a nibble. Crunchy on the outside, very tick-y on the inside. She decides to keep it for later, the way you might keep a lollipop.',
  'With no clock and all the watches hidden, everybody is late! One late baker. Two late buses. Three late goats. Four late weddings. Five late birthday parties. And Pepper’s tummy, with no DONG to listen for, rumbles at all the wrong times.',
  '{name} climbs up Gull Hill with a lunchbox and a plan. At the top, Pepper is sitting on the clock like an egg, ticking softly, hungry and very grumpy. “Circles,” she mutters into her feathers. “Need circles. Where did all the circles go?”',
  '{name} opens the lunchbox: a sandwich, cut into triangles. Pepper sniffs one triangle, very suspiciously, from both sides. Then, crunch. Her eyes go wide. Her crest stands straight up. “Pointy,” she says. “Pointy is delicious! Why did nobody tell me?”',
  'So {name} offers squares next. One, two, three square crackers. Crunch, crunch, crunch! Then stars. Four, five, six star cookies, with sugar on the points. Pepper eats every single shape, says thank you for each one, and asks for seconds.',
  'Full and happy, Pepper picks up the clock in her beak, flies it back to the tower and hooks it on, very carefully, the right way up. DONG! Everybody in Pebbleton gets where they’re going, on time at last. The goats are especially relieved.',
  'Now Pepper eats every shape there is, but on Sundays she still has one round pancake, for old times’ sake. And at noon, her tummy rumbles. Right on time. Every time. These days, the whole town of Pebbleton checks its watches by it.',
];

export default {
  id: 'pterodactyl-who-only-ate-circles',
  title: 'The Pterodactyl Who Only Ate Circles',
  mood: 'daytime',
  genre: 'funny',
  voice: 'silly-rules',
  touches: ['silly-food', 'counting-along'],
  blurb:
    'Pepper the pterodactyl eats only round things: pizzas, pancakes, doughnuts and, one day at noon, the town clock! {name} climbs the hill with a lunchbox full of new shapes.',
  lesson: 'Trying something new can turn out to be delicious.',
  artStyle:
    'Bold cut-paper collage made of clean geometric shapes, circles, triangles, squares and stars, in tangerine, teal, sunflower yellow and cherry red on textured off-white paper, with small hand-drawn counting numbers tucked into each scene. A cheerful little hill town with a clock tower in Thimble Square, cobbled streets, a bakery and goats, and a twiggy nest on top of grassy Gull Hill. Pepper is a friendly coral-pink pterodactyl with wide leathery wings, a long thin beak, round eyes and a crest like a party hat; the clock has a cream face and black hands. Funny, bright and playful, nothing scary.',
  scenes: [
    'Pepper the pterodactyl soaring over Pebbleton, round eyes, party-hat crest.',
    'Pepper with one pizza, two pancakes, three oranges and four doughnuts, numbered.',
    'Pepper turning her beak up at a square and a triangle.',
    'Townsfolk hiding balls, plates, cheese wheels and watches.',
    'The clock tower in Thimble Square at noon; Pepper’s tummy rumbling.',
    'Pepper swooping off with the clock face to her nest on Gull Hill.',
    'A late baker, two late buses and three late goats in the square.',
    '{name} climbing Gull Hill; Pepper sitting on the clock like an egg.',
    'Pepper crunching a triangle sandwich, crest standing up.',
    'Three square crackers and six star cookies, numbered, Pepper delighted.',
    'Pepper hooking the clock back on the tower; the town cheering.',
    'Pepper with a single Sunday pancake; townsfolk checking watches at noon.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What round things should {name} help hide from Pepper: the beach balls or the dinner plates?',
      options: [
        {
          icon: '🏐',
          label: 'Beach balls',
          line: '{name} hides the beach balls under a big blanket.',
        },
        {
          icon: '🍽️',
          label: 'Dinner plates',
          line: '{name} hides the dinner plates in a cupboard.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should be in {name}’s triangle sandwich for Pepper: cheese or jam?',
      options: [
        {
          icon: '🧀',
          label: 'Cheese',
          line: 'It’s a cheese sandwich, cut corner to corner.',
        },
        {
          icon: '🍓',
          label: 'Jam',
          line: 'It’s a jam sandwich, cut corner to corner.',
        },
      ],
    },
  ],
} satisfies StarterStory;
